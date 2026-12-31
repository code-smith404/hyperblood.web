import { useEffect, useState } from 'react'
import { REPO, navLinks } from '../content'
import { Icon } from './Icons'
import { Logo, Wordmark } from './Logo'

export function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')

  // Close the mobile panel when the viewport grows past the md breakpoint.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const onChange = () => mq.matches && setOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // Close on Escape.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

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
    <header className="sticky top-0 z-50 border-b border-line/80 bg-canvas/80 backdrop-blur-xl">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <a href="#home" className="inline-flex items-center gap-2.5" aria-label="HyperBlood — home">
          <Logo />
          <Wordmark />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive = active === link.href
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'true' : undefined}
                className={`relative inline-flex h-10 items-center rounded-lg px-3.5 text-sm font-medium transition-colors ${
                  isActive ? 'text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-3.5 -bottom-[13px] h-px bg-accent transition-opacity ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={REPO}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary hidden h-10 px-3.5 text-sm sm:inline-flex"
          >
            <Icon name="github" className="size-4" />
            GitHub
            <Icon name="external" className="size-3 text-dim" />
          </a>

          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-lg border border-line bg-card text-ink transition-colors hover:border-line-strong md:hidden"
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
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line bg-canvas/95 backdrop-blur-xl md:hidden">
          <div className="container-page flex flex-col py-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-3 py-3 text-[15px] font-medium transition-colors ${
                  active === link.href ? 'bg-card text-ink' : 'text-muted hover:bg-card hover:text-ink'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href={REPO}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="btn btn-secondary mt-3 h-11 text-sm sm:hidden"
            >
              <Icon name="github" className="size-4" />
              GitHub
              <Icon name="external" className="size-3 text-dim" />
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
