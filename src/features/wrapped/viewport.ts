/**
 * The recap's handful of browser-level tweaks for phones, kept apart from the
 * component so they can be tested without rendering a story.
 */

/**
 * Sets a `<meta name>` (creating it if the page has none) and returns how to
 * put it back, so the recap's phone tweaks never leak into the rest of the app.
 */
export function setMeta(name: string, content: string): () => void {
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
/**
 * How far a touch browser has zoomed the page out, or 1.
 *
 * Chrome's "desktop site" mode lays the page out 980px wide on a ~400px phone
 * and shrinks it to fit, which leaves the story a small card in a sea of black.
 * Scaling the recap back up by the same factor makes it the phone's full width
 * again. Only on coarse pointers: a desktop browser is never zoomed this way.
 */
export function layoutZoom(): number {
  const win = window as Partial<Window>
  if (win.matchMedia?.("(pointer: coarse)").matches !== true) return 1
  const device = window.screen.width
  if (!(device > 0)) return 1
  const ratio = window.innerWidth / device
  return ratio > 1.25 ? ratio : 1
}

export function canGoFullscreen(): boolean {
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
