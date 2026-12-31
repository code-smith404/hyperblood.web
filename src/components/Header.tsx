import { useEffect, useState } from 'react'
import { REPO, navLinks } from '../content'
import { Icon } from './Icons'
import { Logo, Wordmark } from './Logo'

export function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1280px)')
    const onChange = () => mq.matches && setOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [open])

  // Scroll progress plus the glass state for the sticky bar.
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0)
      setScrolled(window.scrollY > 12)
    }
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  // Scroll-spy: highlight the nav link for the section crossing the middle of the viewport.
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1))
    const sections = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el))
    if (!('IntersectionObserver' in window) || sections.length === 0) return

    const visible = new Map<string, boolean>()
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) visible.set(entry.target.id, entry.isIntersecting)
        const current = ids.find((id) => visible.get(id))
        if (current) setActive(`#${current}`)
        else if (window.scrollY < window.innerHeight * 0.4) setActive('#home')
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  return (
    <header className="sticky top-0 z-50">
      <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px]">
        <div
          className="h-full origin-left bg-gradient-to-r from-accent-deep via-accent to-accent-bright"
          style={{ transform: `scaleX(${progress})`, transition: 'transform 120ms linear' }}
        />
      </div>

      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 -z-10 h-[112px] bg-[linear-gradient(to_bottom,#070708_0%,#070708_58%,rgba(7,7,8,0))] transition-opacity duration-300 ${
          scrolled ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <div className="mx-auto flex h-[76px] w-full max-w-[1240px] items-center gap-2 px-3 sm:px-5">
        <a
          href="#home"
          className={`site-pill h-12 shrink-0 gap-2.5 px-3.5 transition-colors duration-300 ${
            scrolled ? 'bg-canvas/90' : ''
          }`}
          aria-label="HyperBlood — home"
        >
          <Logo />
          <Wordmark />
        </a>

        <nav
          aria-label="Main"
          className={`site-pill mx-auto hidden h-12 px-1.5 transition-colors duration-300 xl:flex ${
            scrolled ? 'bg-canvas/90' : ''
          }`}
        >
          <ul className="flex items-center gap-0.5">
            {navLinks.map((link) => {
              const isActive = active === link.href
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isActive ? 'location' : undefined}
                    className={`inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-[13px] font-medium transition-colors duration-200 ${
                      isActive ? 'bg-card-hi text-ink' : 'text-muted hover:bg-card/70 hover:text-ink'
                    }`}
                  >
                    {isActive && <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />}
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2 xl:ml-0">
          <a
            href={REPO}
            target="_blank"
            rel="noopener noreferrer"
            className={`site-pill hidden h-12 gap-2 px-4 text-[13.5px] font-medium text-ink transition-colors duration-200 hover:border-line-strong hover:text-white sm:inline-flex ${
              scrolled ? 'bg-canvas/90' : ''
            }`}
          >
            <Icon name="github" className="size-4" />
            GitHub
            <Icon name="external" className="size-3 text-dim" />
          </a>

          <button
            type="button"
            className={`site-pill size-12 cursor-pointer justify-center text-ink transition-colors duration-200 hover:border-line-strong hover:text-white xl:hidden ${
              scrolled ? 'bg-canvas/90' : ''
            }`}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? 'close' : 'menu'} className="size-5" />
          </button>
        </div>
      </div>

      {open && (
        <div className="animate-fade-in mx-3 mb-3 rounded-3xl border border-line bg-canvas/95 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:mx-5 xl:hidden">
          <nav id="mobile-nav" aria-label="Mobile" className="max-h-[calc(100dvh-7rem)] overflow-y-auto p-3">
            <ul className="grid gap-1">
              {navLinks.map((link) => {
                const isActive = active === link.href
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      aria-current={isActive ? 'location' : undefined}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3 text-[15px] font-medium transition-colors ${
                        isActive ? 'bg-card text-ink' : 'text-muted hover:bg-card hover:text-ink'
                      }`}
                    >
                      {link.label}
                      {isActive ? (
                        <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                      ) : (
                        <Icon name="chevronRight" className="size-4 text-[#4a4a54]" />
                      )}
                    </a>
                  </li>
                )
              })}
            </ul>
            <div className="mt-3 grid gap-2 border-t border-line pt-3">
              <a href="#installation" onClick={() => setOpen(false)} className="btn btn-primary h-11 text-sm">
                Install HyperBlood
                <Icon name="arrowDown" className="size-4" />
              </a>
              <a
                href={REPO}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="btn btn-secondary h-11 text-sm"
              >
                <Icon name="github" className="size-4" />
                View on GitHub
                <Icon name="external" className="size-3 text-dim" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
