import { useCallback, useEffect, useRef } from "react"
import type { MouseEvent, TouchEvent } from "react"
import { useSearchParams } from "react-router"
import { SLIDES } from "./slides"
import { WRAPPED } from "./sharkhorse-wrapped-data"
import "./wrapped.css"

const CDN =
  "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/"

const SWIPE_PX = 50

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
    go(dx < 0 ? index + 1 : index - 1)
  }

  const slide = SLIDES[index]

  return (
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

        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 bg-gradient-to-b from-black/35 to-transparent px-4 pt-3 pb-6">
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
          <p className="mt-2.5 text-[11px] font-black uppercase tracking-[0.22em] text-white">
            Sharkhorse Wrapped
          </p>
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
