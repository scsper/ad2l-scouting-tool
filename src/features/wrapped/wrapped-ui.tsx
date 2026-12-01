import { createContext, useContext, useEffect, useState } from "react"
import type { CSSProperties, PropsWithChildren } from "react"
import { WRAPPED } from "./sharkhorse-wrapped-data"

type HeroInfo = { name: string; slug: string }

const HEROES: Record<string, HeroInfo | undefined> = WRAPPED.heroes

export const hero = (id: number): HeroInfo =>
  HEROES[String(id)] ?? { name: `Hero ${String(id)}`, slug: "" }

export const record = (wins: number, losses: number) =>
  `${String(wins)}–${String(losses)}`

export const winRate = (wins: number, losses: number) =>
  `${((100 * wins) / (wins + losses)).toFixed(1)}%`

export const clock = (seconds: number) =>
  `${String(Math.floor(seconds / 60))}:${String(seconds % 60).padStart(2, "0")}`

/** Inline delay for the entrance classes in `wrapped.css`. */
export const delay = (seconds: number): CSSProperties => ({
  animationDelay: `${String(seconds)}s`,
})

const CDN =
  "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/"

/**
 * A hero's landscape portrait from Valve's CDN.
 *
 * The app ships only 32px minimap icons, which turn to mush at the sizes a
 * story card wants, so the portrait comes from the same CDN the Dota client's
 * web pages use. If it ever fails, the local icon is a worse picture of the
 * right hero rather than a broken image.
 */
export const HeroArt = ({
  id,
  className = "",
  style,
}: {
  id: number
  className?: string
  style?: CSSProperties
}) => {
  const [failed, setFailed] = useState(false)
  const { name, slug } = hero(id)

  return (
    <img
      src={failed || !slug ? `/heroes/${String(id)}.png` : `${CDN}${slug}.png`}
      alt={name}
      draggable={false}
      onError={() => {
        setFailed(true)
      }}
      className={`object-cover ${className}`}
      style={style}
    />
  )
}

// jsdom has no `matchMedia`, though the DOM types promise one everywhere.
const prefersReducedMotion = () => {
  const w = window as Partial<Window>
  return w.matchMedia
    ? w.matchMedia("(prefers-reduced-motion: reduce)").matches
    : false
}

/**
 * A number that counts up to its value when the slide appears.
 *
 * The animated digits are hidden from assistive tech and the settled value is
 * what gets read out, so a screen reader hears "3,174", not a stream of
 * intermediate frames.
 */
export const CountUp = ({
  value,
  ms = 1400,
  startAfter = 0,
}: {
  value: number
  ms?: number
  startAfter?: number
}) => {
  const [animate] = useState(
    () =>
      !prefersReducedMotion() && typeof requestAnimationFrame === "function",
  )
  const [shown, setShown] = useState(animate ? 0 : value)

  useEffect(() => {
    if (!animate) return
    let frame = 0
    const start = performance.now() + startAfter * 1000
    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / ms))
      setShown(Math.round(value * (1 - Math.pow(1 - t, 3))))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
    }
  }, [animate, value, ms, startAfter])

  return (
    <>
      <span aria-hidden="true">{shown.toLocaleString("en-US")}</span>
      <span className="sr-only">{value.toLocaleString("en-US")}</span>
    </>
  )
}

type Blob = {
  color: string
  size: number
  top?: string
  left?: string
  right?: string
  bottom?: string
  round?: boolean
}

/**
 * Lets each card report its colour up to the shell, which paints the browser's
 * own bars with it (`theme-color`) so the card reads as the whole screen.
 */
export const TintContext = createContext<(color: string) => void>(() => {
  // No shell (a card rendered on its own): nothing to tint.
})

const firstHex = (background: string) =>
  /#[0-9a-fA-F]{6}\b/.exec(background)?.[0] ?? "#000000"

/**
 * One full-bleed story card: a flat, loud background, a couple of slow-drifting
 * shapes behind the content, and room at the top for the progress bar.
 *
 * The padding adds the phone's safe-area insets, because on this page the card
 * runs edge to edge — under the notch and the home indicator — and the content
 * still has to clear them. On a wide touch screen (a foldable, a tablet) the
 * colour fills the screen but the content stays a phone-width column.
 */
export const SlideFrame = ({
  background,
  color,
  blobs = [],
  className = "",
  children,
}: PropsWithChildren<{
  background: string
  color: string
  blobs?: Blob[]
  className?: string
}>) => {
  const setTint = useContext(TintContext)
  const tint = firstHex(background)
  useEffect(() => {
    setTint(tint)
  }, [setTint, tint])

  return (
    <div
      className="absolute inset-0 overflow-hidden"
      style={{ background, color }}
    >
      {blobs.map((b, i) => (
        <div
          key={i}
          aria-hidden="true"
          className="wr-float absolute"
          style={{
            width: b.size,
            height: b.size,
            top: b.top,
            left: b.left,
            right: b.right,
            bottom: b.bottom,
            background: b.color,
            borderRadius: b.round === false ? "28%" : "9999px",
            animationDelay: `${String(-i * 2.3)}s`,
          }}
        />
      ))}
      <div
        className={`relative mx-auto h-full w-full max-w-[520px] overflow-y-auto px-7 pt-[calc(4rem+env(safe-area-inset-top))] pb-[calc(2.5rem+env(safe-area-inset-bottom))] flex flex-col ${className}`}
      >
        {children}
      </div>
    </div>
  )
}

/** The small all-caps line that opens most slides. */
export const Kicker = ({
  children,
  at = 0,
}: PropsWithChildren<{ at?: number }>) => (
  <p
    className="wr-rise text-xs font-bold uppercase tracking-[0.2em] opacity-80"
    style={delay(at)}
  >
    {children}
  </p>
)
