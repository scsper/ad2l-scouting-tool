import { afterEach, describe, expect, it, vi } from "vitest"
import { layoutZoom } from "./viewport"

const coarse = (matches: boolean) => {
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => ({ matches })),
  )
}

const screenWidth = (width: number) => {
  vi.spyOn(window.screen, "width", "get").mockReturnValue(width)
}

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe("layoutZoom", () => {
  it("undoes a touch browser's desktop-site zoom-out", () => {
    coarse(true)
    screenWidth(412)
    vi.spyOn(window, "innerWidth", "get").mockReturnValue(980)
    expect(layoutZoom()).toBeCloseTo(980 / 412)
  })

  it("leaves an ordinary phone, foldable or tablet alone", () => {
    coarse(true)
    screenWidth(884)
    vi.spyOn(window, "innerWidth", "get").mockReturnValue(884)
    expect(layoutZoom()).toBe(1)
  })

  it("never zooms a mouse-driven desktop", () => {
    coarse(false)
    screenWidth(412)
    vi.spyOn(window, "innerWidth", "get").mockReturnValue(1440)
    expect(layoutZoom()).toBe(1)
  })

  it("does nothing when the screen size is unknown", () => {
    coarse(true)
    screenWidth(0)
    expect(layoutZoom()).toBe(1)
  })
})
