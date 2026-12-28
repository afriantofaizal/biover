/**
 * Reveals elements as they scroll into view. Content is visible by default:
 * only elements that start below the fold are hidden, and only once this runs.
 */
let observer: IntersectionObserver | undefined
let queue: HTMLElement[] = []

function show(entries: IntersectionObserverEntry[]) {
  const seen = new Map<Element | null, number>()

  for (const { target, isIntersecting, boundingClientRect } of entries) {
    // Also show anything already scrolled past, e.g. after an anchor jump.
    if (!isIntersecting && boundingClientRect.top > 0) continue

    const el = target as HTMLElement
    const group = el.closest<HTMLElement>("[data-stagger]")
    const order = seen.get(group) ?? 0
    seen.set(group, order + 1)

    const delay =
      Number(el.dataset.delay ?? 0) +
      Number(group?.dataset.delay ?? 0) +
      Number(group?.dataset.stagger ?? 0) * order

    el.style.transitionDelay = `${delay}s`
    el.dataset.reveal = "shown"
    observer?.unobserve(el)
  }
}

function flush() {
  const pending = queue
  queue = []

  // Read every position before writing, to avoid repeated layout.
  const below = pending.filter(
    (el) =>
      el.isConnected && el.getBoundingClientRect().top >= window.innerHeight
  )
  observer ??= new IntersectionObserver(show, {
    rootMargin: "0px 0px -10% 0px",
  })
  for (const el of below) {
    el.dataset.reveal = "pending"
    observer.observe(el)
  }
}

export function reveal(el: HTMLElement) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
  if (queue.push(el) === 1) queueMicrotask(flush)

  return () => {
    queue = queue.filter((queued) => queued !== el)
    observer?.unobserve(el)
    delete el.dataset.reveal
  }
}
