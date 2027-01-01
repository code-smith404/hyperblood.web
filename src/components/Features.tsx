import { features, flow } from '../content'
import { Icon } from './Icons'
import { MockDesktop } from './MockDesktop'
import { useReveal } from './Reveal'
import { SectionHead } from './SectionHead'

function FeatureCard({
  icon,
  file,
  title,
  text,
  delay,
}: {
  icon: (typeof features)[number]['icon']
  file: string
  title: string
  text: string
  delay: number
}) {
  const ref = useReveal<HTMLElement>(delay)
  return (
    <article ref={ref} className="card card-link group overflow-hidden bg-[linear-gradient(165deg,#121216_0%,#0f0f12_58%,#0e0e11_100%)] p-6">
      <span
        aria-hidden="true"
        className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-90"
      />
      <div className="flex items-start justify-between gap-3">
        <span className="grid size-11 place-items-center rounded-xl border border-[#3a2020] bg-[linear-gradient(160deg,#1e1212,#141014)] text-accent-soft transition-colors duration-200 group-hover:text-accent-bright">
          <Icon name={icon} className="size-[21px]" />
        </span>
        <span className="mt-1 font-mono text-[10.5px] tracking-wide text-dim">{file}</span>
      </div>
      <h3 className="mt-5 font-display text-[19px] leading-snug font-bold tracking-[-0.015em] text-ink">{title}</h3>
      <p className="mt-2.5 text-[14.5px] leading-[1.7] text-muted">{text}</p>
    </article>
  )
}

export function Features() {
  const flowRef = useReveal<HTMLDivElement>()
  const playRef = useReveal<HTMLDivElement>(80)

  return (
    <section id="features" className="section-shell">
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

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} {...feature} delay={(i % 3) * 70} />
          ))}
        </div>

        {/* interactive layout playground */}
        <div ref={playRef} className="card mt-4 overflow-hidden">
          <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-12 lg:p-10">
            <div className="min-w-0">
              <p className="eyebrow">Interactive</p>
              <h3 className="mt-4 font-display text-[clamp(1.5rem,2.4vw,1.9rem)] leading-tight font-bold tracking-[-0.025em] text-ink">
                Watch the tiling rules at work.
              </h3>
              <p className="mt-4 text-[15px] leading-7 text-muted">
                The first window takes the master slot; every window after it joins the stack. Switch the preview
                between master-stack, two windows and fullscreen to see how the same policy reshapes the output.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm leading-6 text-[#d4d4d8]">
                {[
                  'Master on the left at full height, stack beside it',
                  'Floating windows keep their own geometry',
                  'Fullscreen covers the whole output',
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <Icon name="check" className="mt-1 size-3.5 shrink-0 text-ok" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="min-w-0">
              <MockDesktop />
            </div>
          </div>
        </div>

        {/* How the two halves talk */}
        <div ref={flowRef} className="card mt-4 overflow-hidden">
          <div className="grid lg:grid-cols-[0.92fr_1.08fr]">
            <div className="p-6 sm:p-8 lg:p-10">
              <p className="eyebrow">Architecture</p>
              <h3 className="mt-4 font-display text-[clamp(1.5rem,2.4vw,1.9rem)] leading-tight font-bold tracking-[-0.025em] text-ink">
                wlroots on the outside, Blood in the middle.
              </h3>
              <p className="mt-4 max-w-[46ch] text-[15px] leading-7 text-muted">
                The bridge is thin plumbing: it reads wlroots state into a flat struct and calls the exported
                handlers. Which window is focused, where a popup lands, how much room a bar takes — Blood decides.
              </p>
              <p className="mt-4 flex items-start gap-2.5 text-sm leading-6 text-muted">
                <Icon name="check" className="mt-1 size-4 shrink-0 text-ok" />
                <span>
                  44 compositor <span className="font-mono text-[13px] text-ink">blood test</span> cases cover layout,
                  keys, workspaces, the window table, layer placement and popup constraints — and the growing{' '}
                  <a href="#native" className="text-accent-soft underline decoration-[#3f3f46] underline-offset-4 hover:text-ink">
                    native core
                  </a>{' '}
                  adds 24 more.
                </span>
              </p>
            </div>

            <div className="border-t border-line bg-surface/40 p-6 sm:p-8 lg:border-t-0 lg:border-l lg:p-10">
              <ol className="relative grid gap-3">
                {flow.map((step, i) => (
                  <li
                    key={step.n}
                    className="relative flex gap-4 rounded-xl border border-line bg-card px-5 py-4 transition-colors hover:border-line-strong"
                  >
                    <span className="grid size-7 shrink-0 place-items-center rounded-lg border border-[#3a2020] bg-[#1a1111] font-mono text-[11px] font-medium text-accent">
                      {step.n}
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-[15px] font-bold text-ink">{step.title}</p>
                      <p className="mt-1 text-sm leading-6 text-muted">{step.text}</p>
                    </div>
                    {i < flow.length - 1 && (
                      <span aria-hidden="true" className="absolute -bottom-3 left-[41px] z-10 h-3 w-px bg-[#4a4a52]" />
                    )}
                  </li>
                ))}
              </ol>
              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[10.5px] text-dim">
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
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
