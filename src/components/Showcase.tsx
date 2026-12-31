import { useRef, useState, type KeyboardEvent } from 'react'
import { REPO, shotUrl, shots } from '../content'
import { Icon } from './Icons'
import { SectionHead } from './SectionHead'

export function Showcase() {
  const [active, setActive] = useState(0)
  const [failed, setFailed] = useState<string[]>([])
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const shot = shots[active]
  const broken = failed.includes(shot.file)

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

  return (
    <section id="showcase" className="relative scroll-mt-20 overflow-hidden border-y border-line bg-surface py-24 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(220,38,38,0.12),transparent)] blur-2xl"
      />
      <div className="container-page relative">
        <SectionHead
          index="02"
          label="Showcase"
          title={
            <>
              The desktop, <span className="text-muted">captured live.</span>
            </>
          }
          text="No mock-ups here: every image below was grabbed from the running compositor with grim on a headless output at 1280 × 720."
        />

        <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Compositor screenshots">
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
                className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors duration-150 ${
                  selected
                    ? 'border-accent/70 bg-[#261314] text-ink'
                    : 'border-line bg-card text-muted hover:border-line-strong hover:text-ink'
                }`}
              >
                {selected && <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />}
                {s.label}
              </button>
            )
          })}
        </div>

        <figure
          id="shot-panel"
          role="tabpanel"
          aria-labelledby={`shot-tab-${shot.id}`}
          tabIndex={0}
          className="card mt-5 overflow-hidden rounded-2xl shadow-card focus-visible:outline-offset-4"
        >
          <div className="relative aspect-video w-full overflow-hidden bg-[#0c0c0c]">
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
              <img
                key={shot.file}
                src={shotUrl(shot.file)}
                alt={shot.alt}
                width={1280}
                height={720}
                decoding="async"
                onError={() => setFailed((list) => [...list, shot.file])}
                className="absolute inset-0 size-full object-contain"
              />
            )}
          </div>
          <figcaption className="flex flex-col gap-3 border-t border-line bg-card px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6 sm:py-5">
            <div className="min-w-0">
              <p className="font-display text-[15px] font-bold text-ink">{shot.title}</p>
              <p className="mt-1 max-w-[70ch] text-sm leading-6 text-muted" aria-live="polite">
                {shot.caption}
              </p>
            </div>
            <p className="shrink-0 font-mono text-[11px] tracking-wide text-[#6b6b74]">grim · 1280×720 · headless</p>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
