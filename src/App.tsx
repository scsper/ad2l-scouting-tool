import { lazy, Suspense } from "react"
import { Navigate, Route, Routes, useLocation, useParams } from "react-router"
import { StatsRoute } from "./routes/StatsRoute"
import { DivisionPlayersTab, HeroesTab } from "./routes/stats-tab-routes"
import { LeagueLayout } from "./routes/LeagueLayout"
import { LeaguePicker } from "./routes/LeaguePicker"
import { RootLayout } from "./routes/RootLayout"
import { TeamLayout } from "./routes/TeamLayout"
import {
  LanesTab,
  MovementTab,
  PlayersTab,
  PubStatsTab,
  TeamTab,
  TempoTab,
  WardsTab,
} from "./routes/tab-routes"
import {
  DEFAULT_DIVISION,
  DEFAULT_LEAGUE_ID,
  DEFAULT_TEAM_ID,
  divisionSearch,
} from "./routes/routing"
import { useGetMeQuery } from "./features/access/access-api"

// Split out because nobody using the scouting screens needs it, and it is the
// one page people arrive at cold from a shared link.
const SharkhorseWrapped = lazy(() =>
  import("./features/wrapped/SharkhorseWrapped").then(m => ({
    default: m.SharkhorseWrapped,
  })),
)

/**
 * A team URL with no tab, or with one we don't have.
 *
 * The tab is the only part of a URL worth checking, because it is the only
 * part that can be checked for free — the list is a constant. A league or team
 * id can only be judged against data, and gating every render on that query
 * would put a spinner in front of the common case to tidy up the rare one, so
 * an unknown id is left to fall through to the empty states the tabs already
 * have.
 */
const RedirectToDefaultTab = () => {
  const { leagueId, teamId } = useParams()
  const { search } = useLocation()

  return (
    <Navigate
      to={`/leagues/${String(leagueId)}/teams/${String(teamId)}/team${search}`}
      replace
    />
  )
}

/**
 * The stats screen with no board named, or one we don't have.
 *
 * `/leagues/:id/stats` was the whole screen before it grew a second board, so
 * it is a URL already out in the world and has to keep landing somewhere. The
 * search string comes along because it carries the division, without which the
 * board it lands on would refuse to query.
 */
const RedirectToDefaultStatsTab = () => {
  const { leagueId } = useParams()
  const { search } = useLocation()

  return (
    <Navigate
      to={`/leagues/${String(leagueId)}/stats/heroes${search}`}
      replace
    />
  )
}

/**
 * The screen's old path, from when it was called the aggregate.
 *
 * Renaming a route breaks every link already pasted into a scrims thread, and
 * nobody goes back to edit those. The board and the query are carried through
 * so an old link lands on the exact screen it named rather than the default.
 */
const RedirectFromAggregate = () => {
  const params = useParams()
  const { search } = useLocation()
  const board = params["*"]

  return (
    <Navigate
      to={`/leagues/${String(params.leagueId)}/stats${board ? `/${board}` : ""}${search}`}
      replace
    />
  )
}

/**
 * Where `/` lands, which is no longer the same answer for everybody.
 *
 * The default is the current season's own team — Sharkhorse, in Challenger —
 * because the person signing in most mornings wants that screen, not a picker
 * asking them to find it again. But a grant is keyed on a division, so the
 * team page is only the right landing for accounts that can read Challenger:
 * anyone else scoped to this season stops at the league picker, and a user
 * scoped to another season entirely goes to that season instead — the old
 * unconditional redirect would have dropped them on a league they cannot read
 * every single time they signed in, with the league dropdown as the only way
 * out.
 */
const RedirectToLandingLeague = () => {
  const { data: me } = useGetMeQuery()

  // `RootLayout` has already established that this account has a grant, so a
  // missing `me` here means only that `api/me` failed — in which case the
  // default is as good a guess as any and the screen reports its own error.
  const canRead = (predicate: (g: { leagueId: number; division: string }) => boolean) =>
    !me || me.isAdmin || me.grants.some(predicate)

  if (
    canRead(
      g => g.leagueId === DEFAULT_LEAGUE_ID && g.division === DEFAULT_DIVISION,
    )
  ) {
    return (
      <Navigate
        to={`/leagues/${String(DEFAULT_LEAGUE_ID)}/teams/${String(DEFAULT_TEAM_ID)}/team${divisionSearch(DEFAULT_DIVISION)}`}
        replace
      />
    )
  }

  // `.at` rather than `[0]`, which types as a `Grant` and would make the
  // fallback look like dead code. A non-admin with no grants never gets this
  // far — `RootLayout` shows them the not-set-up screen instead — but the type
  // has no way to know that.
  const landing = canRead(g => g.leagueId === DEFAULT_LEAGUE_ID)
    ? DEFAULT_LEAGUE_ID
    : me?.grants.at(0)?.leagueId

  return (
    <Navigate to={`/leagues/${String(landing ?? DEFAULT_LEAGUE_ID)}`} replace />
  )
}

export const App = () => (
  <Routes>
    {/* Outside `RootLayout` on purpose: that is the sign-in and access gate,
        and the recap is meant to open for anyone with the link. It reads only
        bundled data, never the authed API. */}
    <Route
      path="wrapped/sharkhorse"
      element={
        <Suspense fallback={<div className="fixed inset-0 bg-black" />}>
          <SharkhorseWrapped />
        </Suspense>
      }
    />

    <Route element={<RootLayout />}>
      <Route index element={<RedirectToLandingLeague />} />

      <Route path="leagues/:leagueId" element={<LeagueLayout />}>
        <Route index element={<LeaguePicker />} />

        <Route path="stats" element={<StatsRoute />}>
          <Route index element={<RedirectToDefaultStatsTab />} />
          <Route path="heroes" element={<HeroesTab />} />
          <Route path="players" element={<DivisionPlayersTab />} />
          <Route path="*" element={<RedirectToDefaultStatsTab />} />
        </Route>

        <Route path="aggregate/*" element={<RedirectFromAggregate />} />

        <Route path="teams/:teamId" element={<TeamLayout />}>
          <Route index element={<RedirectToDefaultTab />} />
          <Route path="team" element={<TeamTab />} />
          <Route path="players" element={<PlayersTab />} />
          <Route path="pub-stats" element={<PubStatsTab />} />
          <Route path="lanes" element={<LanesTab />} />
          <Route path="wards" element={<WardsTab />} />
          <Route path="movement" element={<MovementTab />} />
          <Route path="tempo" element={<TempoTab />} />
          <Route path="*" element={<RedirectToDefaultTab />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Route>
  </Routes>
)
