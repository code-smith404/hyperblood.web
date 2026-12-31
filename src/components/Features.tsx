import { features, flow } from '../content'
import { Icon } from './Icons'
import { SectionHead } from './SectionHead'

export function Features() {
  return (
    <section id="features" className="relative scroll-mt-20 py-24 sm:py-28 lg:py-32">
      <div className="container-page">
        <SectionHead
          index="01"
          label="Features"
          title={
            <>
              Window management, <span className="text-muted">in Blood.</span>
            </>
          }
          text="HyperBlood keeps desktop policy separate from the low-level display code. Every capability below is in the project today and was exercised on a headless output."
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {features.map(({ icon, file, title, text }) => (
            <article
              key={title}
              className="card group relative overflow-hidden p-6 transition-colors duration-150 hover:border-[#3d3d3d] hover:bg-[#1b1b1b]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-80"
              />
              <div className="flex items-start justify-between gap-3">
                <span className="grid size-11 place-items-center rounded-xl border border-[#3d2020] bg-[#1e1212] text-accent-soft">
                  <Icon name={icon} className="size-[21px]" />
                </span>
                <span className="mt-1 font-mono text-[11px] tracking-wide text-[#5c5c66]">{file}</span>
              </div>
              <h3 className="mt-5 font-display text-xl leading-snug font-bold tracking-[-0.01em] text-ink">{title}</h3>
              <p className="mt-2.5 text-[15px] leading-7 text-muted">{text}</p>
            </article>
          ))}
        </div>

        {/* How the two halves talk */}
        <div className="mt-4 grid gap-8 rounded-2xl border border-line bg-surface p-6 sm:p-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:gap-12 lg:p-10">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-accent-soft uppercase">
              How the two halves talk
            </p>
            <h3 className="mt-3 font-display text-2xl leading-tight font-bold tracking-[-0.02em] text-ink sm:text-[1.75rem]">
              wlroots on the outside, Blood in the middle.
            </h3>
            <p className="mt-4 max-w-[46ch] text-[15px] leading-7 text-muted">
              The bridge is thin plumbing: it reads wlroots state into a flat struct and calls the exported handlers.
              Which window is focused, where a popup lands, how much room a bar takes — Blood decides.
            </p>
            <p className="mt-4 flex items-start gap-2.5 text-sm leading-6 text-muted">
              <Icon name="check" className="mt-1 size-4 shrink-0 text-ok" />
              <span>
                33 <span className="font-mono text-[13px] text-ink">blood test</span> cases cover layout, keys,
                workspaces, the window table, layer placement and popup constraints.
              </span>
            </p>
          </div>

          <ol className="relative grid gap-3">
            {flow.map((step, i) => (
              <li
                key={step.n}
                className="relative flex gap-4 rounded-xl border border-line bg-card px-5 py-4 transition-colors hover:border-line-strong"
              >
                <span className="font-mono text-sm font-medium text-accent">{step.n}</span>
                <div className="min-w-0">
                  <p className="font-display text-[15px] font-bold text-ink">{step.title}</p>
                  <p className="mt-1 text-sm leading-6 text-muted">{step.text}</p>
                </div>
                {i < flow.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-3 left-[27px] z-10 h-3 w-px bg-[#4a4a52]"
                  />
                )}
              </li>
            ))}
            <li className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 font-mono text-[11px] text-dim">
              <span className="text-[#8b8b94]">wlroots signal</span>
              <span aria-hidden="true" className="text-accent">
                →
              </span>
              <span className="text-[#8b8b94]">bridge.c listener</span>
              <span aria-hidden="true" className="text-accent">
                →
              </span>
              <span className="text-[#8b8b94]">Blood @export</span>
              <span aria-hidden="true" className="text-accent">
                →
              </span>
              <span className="text-[#8b8b94]">Hub.fn</span>
            </li>
          </ol>
        </div>
      </div>
    </section>
  )
}
