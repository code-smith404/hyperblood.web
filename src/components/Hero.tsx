import { REPO, heroFacts, quickInstallBlock, quickInstallScriptUrl, shotUrl, shotWebp, shots } from '../content'
import { CopyButton } from './CodeBlock'
import { Icon } from './Icons'
import { Logo } from './Logo'
import { useReveal } from './Reveal'

const heroShot = shots[0]

export function Hero() {
  const copy = useReveal<HTMLDivElement>(120)
  const frame = useReveal<HTMLDivElement>(60)

  return (
    <section id="home" className="relative isolate -mt-[76px] overflow-hidden pt-[76px]">
      {/* backdrop: fine grid, two drifting red blooms, a hairline horizon */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid mask-fade-radial absolute inset-0 opacity-50" />
        <div className="animate-drift absolute -top-52 right-[-10%] h-[640px] w-[780px] rounded-full bg-[radial-gradient(closest-side,rgba(220,38,38,0.22),transparent)] blur-3xl" />
        <div className="absolute top-28 left-[-16%] h-[520px] w-[600px] rounded-full bg-[radial-gradient(closest-side,rgba(153,27,27,0.18),transparent)] blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#3a1c1c] to-transparent" />
      </div>

      <div className="container-page grid items-center gap-12 pt-10 pb-16 sm:pt-14 lg:min-h-[calc(100dvh-4.75rem)] lg:grid-cols-[1fr_1.06fr] lg:gap-14 lg:pt-16 lg:pb-20">
        <div className="min-w-0">
          <Logo size="hero" alt="HyperBlood" className="mb-7" />

          <p className="inline-flex items-center gap-2.5 rounded-full border border-[#3d2020] bg-[#170e0e]/80 px-3.5 py-1.5 font-mono text-[10.5px] font-medium tracking-[0.16em] text-accent-soft uppercase backdrop-blur">
            <span aria-hidden="true" className="animate-pulse-dot size-1.5 rounded-full bg-accent" />
            Open source · Wayland compositor
          </p>

          <h1 className="mt-6 font-display text-[clamp(2.6rem,5.1vw,4.3rem)] leading-[0.98] font-bold tracking-[-0.045em] text-ink">
            <span className="block">Take control of</span>
            <span className="block">
              your <span className="text-accent">Wayland</span>
            </span>
            <span className="block">experience.</span>
          </h1>

          <p className="mt-6 max-w-[35rem] text-[16.5px] leading-[1.75] text-muted sm:text-[17px]">
            HyperBlood is an open-source Wayland compositor project built for a modern Linux desktop experience —
            tiling, layer-shell surfaces, popups and XWayland, with window-management policy written in Blood. A
            native Blood rewrite of the compositor is underway, layer by layer.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#installation" className="btn btn-primary w-full sm:w-auto">
              Install HyperBlood
              <Icon name="arrowDown" className="size-4" />
            </a>
            <a href={REPO} target="_blank" rel="noopener noreferrer" className="btn btn-secondary w-full sm:w-auto">
              <Icon name="github" className="size-[18px]" />
              Explore GitHub
            </a>
          </div>

          <div ref={copy} className="mt-7 w-full max-w-[35rem]">
            <div className="flex items-center gap-2 rounded-xl border border-line bg-[#0b0b0e] py-1.5 pr-1.5 pl-3">
              <span aria-hidden="true" className="font-mono text-[13px] text-accent">
                $
              </span>
              <div className="relative min-w-0 flex-1">
                <code className="block overflow-x-auto font-mono text-[11px] whitespace-nowrap text-[#d4d4d8] [scrollbar-width:none] sm:text-xs">
                  {quickInstallBlock}
                </code>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#0b0b0e] to-transparent"
                />
              </div>
              <CopyButton text={quickInstallBlock} />
            </div>
            <p className="mt-2.5 font-mono text-[10.5px] tracking-wide text-dim">
              One command · builds from source ·{' '}
              <a
                href={quickInstallScriptUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted underline decoration-[#3f3f46] underline-offset-4 transition-colors hover:text-ink"
              >
                read install.sh
              </a>
            </p>
          </div>

          <ul
            className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[11px] text-dim"
            aria-label="Project facts"
          >
            {heroFacts.map((fact, i) => (
              <li key={fact} className="inline-flex items-center gap-3">
                {i > 0 && <span aria-hidden="true" className="size-1 rounded-full bg-[#3f3f46]" />}
                {fact}
              </li>
            ))}
          </ul>
        </div>

        <div ref={frame} className="relative min-w-0">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-8 -inset-y-10 rounded-[48px] bg-[radial-gradient(ellipse_at_60%_45%,rgba(220,38,38,0.26),transparent_70%)] blur-2xl"
          />

          <figure className="group relative">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 translate-x-3 translate-y-3 rounded-2xl bg-[linear-gradient(135deg,rgba(220,38,38,0.5),rgba(127,29,29,0.2)_48%,rgba(10,10,12,0)_76%)]"
            />
            <div className="relative overflow-hidden rounded-2xl border border-[#2f2f37] bg-[#0b0b0e] shadow-[0_1px_0_rgba(255,255,255,0.06)_inset,0_50px_100px_-40px_rgba(0,0,0,0.95),0_0_0_1px_rgba(0,0,0,0.7)]">
              <div className="flex items-center gap-3 border-b border-line bg-[#111115] px-4 py-2.5">
                <span aria-hidden="true" className="terminal-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="truncate font-mono text-[11.5px] text-muted">
                  hyprblood <span className="text-[#4a4a54]">·</span> master-stack{' '}
                  <span className="text-[#4a4a54]">·</span> workspace 1
                </span>
                <span className="ml-auto hidden shrink-0 font-mono text-[10.5px] text-dim sm:block">1280 × 720</span>
              </div>

              <div className="relative overflow-hidden">
                <picture className="block">
                  <source srcSet={shotWebp(heroShot.file)} type="image/webp" />
                  <img
                    src={shotUrl(heroShot.file)}
                    alt={heroShot.alt}
                    width={1280}
                    height={720}
                    fetchPriority="high"
                    decoding="async"
                    className="block w-full transition-transform duration-700 ease-out-expo group-hover:scale-[1.012]"
                  />
                </picture>
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-[#0d0d10] px-4 py-2.5">
                <span className="font-mono text-[10px] tracking-wide text-dim">
                  foot · waybar · swaybg — real capture
                </span>
                <a
                  href="#showcase"
                  className="inline-flex items-center gap-1.5 font-mono text-[10px] text-muted transition-colors hover:text-ink"
                >
                  All captures
                  <Icon name="arrowRight" className="size-3" />
                </a>
              </figcaption>
            </div>

          </figure>
        </div>
      </div>

      {/* fact strip */}
      <div className="border-t border-line bg-surface/60">
        <div className="container-page grid grid-cols-2 lg:grid-cols-4">
          {(
            [
              ['code', 'Policy in Blood', 'layout · focus · workspaces'],
              ['layers', 'Native rewrite', 'wl_shm · xdg_shell landed'],
              ['layout', '9 workspaces', 'SUPER + 1…9'],
              ['x11', 'XWayland', 'X11 windows tile and maximize'],
            ] as const
          ).map(([icon, title, text], i) => (
            <div
              key={title}
              className={`group flex items-center gap-3 py-5 transition-colors hover:bg-card/40 ${
                [
                  'pr-3 lg:px-6',
                  'border-l border-line pl-5 lg:pl-6',
                  'border-t border-line lg:border-t-0 lg:border-l lg:pl-6',
                  'border-t border-l border-line pl-5 lg:border-t-0 lg:pl-6',
                ][i]
              }`}
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-line bg-card text-accent transition-colors group-hover:border-[#3d2020] group-hover:text-accent-soft">
                <Icon name={icon} className="size-[18px]" />
              </span>
              <div className="min-w-0">
                <p className="font-display text-[14.5px] leading-tight font-bold text-ink">{title}</p>
                <p className="mt-0.5 font-mono text-[10px] leading-snug text-dim sm:text-[10.5px]">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
