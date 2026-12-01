import { useCallback, useEffect, useRef, useState } from "react"
import type { MouseEvent, TouchEvent } from "react"
import { useSearchParams } from "react-router"
import { SLIDES } from "./slides"
import { WRAPPED } from "./sharkhorse-wrapped-data"
import { TintContext } from "./wrapped-ui"
import "./wrapped.css"

const CDN =
  "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/"

const SWIPE_PX = 50

/**
 * Sets a `<meta name>` (creating it if the page has none) and returns how to
 * put it back, so the recap's phone tweaks never leak into the rest of the app.
 */
function setMeta(name: string, content: string): () => void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`)
  const created = el === null
  if (el === null) {
    el = document.createElement("meta")
    el.name = name
    document.head.appendChild(el)
  }
  const meta = el
  const previous = meta.content
  meta.content = content
  return () => {
    if (created) meta.remove()
    else meta.content = previous
  }
}

/**
 * Phones are the only place the browser's own fullscreen is worth asking for:
 * on a desktop the card is a fixed-size frame and fullscreen just adds black.
 * iPhone Safari has no element fullscreen at all, so this is false there and
 * the page falls back to running edge to edge under tinted bars.
 */
function canGoFullscreen(): boolean {
  const doc = document as Partial<Document>
  const win = window as Partial<Window>
  return (
    doc.fullscreenEnabled === true &&
    win.matchMedia?.("(pointer: coarse)").matches === true
  )
}

/**
 * Sharkhorse's S46–S48 recap, told as a run of story cards.
 *
 * Public on purpose: it is mounted outside the auth shell and reads nothing but
 * the frozen numbers in `sharkhorse-wrapped-data.ts`, so a link pasted into a
 * team chat opens for people who have never signed in.
 *
 * The slide lives in `?slide=` (1-based) so a refresh, or a link to one card,
 * lands where it points. It is replaced rather than pushed: back should leave
 * the recap, not step through sixteen cards of history.
 */
export const SharkhorseWrapped = () => {
  const [params, setParams] = useSearchParams()
  const requested = Number(params.get("slide") ?? "1") - 1
  const index =
    Number.isInteger(requested) && requested >= 0 && requested < SLIDES.length
      ? requested
      : 0
  const touchX = useRef<number | null>(null)
  const [tint, setTint] = useState<string | null>(null)
  const [fullscreenOk] = useState(canGoFullscreen)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const triedFullscreen = useRef(false)

  // Run the card edge to edge on phones (under the notch and home indicator),
  // and own the browser-bar colour while the recap is open. Declared before the
  // tint effect so the page's original values are what gets restored.
  useEffect(() => {
    const viewport =
      document.head.querySelector<HTMLMetaElement>('meta[name="viewport"]')
        ?.content ?? "width=device-width, initial-scale=1.0"
    const restoreViewport = setMeta(
      "viewport",
      viewport.includes("viewport-fit")
        ? viewport
        : `${viewport}, viewport-fit=cover`,
    )
    const restoreTheme = setMeta("theme-color", "#000000")
    return () => {
      restoreViewport()
      restoreTheme()
    }
  }, [])

  useEffect(() => {
    if (tint === null) return
    document.head
      .querySelector<HTMLMetaElement>('meta[name="theme-color"]')
      ?.setAttribute("content", tint)
  }, [tint])

  useEffect(() => {
    if (!fullscreenOk) return
    const onChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement))
    }
    document.addEventListener("fullscreenchange", onChange)
    return () => {
      document.removeEventListener("fullscreenchange", onChange)
    }
  }, [fullscreenOk])

  // The first tap that starts the story also takes the whole screen. Once only:
  // someone who backs out of fullscreen has said what they want.
  const enterFullscreenOnce = () => {
    if (!fullscreenOk || triedFullscreen.current) return
    triedFullscreen.current = true
    if (document.fullscreenElement) return
    document.documentElement
      .requestFullscreen({ navigationUI: "hide" })
      .catch(() => {
        // Refused (no gesture, or the browser said no): stay edge to edge.
      })
  }

  const toggleFullscreen = () => {
    triedFullscreen.current = true
    const done = () => undefined
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(done)
    } else {
      document.documentElement
        .requestFullscreen({ navigationUI: "hide" })
        .catch(done)
    }
  }

  const go = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(SLIDES.length - 1, next))
      setParams(clamped === 0 ? {} : { slide: String(clamped + 1) }, {
        replace: true,
      })
    },
    [setParams],
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(index + 1)
      if (e.key === "ArrowLeft") go(index - 1)
    }
    window.addEventListener("keydown", onKey)
    return () => {
      window.removeEventListener("keydown", onKey)
    }
  }, [go, index])

  useEffect(() => {
    const previous = document.title
    document.title = "Sharkhorse Wrapped · AD2L S46–S48"
    return () => {
      document.title = previous
    }
  }, [])

  // Warm the cache with every portrait once the first card is up, so later
  // cards don't pop their art in a beat after the text.
  useEffect(() => {
    const timer = setTimeout(() => {
      for (const { slug } of Object.values(WRAPPED.heroes)) {
        new Image().src = `${CDN}${slug}.png`
      }
    }, 800)
    return () => {
      clearTimeout(timer)
    }
  }, [])

  // Instagram's convention: the left third goes back, anywhere else goes on.
  // Clicks on the card's own controls are theirs, not navigation.
  const onTap = (e: MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button, a")) return
    enterFullscreenOnce()
    const { left, width } = e.currentTarget.getBoundingClientRect()
    go(e.clientX - left < width / 3 ? index - 1 : index + 1)
  }

  const onTouchStart = (e: TouchEvent) => {
    touchX.current = e.touches[0].clientX
  }

  const onTouchEnd = (e: TouchEvent) => {
    const start = touchX.current
    touchX.current = null
    if (start === null) return
    const dx = e.changedTouches[0].clientX - start
    if (Math.abs(dx) < SWIPE_PX) return
    // A swipe is a navigation of its own; stop it also landing as a tap.
    e.preventDefault()
    enterFullscreenOnce()
    go(dx < 0 ? index + 1 : index - 1)
  }

  const slide = SLIDES[index]

  return (
    <TintContext value={setTint}>
      <div className="fixed inset-0 z-50 flex items-center justify-center gap-6 bg-black text-white select-none">
        <NavButton
          direction="previous"
          disabled={index === 0}
          onClick={() => {
            go(index - 1)
          }}
        />

        <div
          role="region"
          aria-roledescription="slide"
          aria-label={`${slide.label} (${String(index + 1)} of ${String(SLIDES.length)})`}
          className="relative h-dvh w-full cursor-pointer overflow-hidden md:h-[min(92dvh,880px)] md:w-auto md:aspect-[9/16] md:rounded-[28px] md:shadow-2xl md:ring-1 md:ring-white/10"
          onClick={onTap}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {/* Keyed so each card remounts and replays its entrance. */}
          <div key={index} className="absolute inset-0">
            {slide.render({
              onReplay: () => {
                go(0)
              },
            })}
          </div>

          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 bg-gradient-to-b from-black/35 to-transparent px-4 pt-[calc(0.75rem+env(safe-area-inset-top))] pb-6">
            <div className="flex gap-1" aria-hidden="true">
              {SLIDES.map((s, i) => (
                <span
                  key={s.label}
                  className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/35"
                >
                  {i <= index && (
                    <span
                      className={`block h-full bg-white ${i === index ? "wr-grow" : ""}`}
                    />
                  )}
                </span>
              ))}
            </div>
            <div className="mt-2.5 flex items-center justify-between">
              <p className="text-[11px] font-black uppercase tracking-[0.22em] text-white">
                Sharkhorse Wrapped
              </p>
              {fullscreenOk && (
                <button
                  type="button"
                  onClick={toggleFullscreen}
                  aria-label={isFullscreen ? "Exit full screen" : "Full screen"}
                  className="pointer-events-auto -my-2 -mr-2 grid h-8 w-8 place-items-center rounded-full text-lg text-white/90"
                >
                  <span aria-hidden="true">{isFullscreen ? "⤡" : "⤢"}</span>
                </button>
              )}
            </div>
          </div>
        </div>

        <NavButton
          direction="next"
          disabled={index === SLIDES.length - 1}
          onClick={() => {
            go(index + 1)
          }}
        />
      </div>
    </TintContext>
  )
}

/** Desktop-only arrows; on a phone the card itself is the control. */
const NavButton = ({
  direction,
  disabled,
  onClick,
}: {
  direction: "previous" | "next"
  disabled: boolean
  onClick: () => void
}) => (
  <button
    type="button"
    aria-label={direction === "next" ? "Next slide" : "Previous slide"}
    disabled={disabled}
    onClick={onClick}
    className="max-md:sr-only grid h-12 w-12 place-items-center rounded-full bg-white/10 text-2xl text-white transition hover:bg-white/20 disabled:opacity-0"
  >
    {direction === "next" ? "→" : "←"}
  </button>
)
