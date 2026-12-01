import { useState } from "react"
import type { PropsWithChildren, ReactElement } from "react"
import { WRAPPED } from "./sharkhorse-wrapped-data"
import {
  CountUp,
  HeroArt,
  Kicker,
  SlideFrame,
  clock,
  delay,
  hero,
  record,
  winRate,
} from "./wrapped-ui"

const { totals } = WRAPPED

// Widened to `number` so the wording isn't pinned to today's count by the
// literal types `as const` gives the data.
const titleCount: number = WRAPPED.titles.length
const trophies = `${["No", "One", "Two", "Three"][titleCount] ?? String(titleCount)} ${
  titleCount === 1 ? "trophy" : "trophies"
}`

const Cover = () => (
  <SlideFrame
    background="linear-gradient(160deg, #06122b 0%, #0b2a6b 55%, #1238ff 100%)"
    color="#ffffff"
    blobs={[
      { color: "#7cf6ff33", size: 260, top: "-60px", right: "-80px" },
      { color: "#ff5ec455", size: 180, bottom: "90px", left: "-70px" },
      {
        color: "#c6f43244",
        size: 90,
        bottom: "160px",
        right: "30px",
        round: false,
      },
    ]}
    className="justify-between"
  >
    <Kicker>AD2L · Seasons 46, 47 &amp; 48</Kicker>
    <div>
      <h1 className="font-black leading-[0.85] tracking-tighter text-[clamp(64px,22cqw,104px)]">
        <span className="wr-rise block" style={delay(0.15)}>
          SHARK
        </span>
        <span className="wr-rise block text-[#7cf6ff]" style={delay(0.3)}>
          HORSE
        </span>
      </h1>
      <p
        className="wr-rise mt-4 text-4xl font-black italic tracking-tight"
        style={delay(0.5)}
      >
        Wrapped
      </p>
    </div>
    <p
      className="wr-rise text-base font-semibold opacity-90"
      style={delay(0.8)}
    >
      {String(totals.games)} league games. Three seasons. {trophies}.
      <span className="block mt-2 text-sm font-medium opacity-75">
        Tap or press → to start
      </span>
    </p>
  </SlideFrame>
)

const Time = () => (
  <SlideFrame
    background="#ff5ec4"
    color="#1d0030"
    blobs={[
      { color: "#ffffff55", size: 220, top: "-50px", left: "-70px" },
      { color: "#1238ff33", size: 150, bottom: "-30px", right: "-30px" },
    ]}
    className="justify-center-safe"
  >
    <Kicker>Time on the clock</Kicker>
    <p className="wr-rise mt-6 text-2xl font-bold" style={delay(0.1)}>
      Together you spent
    </p>
    <p
      className="wr-pop font-black tracking-tighter leading-none text-[clamp(72px,24cqw,120px)]"
      style={delay(0.25)}
    >
      <CountUp value={totals.minutes} startAfter={0.25} />
    </p>
    <p className="wr-rise text-2xl font-bold" style={delay(0.4)}>
      minutes in league games.
    </p>
    <p className="wr-rise mt-6 text-lg font-semibold" style={delay(0.7)}>
      That&apos;s {String(totals.games)} games across{" "}
      {String(totals.leagueNights)} league nights, and{" "}
      {totals.kills.toLocaleString("en-US")} kills.
    </p>
    <div className="mt-8 grid grid-cols-2 gap-3">
      {[
        { label: "Fastest win", game: WRAPPED.fastestWin, at: 0.9 },
        { label: "Longest win", game: WRAPPED.longestWin, at: 1.05 },
      ].map(({ label, game, at }) => (
        <div
          key={label}
          className="wr-rise rounded-2xl bg-[#1d0030] text-[#ff5ec4] p-4"
          style={delay(at)}
        >
          <p className="text-xs font-bold uppercase tracking-widest opacity-80">
            {label}
          </p>
          <p className="text-3xl font-black">{clock(game.seconds)}</p>
          <p className="text-xs font-semibold text-white/80">
            vs {game.opponent}, {game.season}
          </p>
        </div>
      ))}
    </div>
  </SlideFrame>
)

const Record = () => {
  const best = Math.max(...WRAPPED.seasons.map(s => s.wins + s.losses))
  return (
    <SlideFrame
      background="#c6f432"
      color="#0f1a00"
      blobs={[
        { color: "#1238ff22", size: 240, top: "-90px", right: "-90px" },
        { color: "#ffffff66", size: 120, bottom: "40px", left: "-40px" },
      ]}
      className="justify-center-safe"
    >
      <Kicker>The record</Kicker>
      <p
        className="wr-pop mt-4 font-black tracking-tighter leading-none text-[clamp(84px,28cqw,140px)]"
        style={delay(0.15)}
      >
        {record(totals.wins, totals.losses)}
      </p>
      <p className="wr-rise text-2xl font-bold" style={delay(0.35)}>
        A {winRate(totals.wins, totals.losses)} win rate.
      </p>
      <div className="mt-10 flex flex-col gap-4">
        {WRAPPED.seasons.map((s, i) => {
          const games = s.wins + s.losses
          return (
            <div
              key={s.label}
              className="wr-rise"
              style={delay(0.55 + i * 0.15)}
            >
              <div className="flex justify-between text-sm font-bold">
                <span>
                  {s.label}
                  {s.title && " 🏆"}
                </span>
                <span>
                  {record(s.wins, s.losses)} · {winRate(s.wins, s.losses)}
                </span>
              </div>
              <div
                className="mt-1 flex h-7 overflow-hidden rounded-full bg-[#0f1a00]/10"
                style={{ width: `${String((100 * games) / best)}%` }}
              >
                <div
                  className="wr-grow h-full bg-[#0f1a00]"
                  style={{
                    width: `${String((100 * s.wins) / games)}%`,
                    ...delay(0.7 + i * 0.15),
                  }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </SlideFrame>
  )
}

const TopHeroes = () => (
  <SlideFrame
    background="linear-gradient(170deg, #1f1fff 0%, #0b0b6b 100%)"
    color="#ffffff"
    blobs={[{ color: "#c6f43233", size: 200, bottom: "-60px", right: "-60px" }]}
    className="justify-center-safe"
  >
    <Kicker>Your top heroes</Kicker>
    <h2
      className="wr-rise mt-3 text-4xl font-black tracking-tight"
      style={delay(0.1)}
    >
      On repeat
    </h2>
    <ol className="mt-8 flex flex-col gap-4">
      {WRAPPED.topHeroes.map((h, i) => (
        <li
          key={h.hero}
          className="wr-rise flex items-center gap-4"
          style={delay(0.3 + i * 0.12)}
        >
          <span className="w-6 text-3xl font-black text-[#c6f432]">
            {String(i + 1)}
          </span>
          <HeroArt id={h.hero} className="h-14 w-24 rounded-lg shadow-lg" />
          <div className="min-w-0">
            <p className="text-xl font-black leading-tight truncate">
              {hero(h.hero).name}
            </p>
            <p className="text-sm font-semibold text-white/75">
              {String(h.games)} games · {record(h.wins, h.games - h.wins)}
            </p>
          </div>
        </li>
      ))}
    </ol>
  </SlideFrame>
)

const TopHero = () => {
  const [top] = WRAPPED.topHeroes
  return (
    <SlideFrame
      background="#ff7a1a"
      color="#1f0a00"
      blobs={[
        { color: "#ffe14d77", size: 260, top: "-80px", left: "-90px" },
        { color: "#ff3b6b55", size: 140, bottom: "-20px", right: "-40px" },
      ]}
      className="justify-center-safe"
    >
      <Kicker>Your #1 hero</Kicker>
      <div className="wr-pop mt-6" style={delay(0.15)}>
        <HeroArt
          id={top.hero}
          className="w-full aspect-[16/9] rounded-2xl shadow-2xl ring-4 ring-[#1f0a00]"
        />
      </div>
      <h2
        className="wr-rise mt-5 text-5xl font-black tracking-tight leading-none"
        style={delay(0.35)}
      >
        {hero(top.hero).name}
      </h2>
      <p className="wr-rise mt-3 text-xl font-bold" style={delay(0.5)}>
        {String(top.games)} games · {String(top.wins)} wins ·{" "}
        {winRate(top.wins, top.games - top.wins)}
      </p>
      <ul className="mt-5 flex flex-wrap gap-2">
        {top.players.map((p, i) => (
          <li
            key={p.name}
            className="wr-rise rounded-full bg-[#1f0a00] px-3 py-1 text-sm font-bold text-[#ff7a1a]"
            style={delay(0.65 + i * 0.1)}
          >
            {p.name} {record(p.wins, p.losses)}
          </li>
        ))}
      </ul>
      <p className="wr-rise mt-6 text-lg font-semibold" style={delay(1)}>
        It was also your first pick {String(WRAPPED.witchDoctorFirstPicks)}{" "}
        times.
      </p>
    </SlideFrame>
  )
}

const Bans = () => {
  const { bansAgainst } = WRAPPED
  const [first, ...rest] = bansAgainst.top
  return (
    <SlideFrame
      background="#121212"
      color="#ffffff"
      blobs={[{ color: "#ff3b3b33", size: 260, top: "-80px", right: "-100px" }]}
      className="justify-center-safe"
    >
      <Kicker>Most banned against you</Kicker>
      <p className="wr-rise mt-3 text-2xl font-bold" style={delay(0.1)}>
        Opponents spent{" "}
        <span className="text-[#ff3b3b]">{String(bansAgainst.total)} bans</span>{" "}
        on {String(bansAgainst.distinctHeroes)} different heroes.
      </p>
      <div className="wr-pop relative mt-6" style={delay(0.35)}>
        <HeroArt
          id={first.hero}
          className="w-full aspect-[16/9] rounded-2xl grayscale contrast-125"
        />
        <span className="absolute inset-0 grid place-items-center">
          <span className="rotate-[-12deg] rounded-lg border-4 border-[#ff3b3b] px-3 text-4xl font-black uppercase tracking-widest text-[#ff3b3b] bg-black/40">
            Banned
          </span>
        </span>
      </div>
      <p className="wr-rise mt-4 text-3xl font-black" style={delay(0.55)}>
        {hero(first.hero).name}
      </p>
      <p
        className="wr-rise text-lg font-semibold text-white/80"
        style={delay(0.65)}
      >
        banned in{" "}
        <span className="font-black text-[#ff3b3b]">{String(first.bans)}</span>{" "}
        of {String(bansAgainst.games)} games.
      </p>
      <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2">
        {rest.map((b, i) => (
          <li
            key={b.hero}
            className="wr-rise flex items-baseline justify-between border-b border-white/15 pb-1"
            style={delay(0.85 + i * 0.1)}
          >
            <span className="font-bold">{hero(b.hero).name}</span>
            <span className="font-black text-[#ff3b3b]">{String(b.bans)}</span>
          </li>
        ))}
      </ul>
    </SlideFrame>
  )
}

const BanMagnet = () => {
  const m = WRAPPED.banMagnet
  return (
    <SlideFrame
      background="linear-gradient(165deg, #7b2cff 0%, #3a0ca3 100%)"
      color="#ffffff"
      blobs={[
        { color: "#ffe14d44", size: 200, bottom: "-50px", left: "-60px" },
        { color: "#ff5ec433", size: 120, top: "60px", right: "-30px" },
      ]}
      className="justify-center-safe"
    >
      <Kicker>Ban magnet</Kicker>
      <h2
        className="wr-rise mt-3 text-5xl font-black tracking-tight leading-none text-[#ffe14d]"
        style={delay(0.1)}
      >
        {m.name}
      </h2>
      <div className="mt-8 flex flex-col gap-3">
        {m.heroes.map((id, i) => (
          <div
            key={id}
            className="wr-rise flex items-center gap-4"
            style={delay(0.3 + i * 0.15)}
          >
            <HeroArt id={id} className="h-14 w-24 rounded-lg" />
            <span className="text-2xl font-black">{hero(id).name}</span>
          </div>
        ))}
      </div>
      <p className="wr-rise mt-8 text-2xl font-bold" style={delay(0.85)}>
        Banned <span className="text-[#ffe14d]">{String(m.bans)} times</span>{" "}
        between them.
      </p>
      <p className="wr-rise mt-3 text-2xl font-bold" style={delay(1.05)}>
        When they got through:{" "}
        <span className="text-[#ffe14d]">
          {record(m.wins, m.games - m.wins)}
        </span>
        .
      </p>
      <p
        className="wr-rise mt-6 text-base font-semibold text-white/80"
        style={delay(1.25)}
      >
        Elder Titan alone went {record(m.elderTitan.wins, m.elderTitan.losses)}.
      </p>
    </SlideFrame>
  )
}

const Roster = () => {
  const { roster, standIns } = WRAPPED
  const bestRate = roster.reduce((a, p) =>
    p.wins / p.games > a.wins / a.games ? p : a,
  )
  const ironMan = roster.find(p => p.games === totals.games)
  return (
    <SlideFrame
      background="#00c48c"
      color="#00261b"
      blobs={[{ color: "#ffffff44", size: 220, top: "-90px", right: "-80px" }]}
    >
      <Kicker>The squad</Kicker>
      <h2
        className="wr-rise mt-3 text-4xl font-black tracking-tight"
        style={delay(0.1)}
      >
        Your top players
      </h2>
      <ol className="mt-6 flex flex-col gap-2.5">
        {roster.map((p, i) => (
          <li
            key={p.name}
            className="wr-rise grid grid-cols-[1fr_auto] items-center gap-x-3"
            style={delay(0.25 + i * 0.08)}
          >
            <span className="font-black text-lg leading-tight truncate">
              {p.name}
              {p === bestRate && (
                <span className="ml-2 rounded-full bg-[#00261b] px-2 py-0.5 text-[10px] uppercase tracking-wider text-[#00c48c] align-middle">
                  Best win rate
                </span>
              )}
              {p === ironMan && (
                <span className="ml-2 rounded-full bg-white/70 px-2 py-0.5 text-[10px] uppercase tracking-wider text-[#00261b] align-middle">
                  All {String(totals.games)}
                </span>
              )}
            </span>
            <span className="text-sm font-bold tabular-nums">
              {record(p.wins, p.losses)} · {winRate(p.wins, p.losses)}
            </span>
            <span className="col-span-2 mt-1 h-1.5 rounded-full bg-[#00261b]/15">
              <span
                className="wr-grow block h-full rounded-full bg-[#00261b]"
                style={{
                  width: `${String((100 * p.games) / totals.games)}%`,
                  ...delay(0.4 + i * 0.08),
                }}
              />
            </span>
          </li>
        ))}
      </ol>
      <p className="wr-rise mt-6 text-sm font-semibold" style={delay(1.1)}>
        Bars show games played. Plus {String(standIns.players)} stand-ins who
        filled {String(standIns.games)} slots — thank you.
      </p>
    </SlideFrame>
  )
}

const Signatures = () => (
  <SlideFrame
    background="linear-gradient(170deg, #06122b 0%, #0b2a6b 100%)"
    color="#ffffff"
    className="justify-center-safe"
  >
    <Kicker>Signature heroes</Kicker>
    <h2
      className="wr-rise mt-3 text-3xl font-black tracking-tight"
      style={delay(0.1)}
    >
      Everyone&apos;s best record
    </h2>
    <p
      className="wr-rise text-sm font-semibold text-white/70"
      style={delay(0.2)}
    >
      Heroes played at least 3 times
    </p>
    <ul className="mt-5 grid grid-cols-2 gap-3">
      {WRAPPED.signatures.map((s, i) => (
        <li
          key={s.name}
          className="wr-pop relative overflow-hidden rounded-xl"
          style={delay(0.3 + i * 0.08)}
        >
          <HeroArt
            id={s.hero}
            className="w-full aspect-[16/10] [@media(max-height:720px)]:aspect-[2/1]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
          <span className="absolute right-1.5 top-1.5 whitespace-nowrap rounded-md bg-black/75 px-1.5 py-0.5 text-sm font-black tabular-nums">
            {record(s.wins, s.losses)}
          </span>
          <div className="absolute inset-x-0 bottom-0 p-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#7cf6ff] truncate">
              {s.name}
            </p>
            <p className="text-sm font-black leading-tight">
              {hero(s.hero).name}
            </p>
          </div>
        </li>
      ))}
    </ul>
  </SlideFrame>
)

const Pools = () => {
  const { pools } = WRAPPED
  const [widest] = pools
  const max = widest.heroes
  const perGame = pools.reduce((a, p) =>
    p.heroes / p.games > a.heroes / a.games ? p : a,
  )
  return (
    <SlideFrame
      background="#ffe14d"
      color="#1f1800"
      blobs={[
        { color: "#ff7a1a55", size: 200, bottom: "-70px", right: "-60px" },
      ]}
      className="justify-center-safe"
    >
      <Kicker>Hero pools</Kicker>
      <p className="wr-rise mt-3 text-2xl font-bold" style={delay(0.1)}>
        {widest.name} played
      </p>
      <p
        className="wr-pop font-black leading-none tracking-tighter text-[clamp(72px,22cqw,110px)]"
        style={delay(0.25)}
      >
        <CountUp value={widest.heroes} ms={900} startAfter={0.25} />
      </p>
      <p className="wr-rise text-2xl font-bold" style={delay(0.4)}>
        different heroes.
      </p>
      <ul className="mt-7 flex flex-col gap-2">
        {pools.map((p, i) => (
          <li
            key={p.name}
            className="wr-rise grid grid-cols-[7.5rem_1fr_auto] items-center gap-3 text-sm font-bold"
            style={delay(0.55 + i * 0.07)}
          >
            <span className="truncate">{p.name}</span>
            <span className="h-4 rounded-full bg-[#1f1800]/10">
              <span
                className="wr-grow block h-full rounded-full bg-[#1f1800]"
                style={{
                  width: `${String((100 * p.heroes) / max)}%`,
                  ...delay(0.65 + i * 0.07),
                }}
              />
            </span>
            <span className="tabular-nums">{String(p.heroes)}</span>
          </li>
        ))}
      </ul>
      <p className="wr-rise mt-6 text-sm font-semibold" style={delay(1.3)}>
        Most variety per game: {perGame.name}, {String(perGame.heroes)} heroes
        in {String(perGame.games)} games.
      </p>
    </SlideFrame>
  )
}

type WardSeason = {
  label: string
  games: number
  placedGames: number
  obs: number
  sen: number
  dewardGames: number
  obsDewards: number
  senDewards: number
}

const WARD_PLAYERS: readonly {
  name: string
  seasons: readonly WardSeason[]
}[] = WRAPPED.wards

const OBS = "#ffd84d"
const SEN = "#5ab4ff"

type WardKind = "placed" | "dewarded"

/**
 * One season's numbers for one kind of ward stat, or why there are none: the
 * player wasn't on the team that season (`—`), or the season has no parsed
 * replays to credit dewards from (`n/a`).
 */
const wardCell = (s: WardSeason, kind: WardKind) => {
  if (s.games === 0) return { missing: "—" as const }
  if (kind === "placed") {
    return s.placedGames === 0
      ? { missing: "n/a" as const }
      : { obs: s.obs, sen: s.sen, games: s.placedGames }
  }
  return s.dewardGames === 0
    ? { missing: "n/a" as const }
    : { obs: s.obsDewards, sen: s.senDewards, games: s.dewardGames }
}

const wardTotals = (seasons: readonly WardSeason[], kind: WardKind) =>
  seasons.reduce(
    (t, s) => {
      const c = wardCell(s, kind)
      return "missing" in c
        ? t
        : { obs: t.obs + c.obs, sen: t.sen + c.sen, games: t.games + c.games }
    },
    { obs: 0, sen: 0, games: 0 },
  )

const ObsSen = ({ obs, sen }: { obs: number; sen: number }) => (
  <span className="block whitespace-nowrap text-[10px] font-bold tabular-nums leading-tight">
    <span style={{ color: OBS }}>{obs.toLocaleString("en-US")}</span>
    <span className="opacity-50">/</span>
    <span style={{ color: SEN }}>{sen.toLocaleString("en-US")}</span>
  </span>
)

/** Players down the side, seasons across, a total at the end. */
const WardTable = ({ kind, at }: { kind: WardKind; at: number }) => {
  const seasons = WARD_PLAYERS[0].seasons.map(s => s.label)
  return (
    <div className="wr-rise mt-6" style={delay(at)}>
      <div className="flex gap-4 text-[11px] font-bold uppercase tracking-wider">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full" style={{ background: OBS }} />
          Observers
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full" style={{ background: SEN }} />
          Sentries
        </span>
      </div>
      <table className="mt-3 w-full table-fixed border-collapse text-right">
        <thead>
          <tr className="text-[11px] font-bold uppercase tracking-wider opacity-70">
            <th className="w-[27%] pb-1 text-left font-bold">Player</th>
            {seasons.map(label => (
              <th key={label} className="w-[16%] pb-1 font-bold">
                {label}
              </th>
            ))}
            <th className="w-[25%] pb-1 font-bold">Total</th>
          </tr>
        </thead>
        <tbody>
          {WARD_PLAYERS.map(p => {
            const total = wardTotals(p.seasons, kind)
            return (
              <tr key={p.name} className="border-t border-white/15 align-top">
                <th
                  scope="row"
                  className="py-2 text-left text-sm font-black leading-tight"
                >
                  {p.name}
                </th>
                {p.seasons.map(s => {
                  const c = wardCell(s, kind)
                  return (
                    <td key={s.label} className="py-2">
                      {"missing" in c ? (
                        <span className="text-sm font-bold opacity-40">
                          {c.missing}
                        </span>
                      ) : (
                        <>
                          <span className="block text-base font-black tabular-nums leading-tight">
                            {(c.obs + c.sen).toLocaleString("en-US")}
                          </span>
                          <ObsSen obs={c.obs} sen={c.sen} />
                        </>
                      )}
                    </td>
                  )
                })}
                <td className="py-2">
                  <span className="block text-lg font-black tabular-nums leading-tight">
                    {(total.obs + total.sen).toLocaleString("en-US")}
                  </span>
                  <ObsSen obs={total.obs} sen={total.sen} />
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

const WardHeadline = ({
  kind,
  noun,
  kicker,
}: {
  kind: WardKind
  noun: string
  kicker: string
}) => {
  const all = WARD_PLAYERS.map(p => ({
    name: p.name,
    ...wardTotals(p.seasons, kind),
  }))
  const obs = all.reduce((a, p) => a + p.obs, 0)
  const sen = all.reduce((a, p) => a + p.sen, 0)
  const rates = [...all].sort(
    (a, b) => (b.obs + b.sen) / b.games - (a.obs + a.sen) / a.games,
  )
  return (
    <>
      <Kicker>{kicker}</Kicker>
      <p
        className="wr-pop mt-3 font-black leading-none tracking-tighter text-[clamp(64px,20cqw,100px)]"
        style={delay(0.15)}
      >
        <CountUp value={obs + sen} startAfter={0.15} />
      </p>
      <p className="wr-rise mt-1 text-xl font-bold" style={delay(0.3)}>
        {noun}
      </p>
      <p className="wr-rise mt-1 text-sm font-bold" style={delay(0.4)}>
        <span style={{ color: OBS }}>
          {obs.toLocaleString("en-US")} observers
        </span>
        <span className="opacity-60"> · </span>
        <span style={{ color: SEN }}>
          {sen.toLocaleString("en-US")} sentries
        </span>
      </p>
      <p
        className="wr-rise mt-3 text-sm font-semibold opacity-85"
        style={delay(0.5)}
      >
        Per game:{" "}
        {rates.map((p, i) => (
          <span key={p.name}>
            {i > 0 && " · "}
            <span className="whitespace-nowrap">
              <span className="font-black">{p.name}</span>{" "}
              {((p.obs + p.sen) / p.games).toFixed(1)}
            </span>
          </span>
        ))}
      </p>
    </>
  )
}

/** Seasons where some of a player's games carry no ward data at all. */
const placedGaps = () => {
  const gaps = new Map<string, number>()
  for (const p of WARD_PLAYERS) {
    for (const s of p.seasons) {
      const missing = s.games - s.placedGames
      if (s.placedGames > 0 && missing > 0) {
        gaps.set(s.label, Math.max(gaps.get(s.label) ?? 0, missing))
      }
    }
  }
  return [...gaps].map(
    ([label, n]) => `${String(n)} ${label} game${n === 1 ? "" : "s"}`,
  )
}

const WardsPlaced = () => {
  const gaps = placedGaps()
  return (
    <SlideFrame
      background="linear-gradient(170deg, #0a1a3f 0%, #050b1f 100%)"
      color="#ffffff"
      blobs={[{ color: "#ffd84d22", size: 220, top: "-80px", right: "-90px" }]}
      className="justify-center-safe"
    >
      <WardHeadline
        kind="placed"
        kicker="Vision"
        noun="wards placed by the aeroman, Alca and EpiPen."
      />
      <WardTable kind="placed" at={0.65} />
      {gaps.length > 0 && (
        <p
          className="wr-rise mt-3 text-[11px] font-semibold opacity-60"
          style={delay(0.9)}
        >
          {gaps.join(", ")} have no ward data, so per-game rates leave them out.
        </p>
      )}
    </SlideFrame>
  )
}

const WardsDewarded = () => (
  <SlideFrame
    background="linear-gradient(170deg, #e11d48 0%, #4c0519 100%)"
    color="#ffffff"
    blobs={[{ color: "#ffffff1f", size: 200, bottom: "-70px", left: "-70px" }]}
    className="justify-center-safe"
  >
    <WardHeadline
      kind="dewarded"
      kicker="Vision denied"
      noun="enemy wards dewarded."
    />
    <WardTable kind="dewarded" at={0.65} />
    <p
      className="wr-rise mt-3 text-[11px] font-semibold opacity-70"
      style={delay(0.9)}
    >
      Credit goes to whoever revealed the ward, even if a teammate got the last
      hit. S46 replays were never parsed, so its dewards can&apos;t be counted
      (n/a).
    </p>
  </SlideFrame>
)

type CampSeason = {
  label: string
  games: number
  dataGames: number
  stacked: number
}

const CAMPS: {
  players: readonly { name: string; seasons: readonly CampSeason[] }[]
  standIns: readonly CampSeason[]
  team: readonly CampSeason[]
} = WRAPPED.campsStacked

const campTotal = (seasons: readonly CampSeason[]) =>
  seasons.reduce((a, s) => a + s.stacked, 0)

const CampRow = ({
  name,
  seasons,
  strong = false,
}: {
  name: string
  seasons: readonly CampSeason[]
  strong?: boolean
}) => (
  <tr
    className={
      strong ? "border-t-2 border-[#ecfdf5]" : "border-t border-white/15"
    }
  >
    <th
      scope="row"
      className={`py-1.5 [@media(max-height:720px)]:py-[3px] text-left leading-tight ${strong ? "text-base font-black" : "text-sm font-bold"}`}
    >
      {name}
    </th>
    {seasons.map(s => (
      <td
        key={s.label}
        className="py-1.5 [@media(max-height:720px)]:py-[3px] text-sm font-bold tabular-nums"
      >
        {s.games === 0 ? (
          <span className="opacity-40">—</span>
        ) : (
          s.stacked.toLocaleString("en-US")
        )}
      </td>
    ))}
    <td
      className={`py-1.5 [@media(max-height:720px)]:py-[3px] tabular-nums font-black ${strong ? "text-lg text-[#fbbf24]" : "text-base"}`}
    >
      {campTotal(seasons).toLocaleString("en-US")}
    </td>
  </tr>
)

const CampsStacked = () => {
  const total = campTotal(CAMPS.team)
  const games = CAMPS.team.reduce((a, s) => a + s.dataGames, 0)
  const [top] = CAMPS.players
  const topTotal = campTotal(top.seasons)
  const gaps = CAMPS.team
    .filter(s => s.dataGames < s.games)
    .map(s => {
      const n = s.games - s.dataGames
      return `${String(n)} ${s.label} game${n === 1 ? "" : "s"}`
    })
  return (
    <SlideFrame
      background="linear-gradient(170deg, #065f46 0%, #022c22 100%)"
      color="#ecfdf5"
      blobs={[{ color: "#fbbf2422", size: 220, top: "-90px", right: "-90px" }]}
      className="justify-center-safe"
    >
      <Kicker>Jungle duty</Kicker>
      <p
        className="wr-pop mt-3 font-black leading-none tracking-tighter text-[clamp(64px,20cqw,100px)] [@media(max-height:720px)]:text-[60px] text-[#fbbf24]"
        style={delay(0.15)}
      >
        <CountUp value={total} startAfter={0.15} />
      </p>
      <p
        className="wr-rise mt-1 text-xl [@media(max-height:720px)]:text-lg font-bold"
        style={delay(0.3)}
      >
        camps stacked in {String(games)} games — {(total / games).toFixed(1)} a
        game.
      </p>
      <p className="wr-rise mt-2 text-base font-semibold" style={delay(0.45)}>
        <span className="font-black">{top.name}</span> stacked{" "}
        {topTotal.toLocaleString("en-US")} of them (
        {String(Math.round((100 * topTotal) / total))}%).
      </p>
      <table
        className="wr-rise mt-5 [@media(max-height:720px)]:mt-3 w-full table-fixed border-collapse text-right"
        style={delay(0.6)}
      >
        <thead>
          <tr className="text-[11px] font-bold uppercase tracking-wider opacity-70">
            <th className="w-[36%] pb-1 text-left font-bold">Player</th>
            {CAMPS.team.map(s => (
              <th key={s.label} className="pb-1 font-bold">
                {s.label}
              </th>
            ))}
            <th className="w-[19%] pb-1 font-bold">Total</th>
          </tr>
        </thead>
        <tbody>
          {CAMPS.players.map(p => (
            <CampRow key={p.name} name={p.name} seasons={p.seasons} />
          ))}
          <CampRow name="Stand-ins" seasons={CAMPS.standIns} />
          <CampRow name="Team" seasons={CAMPS.team} strong />
        </tbody>
      </table>
      {gaps.length > 0 && (
        <p
          className="wr-rise mt-3 text-[11px] font-semibold opacity-60"
          style={delay(0.85)}
        >
          {gaps.join(", ")} have no stacking data, so the per-game rate leaves
          them out.
        </p>
      )}
    </SlideFrame>
  )
}

type RecordHolder = {
  name: string
  hero: number
  kda: string
  opponent: string
  season: string
  won: boolean
}

const RECORDS: readonly {
  key: string
  label: string
  value: number
  holders: readonly RecordHolder[]
}[] = WRAPPED.records

const recordValue = (key: string, value: number) =>
  key === "kda" ? value.toFixed(1) : value.toLocaleString("en-US")

const RecordBook = () => {
  const held = new Map<string, number>()
  for (const r of RECORDS) {
    for (const h of r.holders) held.set(h.name, (held.get(h.name) ?? 0) + 1)
  }
  const [leader, count] = [...held].sort((a, b) => b[1] - a[1])[0]
  return (
    <SlideFrame
      background="linear-gradient(170deg, #312e81 0%, #0f0a2e 100%)"
      color="#ffffff"
      blobs={[{ color: "#c6f43222", size: 200, top: "-80px", right: "-80px" }]}
      className="justify-center-safe [@media(max-height:720px)]:pt-[calc(3rem+env(safe-area-inset-top))] [@media(max-height:720px)]:pb-[calc(0.75rem+env(safe-area-inset-bottom))]"
    >
      <Kicker>Record book</Kicker>
      <h2
        className="wr-rise mt-2 text-3xl [@media(max-height:720px)]:text-2xl font-black tracking-tight"
        style={delay(0.1)}
      >
        Single-game bests
      </h2>
      <p
        className="wr-rise text-sm font-semibold text-white/75"
        style={delay(0.2)}
      >
        {leader} holds {String(count)} of the {String(RECORDS.length)}.
      </p>
      <ol className="mt-3 flex flex-col gap-1.5 [@media(max-height:720px)]:mt-1.5 [@media(max-height:720px)]:gap-0.5">
        {RECORDS.map((r, i) => (
          <li
            key={r.key}
            className="wr-rise flex items-center gap-2.5"
            style={delay(0.3 + i * 0.07)}
          >
            <div className="flex shrink-0 flex-col gap-0.5">
              {r.holders.map(h => (
                <HeroArt
                  key={`${h.name}-${String(h.hero)}`}
                  id={h.hero}
                  className={`w-12 [@media(max-height:720px)]:w-10 rounded-md ${r.holders.length > 1 ? "h-[22px] [@media(max-height:720px)]:h-[17px]" : "h-8 [@media(max-height:720px)]:h-7"}`}
                />
              ))}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] [@media(max-height:720px)]:text-[9px] font-bold uppercase leading-3 tracking-wider text-[#c6f432]">
                {r.label}
              </p>
              {r.holders.map(h => (
                <div key={`${h.name}-${String(h.hero)}`}>
                  <p className="truncate text-[13px] [@media(max-height:720px)]:text-xs leading-4">
                    <span className="font-black">{h.name}</span>{" "}
                    <span className="text-white/75">{hero(h.hero).name}</span>
                  </p>
                  <p className="truncate text-[11px] [@media(max-height:720px)]:text-[10px] leading-[13px] text-white/55">
                    {h.kda} vs {h.opponent} · {h.season}
                  </p>
                </div>
              ))}
            </div>
            <p className="shrink-0 text-xl [@media(max-height:720px)]:text-lg font-black tabular-nums">
              {recordValue(r.key, r.value)}
            </p>
          </li>
        ))}
      </ol>
      <p
        className="wr-rise mt-3 [@media(max-height:720px)]:hidden text-[11px] font-semibold leading-snug text-white/60"
        style={delay(0.95)}
      >
        KDA is (kills + assists) ÷ deaths, with no deaths counted as one.
        Dewards are S47–S48 only (no S46 replays). Ties show every holder.
      </p>
    </SlideFrame>
  )
}

type PubTally = { games: number; wins: number }
type PubLineup = {
  players: readonly string[]
  y2026: PubTally
  allTime: PubTally
}

const PUBS: {
  firstTogether: string
  sizes: readonly ({ size: number } & Omit<PubLineup, "players">)[]
  pairs: readonly PubLineup[]
} = WRAPPED.pubStacks

const STACK_NAMES: Record<number, string> = {
  2: "Duos",
  3: "Trios",
  4: "Four-stacks",
  5: "Five-stacks",
}

const sinceYear = PUBS.firstTogether.slice(0, 4)

/** The two count columns every pub row carries: this year, then all time. */
const PubCounts = ({ row }: { row: Omit<PubLineup, "players"> }) => (
  <>
    {[row.y2026, row.allTime].map((t, i) => (
      <td
        key={i}
        className={`py-1.5 [@media(max-height:720px)]:py-[3px] text-base font-black tabular-nums ${i === 0 ? "" : "opacity-80"}`}
      >
        {t.games.toLocaleString("en-US")}
      </td>
    ))}
  </>
)

const PubHead = ({ first }: { first: string }) => (
  <thead>
    <tr className="text-[11px] font-bold uppercase tracking-wider opacity-70">
      <th className="pb-1 text-left font-bold">{first}</th>
      <th className="w-[20%] pb-1 font-bold">2026</th>
      <th className="w-[20%] pb-1 font-bold">All time</th>
    </tr>
  </thead>
)

const PubsTogether = () => {
  const y2026 = PUBS.sizes.reduce((a, s) => a + s.y2026.games, 0)
  const allTime = PUBS.sizes.reduce((a, s) => a + s.allTime.games, 0)
  return (
    <SlideFrame
      background="linear-gradient(170deg, #a21caf 0%, #3b0764 100%)"
      color="#ffffff"
      blobs={[{ color: "#c6f43222", size: 220, top: "-90px", right: "-90px" }]}
      className="justify-center-safe"
    >
      <Kicker>Off the clock</Kicker>
      <p
        className="wr-pop mt-3 font-black leading-none tracking-tighter text-[clamp(64px,20cqw,100px)] [@media(max-height:720px)]:text-[60px] text-[#c6f432]"
        style={delay(0.15)}
      >
        <CountUp value={y2026} startAfter={0.15} />
      </p>
      <p className="wr-rise mt-1 text-xl font-bold" style={delay(0.3)}>
        pubs queued together in 2026.
      </p>
      <p className="wr-rise text-base font-semibold" style={delay(0.4)}>
        <span className="font-black">{allTime.toLocaleString("en-US")}</span>{" "}
        all time, since {sinceYear}.
      </p>
      <table
        className="wr-rise mt-5 [@media(max-height:720px)]:mt-3 w-full table-fixed border-collapse text-right"
        style={delay(0.55)}
      >
        <PubHead first="Stack" />
        <tbody>
          {PUBS.sizes.map(s => (
            <tr key={s.size} className="border-t border-white/15">
              <th
                scope="row"
                className="py-1.5 [@media(max-height:720px)]:py-[3px] text-left text-sm font-bold"
              >
                {STACK_NAMES[s.size] ?? `${String(s.size)}-stacks`}
              </th>
              <PubCounts row={s} />
            </tr>
          ))}
        </tbody>
      </table>
      <table
        className="wr-rise mt-5 [@media(max-height:720px)]:mt-3 w-full table-fixed border-collapse text-right"
        style={delay(0.75)}
      >
        <PubHead first="Most-played duos" />
        <tbody>
          {PUBS.pairs.map(p => (
            <tr key={p.players.join("+")} className="border-t border-white/15">
              <th
                scope="row"
                className="py-1.5 [@media(max-height:720px)]:py-[3px] text-left text-sm font-bold leading-tight"
              >
                {p.players.join(" + ")}
              </th>
              <PubCounts row={p} />
            </tr>
          ))}
        </tbody>
      </table>
      <p
        className="wr-rise mt-3 text-[11px] font-semibold text-white/60"
        style={delay(0.95)}
      >
        Matchmaking pubs from OpenDota, Turbo excluded; together means the same
        team. Stack sizes are exact. A duo counts every game both played, at any
        stack size.
      </p>
    </SlideFrame>
  )
}

const FightList = ({
  title,
  big,
  sub,
  rows,
  at,
}: {
  title: string
  big: number
  sub: string
  rows: readonly { name: string; value: string; note?: string }[]
  at: number
}) => (
  <div className="wr-rise min-w-0" style={delay(at)}>
    <p className="text-[11px] font-bold uppercase tracking-wider text-[#fdba74]">
      {title}
    </p>
    <p className="text-3xl [@media(max-height:720px)]:text-2xl font-black leading-tight tabular-nums">
      {big.toLocaleString("en-US")}
    </p>
    <p className="text-[11px] font-semibold leading-snug text-white/70">
      {sub}
    </p>
    <ol className="mt-2 flex flex-col gap-0.5">
      {rows.map(r => (
        <li
          key={r.name}
          className="flex items-baseline justify-between gap-2 text-[13px] leading-snug"
        >
          <span className="min-w-0 truncate font-bold">{r.name}</span>
          <span className="shrink-0 font-black tabular-nums">
            {r.value}
            {r.note && (
              <span className="text-[10px] font-bold text-white/60">
                {" "}
                {r.note}
              </span>
            )}
          </span>
        </li>
      ))}
    </ol>
  </div>
)

const Teamfights = () => {
  const f = WRAPPED.fights
  const total = f.seasons.reduce(
    (t, s) => ({
      fights: t.fights + s.fights,
      won: t.won + s.won,
      lost: t.lost + s.lost,
      even: t.even + s.even,
    }),
    { fights: 0, won: 0, lost: 0, even: 0 },
  )
  const i = f.initiations
  const g = f.ganks
  return (
    <SlideFrame
      background="linear-gradient(170deg, #c2410c 0%, #7c2d12 45%, #2a0e05 100%)"
      color="#fff7ed"
      blobs={[{ color: "#fdba7422", size: 220, top: "-90px", right: "-90px" }]}
      className="justify-center-safe"
    >
      <Kicker>Teamfights</Kicker>
      <p
        className="wr-pop mt-2 font-black leading-none tracking-tighter text-[clamp(56px,17cqw,88px)] [@media(max-height:720px)]:text-[52px] text-[#fdba74]"
        style={delay(0.15)}
      >
        <CountUp value={total.fights} startAfter={0.15} />
      </p>
      <p className="wr-rise mt-1 text-lg font-bold" style={delay(0.3)}>
        teamfights: {String(total.won)} won, {String(total.lost)} lost,{" "}
        {String(total.even)} even.
      </p>
      <table
        className="wr-rise mt-3 w-full table-fixed border-collapse text-right text-sm"
        style={delay(0.45)}
      >
        <thead>
          <tr className="text-[11px] font-bold uppercase tracking-wider opacity-70">
            <th className="pb-1 text-left font-bold">Season</th>
            <th className="pb-1 font-bold">Fights</th>
            <th className="pb-1 font-bold">Won</th>
            <th className="pb-1 font-bold">Lost</th>
            <th className="pb-1 font-bold">Even</th>
          </tr>
        </thead>
        <tbody>
          {f.seasons.map(s => (
            <tr key={s.label} className="border-t border-white/15">
              <th
                scope="row"
                className="py-1 [@media(max-height:720px)]:py-0.5 text-left font-bold"
              >
                {s.label}
              </th>
              <td className="py-1 [@media(max-height:720px)]:py-0.5 font-black tabular-nums">
                {String(s.fights)}
              </td>
              <td className="py-1 [@media(max-height:720px)]:py-0.5 font-bold tabular-nums">
                {String(s.won)}
              </td>
              <td className="py-1 [@media(max-height:720px)]:py-0.5 font-bold tabular-nums">
                {String(s.lost)}
              </td>
              <td className="py-1 [@media(max-height:720px)]:py-0.5 font-bold tabular-nums opacity-70">
                {String(s.even)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-4 [@media(max-height:720px)]:mt-3 grid grid-cols-2 gap-4">
        <FightList
          title="Initiations"
          big={i.ours}
          sub={`of ${String(i.fights)} fights we started; ${record(i.won, i.lost)} when we did`}
          rows={i.top.map(p => ({ name: p.name, value: String(p.count) }))}
          at={0.65}
        />
        <FightList
          title="Ganks"
          big={g.total}
          sub="enemy kills outside teamfights, 2+ of us"
          rows={g.top.map(p => ({
            name: p.name,
            value: String(p.count),
            note: `${String(Math.round((100 * p.count) / p.of))}%`,
          }))}
          at={0.8}
        />
      </div>
      <p
        className="wr-rise mt-3 text-[10px] font-semibold leading-snug text-white/55"
        style={delay(1)}
      >
        Teamfights are OpenDota&apos;s (3+ hero deaths, 15 s apart at most)
        across {String(f.seasons.reduce((a, s) => a + s.games, 0))} games; won
        means the enemy lost more heroes. Initiations and ganks come from the{" "}
        {String(i.games)} S47–S48 replays: the initiator landed the first hit or
        spell of the exchange leading into a fight&apos;s first death. Gank % is
        the share of ganks in games that player played.
      </p>
    </SlideFrame>
  )
}

const ITEM_CDN =
  "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/"

const MeteorHammer = () => {
  const mh = WRAPPED.meteorHammer
  const [art, setArt] = useState(true)
  const bought = mh.seasons.reduce((a, s) => a + s.bought, 0)
  const tracked = mh.seasons.filter(s => s.towerDamage !== null)
  const tower = tracked.reduce((a, s) => a + s.towerDamage, 0)
  const other = tracked.reduce((a, s) => a + s.otherBuildingDamage, 0)
  const [top] = mh.buyers
  const last = mh.lastSecond
  return (
    <SlideFrame
      background="linear-gradient(170deg, #1e1b4b 0%, #581c87 40%, #9a3412 80%, #ea580c 100%)"
      color="#fff7ed"
      blobs={[
        { color: "#fb923c33", size: 220, bottom: "-80px", right: "-80px" },
        { color: "#ffffff14", size: 120, top: "60px", left: "-50px" },
      ]}
      className="justify-center-safe"
    >
      <Kicker>Meteor Hammer</Kicker>
      <h2
        className="wr-rise mt-2 whitespace-nowrap text-[clamp(26px,8.5cqw,44px)] font-black tracking-tight"
        style={delay(0.1)}
      >
        We got places to be
      </h2>
      <div className="wr-pop mt-5 flex items-center gap-4" style={delay(0.3)}>
        {art && (
          <img
            src={`${ITEM_CDN}meteor_hammer.png`}
            alt="Meteor Hammer"
            draggable={false}
            onError={() => {
              setArt(false)
            }}
            className="h-[62px] w-[86px] shrink-0 rounded-lg ring-2 ring-[#fb923c] shadow-[0_0_30px_rgba(251,146,60,0.6)]"
          />
        )}
        <div>
          <p className="text-5xl font-black leading-none tabular-nums text-[#fdba74]">
            <CountUp value={bought} ms={900} startAfter={0.3} />
          </p>
          <p className="text-sm font-bold">
            bought, {String(top.bought)} of them by {top.name}
          </p>
        </div>
      </div>
      <table
        className="wr-rise mt-6 w-full table-fixed border-collapse text-right"
        style={delay(0.5)}
      >
        <thead>
          <tr className="text-[11px] font-bold uppercase tracking-wider opacity-70">
            <th className="pb-1 text-left font-bold">Season</th>
            <th className="pb-1 font-bold">Bought</th>
            <th className="w-[42%] pb-1 font-bold">Tower damage</th>
          </tr>
        </thead>
        <tbody>
          {mh.seasons.map(s => (
            <tr key={s.label} className="border-t border-white/15">
              <th scope="row" className="py-1.5 text-left font-bold">
                {s.label}
              </th>
              <td className="py-1.5 font-black tabular-nums">
                {String(s.bought)}
              </td>
              <td className="py-1.5 font-black tabular-nums">
                {s.towerDamage === null ? (
                  <span className="font-bold opacity-50">n/a</span>
                ) : (
                  s.towerDamage.toLocaleString("en-US")
                )}
              </td>
            </tr>
          ))}
          <tr className="border-t-2 border-[#fdba74]">
            <th scope="row" className="py-1.5 text-left font-black">
              Total
            </th>
            <td className="py-1.5 text-lg font-black tabular-nums">
              {String(bought)}
            </td>
            <td className="py-1.5 text-lg font-black tabular-nums text-[#fdba74]">
              {tower.toLocaleString("en-US")}
            </td>
          </tr>
        </tbody>
      </table>
      <p
        className="wr-rise mt-5 rounded-xl bg-white/12 px-3 py-2 text-sm font-semibold leading-snug"
        style={delay(0.75)}
      >
        Cutting it close: {last.name}&apos;s {hero(last.hero).name} bought one{" "}
        {String(last.secondsBeforeEnd)} seconds before the game ended.
      </p>
      <p
        className="wr-rise mt-3 text-[11px] font-semibold leading-snug text-white/60"
        style={delay(0.9)}
      >
        Purchases from OpenDota&apos;s purchase logs; tower damage is Meteor
        Hammer damage to towers in the S47–S48 replays (S46 replays were never
        saved). Another {other.toLocaleString("en-US")} went into barracks,
        Ancients and other buildings.
      </p>
    </SlideFrame>
  )
}

const FirstPicks = () => {
  const fp = WRAPPED.firstPicks
  return (
    <SlideFrame
      background="#ff3b6b"
      color="#ffffff"
      blobs={[
        { color: "#ffffff33", size: 240, top: "-100px", left: "-80px" },
        { color: "#1238ff44", size: 130, bottom: "30px", right: "-40px" },
      ]}
      className="justify-center-safe"
    >
      <Kicker>Draft identity</Kicker>
      <h2
        className="wr-rise mt-4 text-5xl font-black tracking-tight leading-[0.95]"
        style={delay(0.1)}
      >
        Supports first.
      </h2>
      <p className="wr-rise mt-5 text-2xl font-bold" style={delay(0.3)}>
        Your first pick was a support in{" "}
        <span className="text-[#1d0030]">
          {String(fp.support.games)} of {String(fp.games)}
        </span>{" "}
        drafts — and those games went{" "}
        <span className="text-[#1d0030]">
          {record(fp.support.wins, fp.support.games - fp.support.wins)}
        </span>
        .
      </p>
      <div
        className="wr-rise mt-8 rounded-2xl bg-white/15 p-4"
        style={delay(0.6)}
      >
        <p className="text-xs font-bold uppercase tracking-widest text-white/80">
          Most common first pick
        </p>
        <p className="mt-1 text-2xl font-black">{fp.topPlayer.name}</p>
        <p className="text-base font-semibold">
          {String(fp.topPlayer.count)} of the {String(fp.topPlayer.gamesPlayed)}{" "}
          games {fp.topPlayer.name} played ·{" "}
          {record(fp.topPlayer.wins, fp.topPlayer.count - fp.topPlayer.wins)}
        </p>
      </div>
      <div
        className="wr-rise mt-3 flex items-center gap-3 rounded-2xl bg-white/15 p-4"
        style={delay(0.8)}
      >
        <HeroArt id={fp.topHero.hero} className="h-12 w-20 rounded-lg" />
        <p className="text-base font-semibold">
          <span className="font-black">{hero(fp.topHero.hero).name}</span>{" "}
          opened {String(fp.topHero.count)} drafts and went{" "}
          {record(fp.topHero.wins, fp.topHero.count - fp.topHero.wins)}.
        </p>
      </div>
    </SlideFrame>
  )
}

const Universe = () => {
  const u = WRAPPED.heroUniverse
  return (
    <SlideFrame
      background="#111827"
      color="#ffffff"
      className="justify-center-safe"
    >
      <Kicker>The hero universe</Kicker>
      <p
        className="wr-pop mt-4 font-black leading-none tracking-tighter text-[clamp(64px,20cqw,100px)] text-[#c6f432]"
        style={delay(0.15)}
      >
        {String(u.contested)}
        <span className="text-white/40 text-[0.45em]">/{String(u.total)}</span>
      </p>
      <p className="wr-rise mt-2 text-xl font-bold" style={delay(0.35)}>
        heroes showed up in your drafts, picked or banned by someone. You played{" "}
        {String(u.sharkPicked)} of them.
      </p>
      <p
        className="wr-rise mt-7 text-sm font-bold uppercase tracking-widest text-white/70"
        style={delay(0.55)}
      >
        Nobody touched these {String(u.untouched.length)}
      </p>
      <ul className="mt-3 grid grid-cols-4 gap-2">
        {u.untouched.map((id, i) => (
          <li key={id} className="wr-pop" style={delay(0.65 + i * 0.06)}>
            <HeroArt
              id={id}
              className="w-full aspect-[16/10] rounded-md grayscale opacity-70"
            />
            <p className="mt-1 text-[10px] font-semibold leading-tight text-white/70">
              {hero(id).name}
            </p>
          </li>
        ))}
      </ul>
    </SlideFrame>
  )
}

const NeverPlayed = () => {
  const n = WRAPPED.bannedNeverPlayed
  return (
    <SlideFrame
      background="linear-gradient(170deg, #1a2e05 0%, #0b1400 100%)"
      color="#ecfccb"
      blobs={[
        { color: "#84cc1633", size: 240, bottom: "-80px", left: "-80px" },
      ]}
      className="justify-center-safe"
    >
      <Kicker>The one you feared</Kicker>
      <h2
        className="wr-rise mt-4 text-5xl font-black tracking-tight leading-[0.95]"
        style={delay(0.1)}
      >
        Banned {String(n.bans)} times.
        <span className="block text-[#a3e635]">Picked 0.</span>
      </h2>
      <div className="wr-pop mt-7" style={delay(0.4)}>
        <HeroArt id={n.hero} className="w-full aspect-[16/9] rounded-2xl" />
      </div>
      <p className="wr-rise mt-6 text-xl font-bold" style={delay(0.65)}>
        {hero(n.hero).name} was the hero you banned most and never played.
      </p>
      <p className="wr-rise mt-3 text-xl font-bold" style={delay(0.85)}>
        The {String(n.wins + n.losses)} times it got through, you went{" "}
        <span className="text-[#a3e635]">{record(n.wins, n.losses)}</span>.
      </p>
    </SlideFrame>
  )
}

const ROLE: Record<number, string> = {
  1: "Carry",
  2: "Mid",
  3: "Offlane",
  4: "Pos 4",
  5: "Pos 5",
}

const roleLine = (position: number | null, usual: number | null) => {
  if (position === null) return ""
  if (usual === null) return `Sub, in at ${ROLE[position] ?? ""}`
  if (usual === position) return ROLE[position] ?? ""
  return `${ROLE[usual] ?? ""} → ${ROLE[position] ?? ""}`
}

const SorryMaroso = ({ at, children }: PropsWithChildren<{ at: number }>) => (
  <p
    className="wr-rise rounded-xl bg-[#facc15] px-3 py-2 [@media(max-height:720px)]:py-1.5 text-sm [@media(max-height:720px)]:text-[13px] font-bold leading-snug text-[#1e1b0b]"
    style={delay(at)}
  >
    {children} <span className="font-black italic">Sorry, Maroso!</span>
  </p>
)

const WeirdestGame = () => {
  const g = WRAPPED.weirdestGame
  const { alca, maroso } = g.dawnbreaker
  return (
    <SlideFrame
      background="linear-gradient(170deg, #475569 0%, #1e293b 50%, #0f172a 100%)"
      color="#f8fafc"
      blobs={[{ color: "#facc1518", size: 220, top: "-90px", right: "-90px" }]}
      className="justify-center-safe"
    >
      <Kicker>
        {g.season} · {g.date} · Game 2 vs {g.opponent}
      </Kicker>
      <h2
        className="wr-rise mt-2 whitespace-nowrap text-[clamp(24px,8cqw,36px)] font-black tracking-tight"
        style={delay(0.1)}
      >
        <span aria-hidden="true">🌪️ </span>The weirdest game
      </h2>
      <p
        className="wr-rise mt-3 [@media(max-height:720px)]:mt-2 text-[15px] [@media(max-height:720px)]:text-sm font-semibold leading-snug"
        style={delay(0.25)}
      >
        A tornado knocked out Maroso&apos;s internet right as the game started.
        We had to find a sub on the spot — and play the same draft.
      </p>
      <ol className="mt-4 [@media(max-height:720px)]:mt-3 flex flex-col gap-2 [@media(max-height:720px)]:gap-1">
        {g.lineup.map((p, i) => (
          <li
            key={p.name}
            className="wr-rise flex items-center gap-3"
            style={delay(0.4 + i * 0.08)}
          >
            <HeroArt
              id={p.hero}
              className="h-9 w-14 [@media(max-height:720px)]:h-8 [@media(max-height:720px)]:w-12 shrink-0 rounded-md"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-black leading-tight">
                {p.name}{" "}
                <span className="font-semibold text-white/70">
                  {hero(p.hero).name}
                </span>
              </p>
              <p
                className={`text-[11px] font-bold uppercase tracking-wider ${p.usual === p.position ? "text-white/50" : "text-[#facc15]"}`}
              >
                {roleLine(p.position, p.usual)}
              </p>
            </div>
            <p className="shrink-0 text-sm font-bold tabular-nums text-white/80">
              {p.kda}
            </p>
          </li>
        ))}
      </ol>
      <div
        className="wr-rise mt-4 [@media(max-height:720px)]:mt-2"
        style={delay(0.85)}
      >
        <p className="text-2xl font-black leading-tight">We won.</p>
        <p className="text-sm font-semibold text-white/70">
          {clock(g.seconds)} · started at {g.started}, after game 1 ended at{" "}
          {g.previousEnded}.
        </p>
      </div>
      <div className="mt-3 flex flex-col gap-2">
        <SorryMaroso at={1}>
          {g.sub.name} is {record(g.sub.wins, g.sub.games - g.sub.wins)}: the
          best win rate on Sharkhorse.
        </SorryMaroso>
        <SorryMaroso at={1.15}>
          Alca is {record(alca.wins, alca.losses)} on Dawnbreaker, the best
          Dawnbreaker win rate (Maroso: {record(maroso.wins, maroso.losses)}).
        </SorryMaroso>
      </div>
      {g.records.map(r => (
        <p
          key={r.label}
          className="wr-rise mt-3 text-[11px] font-semibold text-white/60"
          style={delay(1.3)}
        >
          {r.holder} also set the {r.label.replace(/^Most /, "")} record in this
          game: {r.value.toLocaleString("en-US")}.
        </p>
      ))}
    </SlideFrame>
  )
}

type Series = {
  stage: string
  opponent: string
  date: string
  games: readonly boolean[]
  forfeit: boolean
}

const isFinal = (s: Series) => s.stage.endsWith("inal")

const PlayoffRun = ({
  season,
  heading,
  sub,
  background,
  series,
}: {
  season: string
  heading: string
  sub?: string
  background: string
  series: readonly Series[]
}) => (
  <SlideFrame
    background={background}
    color="#ffffff"
    className="justify-center-safe"
  >
    <Kicker>{season} playoffs</Kicker>
    <h2
      className="wr-rise mt-3 text-4xl [@media(max-height:720px)]:text-3xl font-black tracking-tight leading-tight"
      style={delay(0.1)}
    >
      {heading}
    </h2>
    {sub && (
      <p
        className="wr-rise mt-2 text-lg font-semibold text-white/80"
        style={delay(0.2)}
      >
        {sub}
      </p>
    )}
    <ol className="mt-7 [@media(max-height:720px)]:mt-4 flex flex-col gap-3 [@media(max-height:720px)]:gap-2">
      {series.map((s, i) => {
        const wins = s.games.filter(Boolean).length
        const losses = s.games.length - wins
        const final = isFinal(s)
        return (
          <li
            key={`${s.stage}-${s.date}`}
            className={`wr-rise rounded-xl p-3 [@media(max-height:720px)]:py-2 ${final ? "bg-[#c6f432] text-[#0f1a00]" : "bg-white/10"}`}
            style={delay(0.3 + i * 0.15)}
          >
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-[11px] font-bold uppercase tracking-widest opacity-75">
                {s.stage} · {s.date}
              </p>
              <p className="text-xl font-black tabular-nums">
                {s.forfeit ? "W" : record(wins, losses)}
              </p>
            </div>
            <div className="flex items-center justify-between gap-2">
              <p className="min-w-0 font-bold leading-tight">vs {s.opponent}</p>
              {s.forfeit ? (
                <span className="shrink-0 text-[11px] font-bold uppercase tracking-wider opacity-75">
                  By forfeit
                </span>
              ) : (
                <span
                  className="flex shrink-0 gap-1"
                  aria-label={s.games.map(w => (w ? "W" : "L")).join(" ")}
                >
                  {s.games.map((w, g) => (
                    <span
                      key={g}
                      aria-hidden="true"
                      className={`grid h-5 w-5 place-items-center rounded text-[10px] font-black ${
                        w
                          ? final
                            ? "bg-[#0f1a00] text-[#c6f432]"
                            : "bg-[#c6f432] text-[#0f1a00]"
                          : final
                            ? "bg-[#0f1a00]/20"
                            : "bg-white/20"
                      }`}
                    >
                      {w ? "W" : "L"}
                    </span>
                  ))}
                </span>
              )}
            </div>
          </li>
        )
      })}
    </ol>
  </SlideFrame>
)

const S47Playoffs = () => {
  const played = WRAPPED.playoffs.S47.flatMap(s => s.games)
  const wins = played.filter(Boolean).length
  return (
    <PlayoffRun
      season="S47"
      heading="Didn't drop a game."
      sub={`A forfeit, then ${record(wins, played.length - wins)} in games — and the S47 Challenger title.`}
      background="linear-gradient(170deg, #0f766e 0%, #042f2e 100%)"
      series={WRAPPED.playoffs.S47}
    />
  )
}

const S48Playoffs = () => (
  <PlayoffRun
    season="S48"
    heading="Lost round 1. Then won four series in a row."
    background="linear-gradient(170deg, #1238ff 0%, #06122b 100%)"
    series={WRAPPED.playoffs.S48}
  />
)

const CONFETTI = ["#1238ff", "#ff3b6b", "#ffffff", "#00c48c", "#7b2cff"]

const Champions = () => {
  const { S48 } = WRAPPED.playoffs
  const final = S48[S48.length - 1]
  const downBy = final.games.findIndex(Boolean)
  const wonAfter = final.games.length - downBy
  const seasons = WRAPPED.titles.map(t => t.slice(1)).join(" & ")
  return (
    <SlideFrame
      background="linear-gradient(165deg, #ffe14d 0%, #ffb300 55%, #ff7a1a 100%)"
      color="#1f0e00"
      className="justify-center-safe text-center items-center"
    >
      {Array.from({ length: 22 }, (_, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="wr-fall absolute top-0 block h-3 w-2 rounded-sm"
          style={{
            left: `${String((i * 47) % 100)}%`,
            background: CONFETTI[i % CONFETTI.length],
            animationDelay: `${String((i * 0.37) % 3.2)}s`,
            animationDuration: `${String(2.6 + (i % 5) * 0.35)}s`,
          }}
        />
      ))}
      <p className="wr-rise text-xl font-bold" style={delay(0.1)}>
        Down 0–{String(downBy)} in the S48 grand final vs {final.opponent}.
      </p>
      <p className="wr-rise mt-2 text-xl font-bold" style={delay(0.5)}>
        Won the next {wonAfter === 3 ? "three" : String(wonAfter)}.
      </p>
      <div className="wr-pop mt-10" style={delay(0.9)}>
        <p className="text-6xl tracking-widest" aria-hidden="true">
          {"🏆".repeat(WRAPPED.titles.length)}
        </p>
        <p className="mt-4 text-sm font-black uppercase tracking-[0.3em]">
          AD2L Seasons {seasons}
        </p>
        <p className="mt-3 text-3xl font-black italic tracking-tight">
          Back-to-back
        </p>
        <h2 className="font-black leading-[0.9] tracking-tighter text-[clamp(48px,15cqw,76px)]">
          Challenger
          <span className="block">Champions</span>
        </h2>
      </div>
    </SlideFrame>
  )
}

const WRAITH_KING = 42

const TimelineStep = ({
  when,
  at,
  children,
}: PropsWithChildren<{ when: string; at: number }>) => (
  <li
    className="wr-rise relative before:absolute before:-left-[23px] before:top-1 before:h-3 before:w-3 before:rounded-full before:bg-[#4ade80] before:shadow-[0_0_10px_#4ade80]"
    style={delay(at)}
  >
    <p className="text-[11px] font-black uppercase tracking-[0.2em] text-[#4ade80]">
      {when}
    </p>
    <p className="mt-0.5 text-base font-semibold leading-snug">{children}</p>
  </li>
)

const Blackacre = () => {
  const b = WRAPPED.blackacre
  return (
    <SlideFrame
      background="radial-gradient(120% 80% at 50% 0%, #14532d 0%, #052e16 45%, #020a05 100%)"
      color="#ecfdf5"
      className="justify-center-safe"
    >
      <Kicker>Blackacre</Kicker>
      <h2
        className="wr-rise mt-2 whitespace-nowrap font-black leading-none tracking-tight text-[clamp(26px,10cqw,50px)]"
        style={delay(0.1)}
      >
        Death is my bitch
      </h2>
      <div className="wr-pop relative mt-5" style={delay(0.3)}>
        <HeroArt
          id={WRAITH_KING}
          className="w-full aspect-[16/9] [@media(max-height:720px)]:aspect-[2/1] rounded-2xl ring-2 ring-[#4ade80]/60 shadow-[0_0_40px_rgba(74,222,128,0.35)]"
        />
      </div>
      <ol className="ml-2 mt-6 [@media(max-height:720px)]:mt-4 flex flex-col gap-4 [@media(max-height:720px)]:gap-3 border-l-2 border-[#4ade80]/40 pl-4">
        <TimelineStep when="February 2026" at={0.55}>
          Diagnosed with cancer during the Season 46 playoff run.
        </TimelineStep>
        <TimelineStep when="Season 48" at={0.8}>
          Came back while still under treatment: {String(b.s48.games)} of{" "}
          {String(b.s48.of)} games on the offlane,{" "}
          {record(b.s48.wins, b.s48.games - b.s48.wins)}.
        </TimelineStep>
        <TimelineStep when="The grand final" at={1.05}>
          Played all {String(b.s48Playoffs.games)} playoff games and all{" "}
          {String(b.grandFinal.played)} of the grand final —{" "}
          {hero(b.deciderHero).name} in the game-5 decider. Challenger champion.
        </TimelineStep>
      </ol>
    </SlideFrame>
  )
}

const ThankYou = ({
  name,
  at,
  note,
  children,
}: PropsWithChildren<{ name: string; at: number; note?: string }>) => (
  <li
    className="wr-rise rounded-2xl bg-white/12 px-4 py-3 [@media(max-height:720px)]:py-2"
    style={delay(at)}
  >
    <p className="text-2xl [@media(max-height:720px)]:text-xl font-black leading-tight">
      {name}
    </p>
    <p className="mt-0.5 text-[15px] [@media(max-height:720px)]:text-sm font-semibold leading-snug">
      {children}
    </p>
    {note && (
      <p className="mt-1 text-[11px] font-bold uppercase tracking-wider text-[#fecdd3]">
        {note}
      </p>
    )}
  </li>
)

const DotaWives = () => {
  const m = WRAPPED.marosoS48
  return (
    <SlideFrame
      background="linear-gradient(170deg, #fb7185 0%, #be123c 55%, #4c0519 100%)"
      color="#fff1f2"
      blobs={[
        { color: "#ffffff1f", size: 200, top: "-70px", right: "-70px" },
        { color: "#fda4af33", size: 140, bottom: "-40px", left: "-50px" },
      ]}
      className="justify-center-safe"
    >
      <Kicker>Thank you</Kicker>
      <h2
        className="wr-rise mt-2 whitespace-nowrap text-[clamp(26px,8.5cqw,44px)] font-black tracking-tight"
        style={delay(0.1)}
      >
        To the Dota wives <span aria-hidden="true">❤️</span>
      </h2>
      <ol className="mt-5 [@media(max-height:720px)]:mt-3 flex flex-col gap-3 [@media(max-height:720px)]:gap-2">
        <ThankYou name="Jess" at={0.3}>
          For letting Scott captain this team for the full year, and for being a
          supportive, listening ear.
        </ThankYou>
        <ThankYou
          name="Emma"
          at={0.5}
          note={`Maroso: ${String(m.games)} of ${String(m.of)} S48 games, all ${String(m.grandFinal.played)} in the grand final`}
        >
          For watching Henry and letting Maroso stand in for half of Season 48,
          including the grand finals.
        </ThankYou>
        <ThankYou name="Haley" at={0.7}>
          For skillfully extracting Blackacre from her family&apos;s
          Thanksgiving so he could play in the best of 5.
        </ThankYou>
      </ol>
      <p
        className="wr-rise mt-5 [@media(max-height:720px)]:mt-3 text-base [@media(max-height:720px)]:text-sm font-bold leading-snug"
        style={delay(0.95)}
      >
        Thank you all for the sacrifices and patience you had with your husbands
        as they enjoyed this game together!
      </p>
    </SlideFrame>
  )
}

const Summary = ({ onReplay }: { onReplay: () => void }) => {
  const [copied, setCopied] = useState(false)
  const [topHero] = WRAPPED.topHeroes
  const [topBan] = WRAPPED.bansAgainst.top

  const share = async () => {
    const url = `${window.location.origin}/wrapped/sharkhorse`
    // `navigator.share` is missing on most desktop browsers, despite the DOM
    // types declaring it unconditionally.
    const nav = navigator as Partial<Navigator>
    if (nav.share) {
      try {
        await nav.share({ title: "Sharkhorse Wrapped", url })
      } catch {
        // Dismissing the share sheet rejects; nothing to do.
      }
      return
    }
    await navigator.clipboard.writeText(url)
    setCopied(true)
  }

  const stats: [string, string][] = [
    ["Games", String(totals.games)],
    ["Record", record(totals.wins, totals.losses)],
    ["Win rate", winRate(totals.wins, totals.losses)],
    ["Minutes", totals.minutes.toLocaleString("en-US")],
    ["Top hero", hero(topHero.hero).name],
    ["Most banned", hero(topBan.hero).name],
    ["First pick", WRAPPED.firstPicks.topPlayer.name],
    ["Challenger titles", WRAPPED.titles.join(" & ")],
  ]

  return (
    <SlideFrame
      background="linear-gradient(160deg, #06122b 0%, #0b2a6b 60%, #1238ff 100%)"
      color="#ffffff"
      className="justify-center-safe"
    >
      <div
        className="wr-pop rounded-3xl bg-[#c6f432] p-5 text-[#0f1a00] shadow-2xl"
        style={delay(0.1)}
      >
        <p className="text-xs font-black uppercase tracking-[0.25em]">
          {WRAPPED.seasonsLabel}
        </p>
        <p className="mt-1 text-4xl font-black tracking-tight">
          Sharkhorse Wrapped
        </p>
        <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3">
          {stats.map(([label, value]) => (
            <div key={label} className="min-w-0">
              <dt className="text-[10px] font-bold uppercase tracking-widest opacity-70">
                {label}
              </dt>
              <dd className="text-lg font-black leading-tight truncate">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="wr-rise mt-6 flex gap-3" style={delay(0.5)}>
        <button
          type="button"
          onClick={() => void share()}
          className="flex-1 rounded-full bg-white py-3 text-base font-black text-[#06122b]"
        >
          {copied ? "Link copied" : "Share"}
        </button>
        <button
          type="button"
          onClick={onReplay}
          className="flex-1 rounded-full border-2 border-white py-3 text-base font-black"
        >
          Watch again
        </button>
      </div>
    </SlideFrame>
  )
}

export type SlideProps = { onReplay: () => void }

/** In story order. `label` names the slide for screen readers. */
export const SLIDES: {
  label: string
  render: (props: SlideProps) => ReactElement
}[] = [
  { label: "Sharkhorse Wrapped", render: () => <Cover /> },
  { label: "Minutes played", render: () => <Time /> },
  { label: "Record", render: () => <Record /> },
  { label: "Top heroes", render: () => <TopHeroes /> },
  { label: "Number one hero", render: () => <TopHero /> },
  { label: "Most banned against", render: () => <Bans /> },
  { label: "Ban magnet", render: () => <BanMagnet /> },
  { label: "Players", render: () => <Roster /> },
  { label: "Signature heroes", render: () => <Signatures /> },
  { label: "Hero pools", render: () => <Pools /> },
  { label: "Wards placed", render: () => <WardsPlaced /> },
  { label: "Wards dewarded", render: () => <WardsDewarded /> },
  { label: "Camps stacked", render: () => <CampsStacked /> },
  { label: "Record book", render: () => <RecordBook /> },
  { label: "Teamfights", render: () => <Teamfights /> },
  { label: "We got places to be", render: () => <MeteorHammer /> },
  { label: "Pubs together", render: () => <PubsTogether /> },
  { label: "First picks", render: () => <FirstPicks /> },
  { label: "Heroes contested", render: () => <Universe /> },
  { label: "Banned, never played", render: () => <NeverPlayed /> },
  { label: "The weirdest game", render: () => <WeirdestGame /> },
  { label: "S47 playoffs", render: () => <S47Playoffs /> },
  { label: "S48 playoffs", render: () => <S48Playoffs /> },
  { label: "Champions", render: () => <Champions /> },
  { label: "Death is my bitch", render: () => <Blackacre /> },
  { label: "To the Dota wives", render: () => <DotaWives /> },
  { label: "Summary", render: props => <Summary {...props} /> },
]
