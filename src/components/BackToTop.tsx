import { useEffect, useState } from 'react'
import { Icon } from './Icons'

export function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 900)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className={`fixed right-4 bottom-4 z-40 inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-line bg-card/90 text-muted shadow-card backdrop-blur transition-all duration-300 hover:border-line-strong hover:text-ink sm:right-6 sm:bottom-6 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <Icon name="arrowUp" className="size-4" />
    </button>
  )
}
