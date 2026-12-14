// Spread large wheel deltas over a few frames. The document is still the
// scroll container, so links, focus and the scrollbar use native positions.
export function easeWheel() {
  let frame = 0
  let last = 0
  let position = 0
  let destination = 0

  function stop() {
    cancelAnimationFrame(frame)
    frame = 0
  }

  function step(now: number) {
    // Yield immediately if another input or the browser moved the page.
    if (Math.abs(window.scrollY - position) > 1 || document.querySelector('dialog[open]')) return stop()
    const remaining = destination - position
    // Time-based decay keeps the response consistent at 60 and 120 Hz.
    position += remaining * (1 - Math.exp(-Math.max(0, now - last) / 42))
    last = now
    if (Math.abs(destination - position) < .5) position = destination
    window.scrollTo({ top: position, behavior: 'instant' })
    frame = position === destination ? 0 : requestAnimationFrame(step)
  }

  function wheel(event: WheelEvent) {
    const { deltaX, deltaY, deltaMode } = event
    // A trackpad can end a gesture with a zero-delta event.
    if (!deltaX && !deltaY) return
    if (!event.cancelable || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey ||
        event.altKey || deltaMode !== WheelEvent.DOM_DELTA_PIXEL || Math.abs(deltaX) >= Math.abs(deltaY) ||
        (event.target instanceof Element && event.target.closest('dialog, select, textarea, input, [contenteditable]'))) {
      return stop()
    }

    const y = window.scrollY
    // Reverse without having to fight the previous gesture's momentum.
    if (frame && (Math.abs(y - position) > 1 || (destination - position) * deltaY < 0)) stop()
    if (!frame) {
      if (Math.abs(deltaY) < 20) return
      position = destination = y
      last = performance.now()
    }
    const limit = document.documentElement.scrollHeight - window.innerHeight
    destination = Math.max(0, Math.min(limit, destination + deltaY))
    if (Math.abs(destination - y) < .5) return stop()
    event.preventDefault()
    if (!frame) frame = requestAnimationFrame(step)
  }

  const controller = new AbortController()
  const { signal } = controller
  window.addEventListener('wheel', wheel, { passive: false, signal })
  window.addEventListener('pointerdown', stop, { capture: true, signal })
  window.addEventListener('keydown', stop, { capture: true, signal })
  window.addEventListener('resize', stop, { signal })
  return () => {
    stop()
    controller.abort()
  }
}
