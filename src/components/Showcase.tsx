import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { createPortal } from 'react-dom'
import { REPO, shotUrl, shotWebp, shots } from '../content'
import { Icon } from './Icons'
import { useReveal } from './Reveal'
import { SectionHead } from './SectionHead'

export function Showcase() {
  const [active, setActive] = useState(0)
  const [failed, setFailed] = useState<string[]>([])
  const [zoomed, setZoomed] = useState(false)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const closeRef = useRef<HTMLButtonElement>(null)
  const returnFocus = useRef<HTMLElement | null>(null)
  const shot = shots[active]
  const broken = failed.includes(shot.file)
  const galleryRef = useReveal<HTMLDivElement>(30)

  function select(i: number, focus = false) {
    const n = (i + shots.length) % shots.length
    setActive(n)
    if (focus) tabRefs.current[n]?.focus()
  }

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    const keys: Record<string, () => void> = {
      ArrowRight: () => select(i + 1, true),
      ArrowLeft: () => select(i - 1, true),
      Home: () => select(0, true),
      End: () => select(shots.length - 1, true),
    }
    const run = keys[e.key]
    if (run) {
      e.preventDefault()
      run()
    }
  }

  function openLightbox() {
    returnFocus.current = document.activeElement as HTMLElement | null
    setZoomed(true)
  }

  function closeLightbox() {
    setZoomed(false)
    const target = returnFocus.current
    // Wait for the effect cleanup to lift `inert` from the app root before restoring focus.
    window.setTimeout(() => target?.focus(), 0)
  }

  useEffect(() => {
    if (!zoomed) return
    closeRef.current?.focus()
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    // The dialog is portalled to <body>, so the app root can be made inert while it is open.
    const root = document.getElementById('root')
    root?.setAttribute('inert', '')
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowRight') select(active + 1)
      if (e.key === 'ArrowLeft') select(active - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
      root?.removeAttribute('inert')
    }
  }, [zoomed, active])

  return (
    <section id="showcase" className="section-shell overflow-hidden bg-surface">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(220,38,38,0.12),transparent)] blur-2xl"
      />
      <div className="container-page relative">
        <SectionHead
          index="03"
          label="Showcase"
          title={
            <>
              The desktop, <span className="text-muted">captured live.</span>
            </>
          }
          text="No mock-ups here: every image below was grabbed from the running compositor with grim on a headless output at 1280 × 720."
        />

        <div ref={galleryRef} className="mt-10 lg:mt-12">
          <figure
            id="shot-panel"
            role="tabpanel"
            aria-labelledby={`shot-tab-${shot.id}`}
            className="card overflow-hidden rounded-2xl"
          >
            <div className="relative aspect-video w-full overflow-hidden bg-[#0a0a0c]">
              {broken ? (
                <div className="absolute inset-0 grid place-items-center px-6 text-center">
                  <div>
                    <Icon name="popup" className="mx-auto size-8 text-[#3f3f46]" />
                    <p className="mt-3 text-sm text-muted">
                      This capture could not load.{' '}
                      <a
                        href={`${REPO}/tree/main/artifacts`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent-soft underline underline-offset-4 hover:text-ink"
                      >
                        View the originals on GitHub
                      </a>
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  <picture key={shot.file} className="absolute inset-0 block">
                    <source srcSet={shotWebp(shot.file)} type="image/webp" />
                    <img
                      src={shotUrl(shot.file)}
                      alt={shot.alt}
                      width={1280}
                      height={720}
                      decoding="async"
                      onError={() => setFailed((list) => [...list, shot.file])}
                      className="size-full object-contain"
                    />
                  </picture>
                  <button
                    type="button"
                    onClick={openLightbox}
                    aria-label={`Open ${shot.label} capture full size`}
                    className="group absolute inset-0 cursor-zoom-in focus-visible:outline-offset-[-6px]"
                  >
                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-3 py-1.5 font-mono text-[10.5px] text-[#e8e8ec] opacity-0 backdrop-blur transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                      <Icon name="maximize" className="size-3.5" />
                      Full size
                    </span>
                  </button>
                </>
              )}

            </div>

            <figcaption className="flex flex-col gap-4 border-t border-line bg-card px-5 py-4 sm:px-6 sm:py-5 lg:flex-row lg:items-start lg:justify-between lg:gap-8">
              <div className="min-w-0">
                <p className="font-display text-[15px] font-bold text-ink">{shot.title}</p>
                <p className="mt-1 max-w-[78ch] text-[13.5px] leading-6 text-muted" aria-live="polite">
                  {shot.caption}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-3 lg:flex-col lg:items-end lg:gap-2">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => select(active - 1)}
                    aria-label="Previous capture"
                    className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg border border-line bg-[#0d0d10] text-muted transition-colors hover:border-line-strong hover:text-ink"
                  >
                    <Icon name="chevronLeft" className="size-4" />
                  </button>
                  <span className="min-w-[52px] text-center font-mono text-[10.5px] tracking-wide text-muted">
                    {String(active + 1).padStart(2, '0')} / {String(shots.length).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    onClick={() => select(active + 1)}
                    aria-label="Next capture"
                    className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg border border-line bg-[#0d0d10] text-muted transition-colors hover:border-line-strong hover:text-ink"
                  >
                    <Icon name="chevronRight" className="size-4" />
                  </button>
                </div>
                <p className="font-mono text-[10.5px] tracking-wide text-dim">grim · 1280×720 · headless</p>
              </div>
            </figcaption>
          </figure>

          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4" role="tablist" aria-label="Compositor screenshots">
            {shots.map((s, i) => {
              const selected = i === active
              return (
                <button
                  key={s.id}
                  ref={(el) => {
                    tabRefs.current[i] = el
                  }}
                  type="button"
                  role="tab"
                  id={`shot-tab-${s.id}`}
                  aria-selected={selected}
                  aria-controls="shot-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(i)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  className={`group flex cursor-pointer flex-col gap-2 rounded-xl border p-1.5 text-left transition-colors duration-200 ${
                    selected
                      ? 'border-accent/60 bg-[#1d1213]'
                      : 'border-line bg-card hover:border-line-strong hover:bg-card-hi'
                  }`}
                >
                  <span className="relative block aspect-video w-full overflow-hidden rounded-lg bg-[#0a0a0c]">
                    <picture className="block size-full">
                      <source srcSet={shotWebp(s.file)} type="image/webp" />
                      <img
                        src={shotUrl(s.file)}
                        alt=""
                        width={1280}
                        height={720}
                        loading="lazy"
                        decoding="async"
                        className={`size-full object-cover transition-opacity duration-200 ${
                          selected ? 'opacity-100' : 'opacity-60 group-hover:opacity-90'
                        }`}
                      />
                    </picture>
                  </span>
                  <span className="flex items-center gap-1.5 px-1 pb-0.5">
                    {selected && <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />}
                    <span
                      className={`truncate text-[12.5px] font-medium ${selected ? 'text-ink' : 'text-muted group-hover:text-ink'}`}
                    >
                      {s.label}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {zoomed &&
        createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${shot.title} — enlarged capture`}
          className="fixed inset-0 z-[70] flex flex-col bg-black/94 p-3 backdrop-blur-sm sm:p-6"
          onClick={closeLightbox}
        >
          <div className="flex items-center justify-between gap-4 px-1 pb-3">
            <span className="font-mono text-[11px] tracking-wide text-muted">
              {shot.label} · 1280×720 · grim
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={closeLightbox}
              className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-line bg-card text-ink transition-colors hover:border-line-strong hover:bg-card-hi"
              aria-label="Close full-size capture"
            >
              <Icon name="close" className="size-4" />
            </button>
          </div>

          <div className="flex min-h-0 flex-1 items-center justify-center" onClick={(e) => e.stopPropagation()}>
            <picture className="block max-h-full max-w-full">
              <source srcSet={shotWebp(shot.file)} type="image/webp" />
              <img
                src={shotUrl(shot.file)}
                alt={shot.alt}
                width={1280}
                height={720}
                className="max-h-full max-w-full rounded-xl border border-line object-contain shadow-[0_40px_120px_-40px_rgba(0,0,0,1)]"
              />
            </picture>
          </div>

          <div className="flex items-center justify-between gap-3 px-1 pt-3" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => select(active - 1)}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-line bg-card px-3.5 text-xs font-medium text-muted transition-colors hover:border-line-strong hover:text-ink"
            >
              <Icon name="chevronLeft" className="size-3.5" />
              Prev
            </button>
            <p className="truncate text-center text-[13px] text-muted">{shot.title}</p>
            <button
              type="button"
              onClick={() => select(active + 1)}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-line bg-card px-3.5 text-xs font-medium text-muted transition-colors hover:border-line-strong hover:text-ink"
            >
              Next
              <Icon name="chevronRight" className="size-3.5" />
            </button>
          </div>
        </div>,
        document.body,
      )}
    </section>
  )
}
