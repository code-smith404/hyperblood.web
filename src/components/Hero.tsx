import { REPO, heroFacts } from '../content'
import { Icon } from './Icons'
import { MockDesktop } from './MockDesktop'

export function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden border-b border-line">
      {/* backdrop: fine grid, two soft red glows, a horizon line of light */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid mask-fade-radial absolute inset-0 opacity-60" />
        <div className="absolute -top-48 right-[-12%] h-[620px] w-[780px] rounded-full bg-[radial-gradient(closest-side,rgba(220,38,38,0.22),transparent)] blur-2xl" />
        <div className="absolute top-32 left-[-18%] h-[460px] w-[560px] rounded-full bg-[radial-gradient(closest-side,rgba(153,27,27,0.2),transparent)] blur-2xl" />
      </div>

      <div className="container-page grid items-center gap-12 pt-14 pb-16 sm:pt-18 lg:grid-cols-[1.02fr_1.06fr] lg:gap-14 lg:pt-22 lg:pb-24">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#3d1f1f] bg-[#190f0f] px-3 py-1.5 font-mono text-[11px] font-medium tracking-[0.14em] text-accent-soft uppercase">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-accent shadow-[0_0_10px_#dc2626]" />
            Wayland compositor · written in Blood
          </p>

          <h1 className="mt-6 font-display text-[clamp(2.55rem,5.4vw,4.35rem)] leading-[1.0] font-bold tracking-[-0.045em] text-ink">
            <span className="block">Take Control of</span>
            <span className="block">
              Your <span className="text-accent">Wayland</span>
            </span>
            <span className="block">Experience.</span>
          </h1>

          <p className="mt-6 max-w-[34rem] text-[17px] leading-[1.7] text-muted">
            HyperBlood is an open-source Wayland compositor project built for a modern Linux desktop experience.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#installation" className="btn btn-primary">
              Get Started
              <Icon name="arrowDown" className="size-4" />
            </a>
            <a href={REPO} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              <Icon name="github" className="size-[18px]" />
              Explore GitHub
            </a>
          </div>

          <ul className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs text-dim" aria-label="Project facts">
            {heroFacts.map((fact, i) => (
              <li key={fact} className="inline-flex items-center gap-3">
                {i > 0 && <span aria-hidden="true" className="size-1 rounded-full bg-[#3f3f46]" />}
                {fact}
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0">
          <MockDesktop />
          <p className="mt-2 text-center font-mono text-[11px] text-[#5c5c66]">
            Live layout preview — real captures from the compositor are in{' '}
            <a href="#showcase" className="text-[#8b8b94] underline decoration-[#3f3f46] underline-offset-4 hover:text-ink">
              Showcase
            </a>
          </p>
        </div>
      </div>

      {/* fact strip */}
      <div className="border-t border-line bg-surface/70">
        <div className="container-page grid grid-cols-2 lg:grid-cols-4">
          {(
            [
              ['code', 'Policy in Blood', 'layout · focus · workspaces'],
              ['layers', 'wlroots 0.15', 'thin C plumbing'],
              ['layout', '9 workspaces', 'SUPER + 1…9'],
              ['x11', 'XWayland', 'X11 windows tile and maximize'],
            ] as const
          ).map(([icon, title, text], i) => (
            <div
              key={title}
              className={`flex items-center gap-3 py-5 pr-3 lg:px-6 ${
                ['', 'border-l border-line pl-5 lg:pl-6', 'border-t border-line lg:border-t-0 lg:border-l lg:pl-6', 'border-t border-l border-line pl-5 lg:border-t-0 lg:pl-6'][i]
              }`}
            >
              <Icon name={icon} className="size-5 shrink-0 text-accent" />
              <div className="min-w-0">
                <p className="font-display text-[15px] leading-tight font-bold text-ink">{title}</p>
                <p className="mt-0.5 truncate font-mono text-[11px] text-dim">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
