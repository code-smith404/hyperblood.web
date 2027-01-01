import {
  NATIVE_DIR_URL,
  NATIVE_DOC_URL,
  nativeFacts,
  nativeMilestone,
  nativePhases,
  nativeStats,
  nativeTestBlock,
} from '../content'
import { CopyButton } from './CodeBlock'
import { Icon } from './Icons'
import { useReveal } from './Reveal'
import { SectionHead } from './SectionHead'

const stateLabel: Record<(typeof nativePhases)[number]['state'], string> = {
  done: 'Done',
  active: 'In progress',
  next: 'Next',
}

const stateStyle: Record<(typeof nativePhases)[number]['state'], string> = {
  done: 'border-[#1f3a28] bg-[#101c14] text-ok',
  active: 'border-[#3d2020] bg-[#1a1111] text-accent-bright',
  next: 'border-line bg-[#0d0d10] text-dim',
}

export function Native() {
  const leftRef = useReveal<HTMLDivElement>(40)
  const rightRef = useReveal<HTMLDivElement>(120)
  const done = nativePhases.filter((p) => p.state === 'done').length
  const percent = Math.round((done / nativePhases.length) * 100)

  return (
    <section id="native" className="section-shell">
      <div className="container-page">
        <SectionHead
          index="02"
          label="Native rewrite"
          title={
            <>
              Replacing wlroots, <span className="text-muted">one layer at a time.</span>
            </>
          }
          text="The goal is a HyperBlood whose Wayland server, rendering and window management are written in Blood, with wlroots and bridge.c gone (Lua 5.4 is already removed). The native core grows beside the working compositor in native/ — every phase is compiled, tested and recorded before the next one starts."
        />

        <div className="mt-12 grid gap-4 lg:mt-14 lg:grid-cols-[0.92fr_1.08fr]">
          <div ref={leftRef} className="card flex min-w-0 flex-col p-6 sm:p-8">
            <p className="eyebrow">Today</p>
            <h3 className="mt-4 font-display text-[clamp(1.5rem,2.4vw,1.9rem)] leading-tight font-bold tracking-[-0.025em] text-ink">
              wlroots still ships. The replacement is real.
            </h3>
            <p className="mt-4 text-[15px] leading-7 text-muted">
              The compositor installed today still runs on wlroots 0.15 with the thin C bridge. Beside it,{' '}
              <code className="font-mono text-[13px] text-[#d4d4d8]">native/</code> holds a Blood-only Wayland server that
              already speaks the protocol: its own transport, its own object table, and a poll loop serving several clients
              at once.
            </p>

            <ul className="mt-5 space-y-2.5 text-sm leading-6 text-[#d4d4d8]">
              {nativeFacts.map((fact) => (
                <li key={fact} className="flex items-start gap-2.5">
                  <Icon name="check" className="mt-1 size-3.5 shrink-0 text-ok" />
                  <span>{fact}</span>
                </li>
              ))}
            </ul>

            <dl className="mt-6 grid grid-cols-2 gap-2.5">
              {nativeStats.map((stat) => (
                <div key={stat.label} className="rounded-xl border border-line bg-[#0c0c0f] px-4 py-3.5">
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-display text-[22px] leading-none font-bold tracking-[-0.02em] text-ink">
                    {stat.value}
                  </dd>
                  <dd className="mt-1.5 font-mono text-[10.5px] leading-snug text-dim">{stat.label}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 rounded-xl border border-line bg-[#0b0b0e] p-3">
              <div className="flex items-start gap-2">
                <span aria-hidden="true" className="mt-0.5 font-mono text-[13px] text-accent">
                  $
                </span>
                <pre className="min-w-0 flex-1 overflow-x-auto font-mono text-[11px] leading-5 whitespace-pre-wrap text-[#d4d4d8] [scrollbar-width:none]">
                  {nativeTestBlock}
                </pre>
                <CopyButton text={nativeTestBlock} />
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[13px]">
              <a
                href={NATIVE_DOC_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-accent-soft transition-colors hover:text-ink"
              >
                Migration ledger
                <Icon name="external" className="size-3.5" />
              </a>
              <a
                href={NATIVE_DIR_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-muted transition-colors hover:text-ink"
              >
                Read native/ on GitHub
                <Icon name="external" className="size-3.5" />
              </a>
            </div>

            <div className="mt-auto pt-6">
              <div className="flex items-start gap-3 rounded-xl border border-[#3d2020] bg-[linear-gradient(160deg,#150f10,#0d0d10)] px-4 py-3.5">
                <Icon name="spark" className="mt-0.5 size-4 shrink-0 text-accent-bright" />
                <p className="text-[13px] leading-6 text-muted">
                  <span className="font-medium text-ink">How the switch happens.</span> The two run side by side until
                  the native server covers the backend, input and shell protocols; then wlroots and bridge.c leave
                  in one change, and the installer stops asking for wlroots headers.
                </p>
              </div>
            </div>
          </div>

          <div ref={rightRef} className="card min-w-0 p-6 sm:p-8">
            <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
              <div>
                <p className="eyebrow">Roadmap</p>
                <h3 className="mt-3 font-display text-[clamp(1.4rem,2.2vw,1.75rem)] leading-tight font-bold tracking-[-0.02em] text-ink">
                  Ten phases, {done} complete
                </h3>
              </div>
              <span className="font-mono text-[11px] tracking-wide text-dim">{percent}% of the ledger</span>
            </div>

            <div
              className="mt-4 h-1.5 overflow-hidden rounded-full bg-[#1c1c22]"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={nativePhases.length}
              aria-valuenow={done}
              aria-label="Native rewrite phases complete"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-accent-deep via-accent to-accent-bright"
                style={{ width: `${percent}%` }}
              />
            </div>

            <ol className="mt-5 grid gap-2">
              {nativePhases.map((phase) => (
                <li
                  key={phase.n}
                  className={`flex items-start gap-3 rounded-xl border px-4 py-3 transition-colors ${
                    phase.state === 'active'
                      ? 'border-[#3d2020] bg-[#150f10]'
                      : 'border-line bg-[#0c0c0f] hover:border-line-strong'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-md border font-mono text-[10.5px] ${
                      phase.state === 'done'
                        ? 'border-[#1f3a28] bg-[#101c14] text-ok'
                        : phase.state === 'active'
                          ? 'border-[#3a2020] bg-[#1a1111] text-accent-bright'
                          : 'border-line bg-[#101014] text-dim'
                    }`}
                  >
                    {phase.state === 'done' ? '✓' : phase.n}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                      <p className="font-display text-[14.5px] leading-snug font-bold text-ink">{phase.title}</p>
                      <span
                        className={`inline-flex shrink-0 rounded-full border px-2 py-0.5 font-mono text-[9.5px] tracking-[0.08em] uppercase ${stateStyle[phase.state]}`}
                      >
                        {stateLabel[phase.state]}
                      </span>
                    </div>
                    <p className="mt-1 text-[12.5px] leading-5 text-muted">{phase.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <ul className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-line pt-5 font-mono text-[10.5px] text-dim">
              {nativeMilestone.map((item, i) => (
                <li key={item.date} className="inline-flex items-center gap-3">
                  {i > 0 && <span aria-hidden="true" className="size-1 rounded-full bg-[#3f3f46]" />}
                  <span>
                    <span className="text-[#b4b4be]">{item.date}</span> · {item.note}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
