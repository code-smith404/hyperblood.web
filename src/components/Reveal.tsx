import { useLayoutEffect, useRef } from 'react'

/**
 * Adds the `.reveal` class to the element and flips it to `.is-visible` the
 * first time it enters the viewport. Class toggling instead of state keeps the
 * animation off React's render path, and nothing is hidden when the user asks
 * for reduced motion.
 */
export function useReveal<T extends HTMLElement>(delay = 0) {
  const ref = useRef<T>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.setProperty('--reveal-delay', `${delay}ms`)
    el.classList.add('reveal')

    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.classList.add('is-visible')
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        el.classList.add('is-visible')
        io.disconnect()
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.06 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [delay])

  return ref
}
