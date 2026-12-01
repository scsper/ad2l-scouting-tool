import type { ReactNode } from "react"
import { afterEach, describe, expect, it, vi } from "vitest"
import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { Provider } from "react-redux"
import { MemoryRouter, useLocation } from "react-router"
import { makeStore } from "../../app/store"
import { stubFetch } from "../../utils/test-fetch"
import { App } from "../../App"
import { WRAPPED } from "./sharkhorse-wrapped-data"
import { SLIDES } from "./slides"

// A visitor who has never signed in: Clerk renders only its signed-out
// branches. If the recap were behind the auth shell, this is where it would
// show the sign-in prompt instead.
vi.mock("@clerk/react", () => ({
  Show: ({ when, children }: { when: string; children: ReactNode }) => (
    <>{when === "signed-out" ? children : null}</>
  ),
  SignInButton: ({ children }: { children: ReactNode }) => <>{children}</>,
  UserButton: () => null,
  useAuth: () => ({ getToken: () => Promise.resolve(null) }),
}))

const SearchProbe = () => {
  const { search } = useLocation()
  return <span data-testid="search">{search}</span>
}

function renderAt(path: string) {
  // No routes: any API call at all fails the test loudly.
  stubFetch({})
  return render(
    <Provider store={makeStore()}>
      <MemoryRouter initialEntries={[path]}>
        <App />
        <SearchProbe />
      </MemoryRouter>
    </Provider>,
  )
}

const findSlide = (label: string, n: number) =>
  screen.findByRole(
    "region",
    { name: `${label} (${String(n)} of ${String(SLIDES.length)})` },
    { timeout: 5000 },
  )

afterEach(() => {
  vi.unstubAllGlobals()
})

describe("SharkhorseWrapped", () => {
  it("opens for a signed-out visitor without touching the API", async () => {
    renderAt("/wrapped/sharkhorse")

    expect(await findSlide("Sharkhorse Wrapped", 1)).toBeInTheDocument()
    expect(
      screen.queryByText("Please sign in to continue"),
    ).not.toBeInTheDocument()
    expect(vi.mocked(fetch)).not.toHaveBeenCalled()
  })

  it("steps through the cards with the buttons and arrow keys", async () => {
    const user = userEvent.setup()
    renderAt("/wrapped/sharkhorse")
    await findSlide("Sharkhorse Wrapped", 1)

    await user.click(screen.getByRole("button", { name: "Next slide" }))
    expect(await findSlide("Minutes played", 2)).toBeInTheDocument()
    expect(screen.getByTestId("search")).toHaveTextContent("?slide=2")

    fireEvent.keyDown(window, { key: "ArrowRight" })
    expect(await findSlide("Record", 3)).toBeInTheDocument()

    fireEvent.keyDown(window, { key: "ArrowLeft" })
    fireEvent.keyDown(window, { key: "ArrowLeft" })
    expect(await findSlide("Sharkhorse Wrapped", 1)).toBeInTheDocument()
    expect(screen.getByTestId("search")).toBeEmptyDOMElement()
  })

  it("deep-links to a card and replays from the summary", async () => {
    const user = userEvent.setup()
    renderAt(`/wrapped/sharkhorse?slide=${String(SLIDES.length)}`)

    expect(await findSlide("Summary", SLIDES.length)).toBeInTheDocument()
    await user.click(screen.getByRole("button", { name: "Watch again" }))
    expect(await findSlide("Sharkhorse Wrapped", 1)).toBeInTheDocument()
  })

  it("totals the supports' wards across seasons", async () => {
    const placed = SLIDES.findIndex(s => s.label === "Wards placed") + 1
    renderAt(`/wrapped/sharkhorse?slide=${String(placed)}`)
    await findSlide("Wards placed", placed)
    // 1,587 the aeroman + 789 Alca + 932 EpiPen.
    expect(screen.getByText("3,308")).toBeInTheDocument()

    fireEvent.keyDown(window, { key: "ArrowRight" })
    await findSlide("Wards dewarded", placed + 1)
    // S47–S48 only: 369 the aeroman + 72 Alca + 275 EpiPen.
    expect(screen.getByText("716")).toBeInTheDocument()
    expect(screen.getAllByText("n/a")).toHaveLength(2)
  })

  it("totals camps stacked across seasons", async () => {
    const n = SLIDES.findIndex(s => s.label === "Camps stacked") + 1
    renderAt(`/wrapped/sharkhorse?slide=${String(n)}`)
    await findSlide("Camps stacked", n)
    // 241 in S46 + 141 in S47 + 279 in S48.
    expect(screen.getAllByText("661").length).toBeGreaterThan(0)
    expect(screen.getByText(/in 67 games/)).toBeInTheDocument()
  })

  it("lists every single-game record, with both holders of a tie", async () => {
    const n = SLIDES.findIndex(s => s.label === "Record book") + 1
    renderAt(`/wrapped/sharkhorse?slide=${String(n)}`)
    const slide = await findSlide("Record book", n)
    expect(within(slide).getAllByRole("listitem")).toHaveLength(11)
    expect(within(slide).getByText("81,505")).toBeInTheDocument()
    expect(within(slide).getByText("38.0")).toBeInTheDocument()
    // 21 kills, twice: Dominus Tecum's Void Spirit and Maroso's Dawnbreaker.
    const kills = within(slide).getByText("Most kills").closest("li")
    expect(kills).toHaveTextContent("Dominus Tecum")
    expect(kills).toHaveTextContent("Maroso")
    // The support records, including the 19-deward tie.
    const wards = within(slide).getByText("Most wards placed").closest("li")
    expect(wards).toHaveTextContent(/the aeroman.*Ogre Magi.*60/)
    const dewards = within(slide).getByText("Most wards dewarded").closest("li")
    expect(dewards).toHaveTextContent("the aeroman")
    expect(dewards).toHaveTextContent("EpiPen")
    const camps = within(slide).getByText("Most camps stacked").closest("li")
    expect(camps).toHaveTextContent(/Ringmaster.*32/)
  })

  it("shows pubs together for 2026 and all time", async () => {
    const n = SLIDES.findIndex(s => s.label === "Pubs together") + 1
    renderAt(`/wrapped/sharkhorse?slide=${String(n)}`)
    const slide = await findSlide("Pubs together", n)
    // 651 duos + 287 trios + 78 four-stacks + 43 five-stacks.
    expect(within(slide).getAllByText("1,059").length).toBeGreaterThan(0)
    expect(within(slide).getByText("2,899")).toBeInTheDocument()
    const duos = within(slide).getByRole("rowheader", { name: "Duos" })
    expect(duos.closest("tr")).toHaveTextContent(/651.*2,227/)
  })

  it("tells Blackacre's comeback over Wraith King", async () => {
    const n = SLIDES.findIndex(s => s.label === "Death is my bitch") + 1
    renderAt(`/wrapped/sharkhorse?slide=${String(n)}`)
    const slide = await findSlide("Death is my bitch", n)
    expect(
      within(slide).getByRole("heading", { name: "Death is my bitch" }),
    ).toBeInTheDocument()
    expect(within(slide).getByAltText("Wraith King")).toBeInTheDocument()
    expect(slide).not.toHaveTextContent("Reincarnation")
    expect(slide).toHaveTextContent("28 of 30 games on the offlane, 19–9")
    expect(slide).toHaveTextContent("Underlord in the game-5 decider")
  })

  it("tells the tornado game with its sub lineup and the sorry-Marosos", async () => {
    const n = SLIDES.findIndex(s => s.label === "The weirdest game") + 1
    renderAt(`/wrapped/sharkhorse?slide=${String(n)}`)
    const slide = await findSlide("The weirdest game", n)
    expect(slide).toHaveTextContent("tornado")
    const lineup = within(slide).getAllByRole("listitem")
    expect(lineup).toHaveLength(5)
    expect(slide).toHaveTextContent("FishC Wraith KingOfflane → Mid")
    expect(slide).toHaveTextContent("MrPiffles LionSub, in at Pos 4")
    expect(slide).toHaveTextContent(
      "MrPiffles is 1–0: the best win rate on Sharkhorse",
    )
    expect(slide).toHaveTextContent("Alca is 1–0 on Dawnbreaker")
    expect(within(slide).getAllByText("Sorry, Maroso!")).toHaveLength(2)
  })

  it("thanks the Dota wives by name", async () => {
    const n = SLIDES.findIndex(s => s.label === "To the Dota wives") + 1
    renderAt(`/wrapped/sharkhorse?slide=${String(n)}`)
    const slide = await findSlide("To the Dota wives", n)
    const cards = within(slide).getAllByRole("listitem")
    expect(cards.map(c => c.querySelector("p")?.textContent)).toEqual([
      "Jess",
      "Emma",
      "Haley",
    ])
    expect(cards[1]).toHaveTextContent("14 of 30 S48 games")
    expect(slide).toHaveTextContent("Thank you all for the sacrifices")
  })

  it("totals teamfights by season with the top initiators and gankers", async () => {
    const n = SLIDES.findIndex(s => s.label === "Teamfights") + 1
    renderAt(`/wrapped/sharkhorse?slide=${String(n)}`)
    const slide = await findSlide("Teamfights", n)
    // 175 + 164 + 242 fights; 88 + 81 + 144 won, 67 + 67 + 75 lost.
    expect(within(slide).getAllByText("581").length).toBeGreaterThan(0)
    expect(slide).toHaveTextContent("313 won, 209 lost, 59 even")
    const s48 = within(slide).getByRole("rowheader", { name: "S48" })
    expect(s48.closest("tr")).toHaveTextContent(/242.*144.*75.*23/)
    const lists = within(slide).getAllByRole("list")
    expect(lists).toHaveLength(2)
    for (const list of lists) {
      expect(within(list).getAllByRole("listitem")).toHaveLength(5)
    }
    // Count and share read as two numbers, not "50265%".
    expect(lists[1]).toHaveTextContent("the aeroman502 65%")
  })

  it("shows Elder Titan's ban count in the same red as the others", async () => {
    const n = SLIDES.findIndex(s => s.label === "Most banned against") + 1
    renderAt(`/wrapped/sharkhorse?slide=${String(n)}`)
    const slide = await findSlide("Most banned against", n)
    const et = within(slide).getByText("53")
    const lifestealer = within(slide).getByText("20")
    expect(et.className).toContain("text-[#ff3b3b]")
    expect(et.className).toBe(lifestealer.className)
    expect(et.closest("p")).toHaveTextContent("banned in 53 of 66 games.")
  })

  it("counts Meteor Hammers by season with their tower damage", async () => {
    const n = SLIDES.findIndex(s => s.label === "We got places to be") + 1
    renderAt(`/wrapped/sharkhorse?slide=${String(n)}`)
    const slide = await findSlide("We got places to be", n)
    expect(
      within(slide).getByRole("heading", { name: "We got places to be" }),
    ).toBeInTheDocument()
    const row = (label: string) =>
      within(slide).getByRole("rowheader", { name: label }).closest("tr")
    expect(row("S46")).toHaveTextContent(/2.*n\/a/)
    expect(row("S47")).toHaveTextContent(/1.*2,053/)
    expect(row("S48")).toHaveTextContent(/8.*15,543/)
    // 2,053 + 15,543; S46 has no replays to measure.
    expect(row("Total")).toHaveTextContent(/11.*17,596/)
    expect(slide).toHaveTextContent("24 seconds before the game ended")
  })

  it("runs edge to edge with browser bars tinted to the card, then restores", async () => {
    const { unmount } = renderAt("/wrapped/sharkhorse")
    await findSlide("Sharkhorse Wrapped", 1)
    const meta = (name: string) =>
      document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`)

    expect(meta("viewport")?.content).toContain("viewport-fit=cover")
    await waitFor(() => {
      expect(meta("theme-color")?.content).toBe("#06122b")
    })
    fireEvent.keyDown(window, { key: "ArrowRight" })
    await waitFor(() => {
      expect(meta("theme-color")?.content).toBe("#ff5ec4")
    })

    unmount()
    expect(meta("theme-color")).toBeNull()
    expect(meta("viewport")).toBeNull()
  })

  it("takes the whole screen on the first tap on a phone that allows it", async () => {
    const requestFullscreen = vi.fn(() => Promise.resolve())
    Object.defineProperty(document, "fullscreenEnabled", {
      value: true,
      configurable: true,
    })
    document.documentElement.requestFullscreen = requestFullscreen
    vi.stubGlobal(
      "matchMedia",
      vi.fn(() => ({ matches: true })),
    )
    try {
      renderAt("/wrapped/sharkhorse")
      const cover = await findSlide("Sharkhorse Wrapped", 1)
      expect(
        screen.getByRole("button", { name: "Full screen" }),
      ).toBeInTheDocument()

      fireEvent.click(cover, { clientX: 300 })
      await findSlide("Minutes played", 2)
      fireEvent.click(screen.getByRole("region"), { clientX: 300 })
      await findSlide("Record", 3)
      // Once: backing out of fullscreen is not undone by the next tap.
      expect(requestFullscreen).toHaveBeenCalledTimes(1)
    } finally {
      Reflect.deleteProperty(document, "fullscreenEnabled")
      Reflect.deleteProperty(document.documentElement, "requestFullscreen")
    }
  })

  it("offers no fullscreen where the browser has none", async () => {
    renderAt("/wrapped/sharkhorse")
    await findSlide("Sharkhorse Wrapped", 1)
    expect(
      screen.queryByRole("button", { name: "Full screen" }),
    ).not.toBeInTheDocument()
  })

  it("falls back to the first card for a slide that doesn't exist", async () => {
    renderAt("/wrapped/sharkhorse?slide=99")
    expect(await findSlide("Sharkhorse Wrapped", 1)).toBeInTheDocument()
  })
})

// The data is a hand-run snapshot, so these are the cross-checks that would
// catch a bad regeneration before it went out on a public page.
describe("sharkhorse-wrapped-data", () => {
  const { totals } = WRAPPED

  it("adds the seasons up to the totals", () => {
    const wins = WRAPPED.seasons.reduce((s, x) => s + x.wins, 0)
    const losses = WRAPPED.seasons.reduce((s, x) => s + x.losses, 0)
    expect([wins, losses]).toEqual([totals.wins, totals.losses])
    expect(totals.wins + totals.losses).toBe(totals.games)
  })

  it("accounts for all five slots of every game", () => {
    const regulars = WRAPPED.roster.reduce((s, p) => s + p.games, 0)
    expect(regulars + WRAPPED.standIns.games).toBe(5 * totals.games)
  })

  it("splits every drafted game's first pick into support or core", () => {
    const { firstPicks } = WRAPPED
    expect(firstPicks.support.games + firstPicks.core.games).toBe(
      firstPicks.games,
    )
  })

  it("ends every title run on a final the team won", () => {
    const flagged = WRAPPED.seasons.filter(s => s.title).map(s => s.label)
    expect(flagged).toEqual(WRAPPED.titles)

    for (const season of WRAPPED.titles) {
      const run: readonly { stage: string; games: readonly boolean[] }[] =
        WRAPPED.playoffs[season]
      const final = run[run.length - 1]
      const wins = final.games.filter(Boolean).length
      expect(final.stage).toMatch(/final$/i)
      expect(wins).toBeGreaterThan(final.games.length - wins)
    }
  })

  it("never counts ward stats from more games than were played", () => {
    for (const player of WRAPPED.wards) {
      expect(player.seasons.map(s => s.label)).toEqual(
        WRAPPED.seasons.map(s => s.label),
      )
      for (const s of player.seasons) {
        expect(s.placedGames).toBeLessThanOrEqual(s.games)
        expect(s.dewardGames).toBeLessThanOrEqual(s.games)
      }
    }
  })

  it("splits the team's camps stacked exactly among its players", () => {
    const { players, standIns, team } = WRAPPED.campsStacked
    team.forEach((season, i) => {
      const byPlayer = players.reduce((a, p) => a + p.seasons[i].stacked, 0)
      expect(byPlayer + standIns[i].stacked).toBe(season.stacked)
      expect(season.dataGames).toBeLessThanOrEqual(season.games)
    })
  })

  it("never counts fewer pubs all time than in 2026", () => {
    const { sizes, pairs } = WRAPPED.pubStacks
    for (const row of [...sizes, ...pairs]) {
      expect(row.allTime.games).toBeGreaterThanOrEqual(row.y2026.games)
      expect(row.y2026.wins).toBeLessThanOrEqual(row.y2026.games)
    }
  })

  it("backs the weirdest-game copy", () => {
    const { won, sub, dawnbreaker } = WRAPPED.weirdestGame
    // The card says "We won" and makes both sorry-Maroso claims outright.
    expect(won).toBe(true)
    expect(sub.bestWinRate).toBe(true)
    const rate = (r: { wins: number; losses: number }) =>
      r.wins / (r.wins + r.losses)
    expect(rate(dawnbreaker.alca)).toBeGreaterThan(rate(dawnbreaker.maroso))
  })

  it("keeps the fight numbers consistent", () => {
    const { seasons, initiations, ganks } = WRAPPED.fights
    for (const s of seasons) expect(s.won + s.lost + s.even).toBe(s.fights)
    expect(initiations.won + initiations.lost + initiations.even).toBe(
      initiations.ours,
    )
    expect(initiations.ours).toBeLessThanOrEqual(initiations.fights)
    expect(initiations.top.length).toBeLessThanOrEqual(5)
    for (const p of ganks.top) expect(p.count).toBeLessThanOrEqual(p.of)
  })

  it("matches Meteor Hammer buyers to purchases", () => {
    const { seasons, buyers } = WRAPPED.meteorHammer
    const bought = seasons.reduce((a, s) => a + s.bought, 0)
    expect(buyers.reduce((a, b) => a + b.bought, 0)).toBe(bought)
  })

  it("has art for every hero a slide names", () => {
    const named = [
      ...WRAPPED.topHeroes.map(h => h.hero),
      ...WRAPPED.bansAgainst.top.map(b => b.hero),
      ...WRAPPED.banMagnet.heroes,
      ...WRAPPED.signatures.map(s => s.hero),
      ...WRAPPED.heroUniverse.untouched,
      WRAPPED.firstPicks.topHero.hero,
      WRAPPED.bannedNeverPlayed.hero,
      ...WRAPPED.records.flatMap(r => r.holders.map(h => h.hero)),
      WRAPPED.meteorHammer.lastSecond.hero,
    ]
    const heroes: Record<string, unknown> = WRAPPED.heroes
    for (const id of named) expect(heroes[String(id)]).toBeDefined()
  })
})
