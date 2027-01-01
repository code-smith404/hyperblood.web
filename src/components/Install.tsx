import {
  BLOOD_URL,
  ZIP_URL,
  headlessBlock,
  installBlocks,
  optionalTools,
  quickInstallBlock,
  quickInstallFlags,
  quickInstallNotes,
  quickInstallScriptUrl,
  requirements,
  windowBlock,
  windowNotes,
} from '../content'
import { CodeBlock, CopyButton } from './CodeBlock'
import { Icon } from './Icons'
import { useReveal } from './Reveal'
import { SectionHead } from './SectionHead'

export function Install() {
  const quickRef = useReveal<HTMLDivElement>()
  const manualRef = useReveal<HTMLDivElement>(80)
  const extraRef = useReveal<HTMLDivElement>(140)

  return (
    <section id="installation" className="section-shell">
      <div className="container-page">
        <SectionHead
          index="06"
          label="Installation"
          title={
            <>
              Build HyperBlood <span className="text-muted">from source.</span>
            </>
          }
          text="There are no prebuilt binaries yet. The quick installer builds HyperBlood from source in one command; the steps below are the README's own manual build if you would rather run each one yourself."
        />

        {/* quick install */}
        <div
          ref={quickRef}
          className="relative mt-12 overflow-hidden rounded-2xl border border-[#3d2020] bg-[linear-gradient(165deg,#180f10_0%,#0e0e11_55%,#0b0b0e_100%)] p-6 sm:p-8 lg:mt-14"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 right-0 h-72 w-96 rounded-full bg-[radial-gradient(closest-side,rgba(220,38,38,0.18),transparent)] blur-2xl"
          />
          <div className="relative grid gap-7 lg:grid-cols-[0.78fr_1.22fr] lg:items-center lg:gap-10">
            <div className="min-w-0">
              <p className="eyebrow">Quick install · online</p>
              <h3 className="mt-3 font-display text-[clamp(1.5rem,2.4vw,1.9rem)] leading-tight font-bold tracking-[-0.025em] text-ink">
                One command, <span className="text-muted">from curl to a desktop.</span>
              </h3>
              <p className="mt-4 text-[15px] leading-7 text-muted">
                Paste this line into a terminal. The script installs the dependencies and the Blood toolchain where
                needed, clones and builds the compositor, and installs it with its default look ready to run.
              </p>
              <a
                href={quickInstallScriptUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-accent-soft transition-colors hover:text-ink"
              >
                Read install.sh first
                <Icon name="external" className="size-3.5" />
              </a>
            </div>

            <div className="terminal min-w-0">
              <div className="terminal-bar">
                <span aria-hidden="true" className="terminal-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="truncate font-mono text-[11.5px] text-muted">install — hyperblood</span>
                <span className="ml-auto hidden font-mono text-[10.5px] text-dim sm:inline">POSIX sh</span>
              </div>
              <CodeBlock code={quickInstallBlock} title="Install HyperBlood" header={false} wrap />
              <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-2.5">
                <span className="font-mono text-[10.5px] text-dim">Debian · Ubuntu · Arch · Fedora</span>
                <CopyButton text={quickInstallBlock} />
              </div>
            </div>
          </div>

          <ul className="relative mt-6 flex flex-wrap gap-2 border-t border-[#2e1c1c] pt-5">
            {quickInstallFlags.map((f) => (
              <li
                key={f.flag}
                className="inline-flex flex-wrap items-baseline gap-x-2 rounded-lg border border-line bg-card/80 px-2.5 py-1.5 text-[11.5px] text-muted"
              >
                <code className="font-mono text-[11px] text-ink">{f.flag}</code>
                <span>{f.text}</span>
              </li>
            ))}
          </ul>

          <ul className="relative mt-4 grid gap-2.5 text-[13px] leading-6 text-[#d4c4c4] sm:grid-cols-2">
            {quickInstallNotes.map((note) => (
              <li key={note} className="flex items-start gap-2.5">
                <Icon name="check" className="mt-1 size-3.5 shrink-0 text-ok" />
                <span className="min-w-0">{note}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <h3 className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
            Or do it by hand{' '}
            <span className="font-sans text-[15px] font-normal text-muted">— the same steps, run yourself</span>
          </h3>
          <span className="font-mono text-[10.5px] tracking-wide text-dim">4 steps · bash · Debian / Ubuntu</span>
        </div>

        <div className="mt-6 grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-12">
          {/* requirements */}
          <div ref={manualRef} className="min-w-0">
            <h4 className="font-display text-lg font-bold tracking-tight text-ink">Requirements</h4>
            <ul className="card mt-4 divide-y divide-line overflow-hidden">
              {requirements.map((req) => (
                <li key={req.label} className="flex items-start gap-3 px-4 py-3.5 sm:px-5">
                  <Icon name="check" className="mt-1 size-4 shrink-0 text-ok" />
                  <span className="w-[74px] shrink-0 pt-0.5 font-mono text-[10px] tracking-wide text-dim uppercase">
                    {req.label}
                  </span>
                  <span className="min-w-0 text-[13.5px] leading-6 text-[#d4d4d8]">
                    {req.href ? (
                      <>
                        {req.value.replace(' on your PATH', '')} —{' '}
                        <a
                          href={req.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-accent-soft underline decoration-[#7f1d1d] underline-offset-4 hover:text-ink"
                        >
                          {req.href.replace('https://', '')}
                        </a>{' '}
                        on your PATH
                      </>
                    ) : req.code ? (
                      <code className="font-mono text-[12.5px] text-ink">{req.value}</code>
                    ) : (
                      req.value
                    )}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <h4 className="font-mono text-[10px] font-medium tracking-[0.18em] text-[#8b8b94] uppercase">
                Optional · test clients &amp; live checks
              </h4>
              <ul className="mt-3 flex flex-wrap gap-2">
                {optionalTools.map((tool) => (
                  <li
                    key={tool}
                    className="rounded-md border border-line bg-card px-2.5 py-1 font-mono text-[11px] text-[#c9c9d1]"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#3d2020] bg-[#160e0e] px-4 py-3.5 text-[13px] leading-6 text-[#d4c4c4]">
              <Icon name="alert" className="mt-1 size-4 shrink-0 text-accent" />
              <p>
                The protocol headers are generated once with{' '}
                <code className="font-mono text-[12.5px] text-ink">./proto/gen.sh</code>, which needs{' '}
                <code className="font-mono text-[12.5px] text-ink">wayland-scanner</code> and{' '}
                <code className="font-mono text-[12.5px] text-ink">wayland-protocols</code>. The Blood toolchain comes
                from{' '}
                <a
                  href={BLOOD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent-soft underline decoration-[#7f1d1d] underline-offset-4 hover:text-ink"
                >
                  bloodlang.dev
                </a>
                .
              </p>
            </div>

            <a href={ZIP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-secondary mt-6 h-10 text-[13px]">
              <Icon name="download" className="size-4" />
              Download source ZIP
            </a>
          </div>

          {/* manual steps */}
          <ol className="relative grid min-w-0 grid-cols-[minmax(0,1fr)] gap-3">
            {installBlocks.map((block) => (
              <li key={block.n} className="min-w-0">
                <div className="overflow-hidden rounded-xl border border-line bg-[#0a0a0c] shadow-card">
                  <div className="flex items-center gap-3 border-b border-line bg-[#0d0d10] px-4 py-2.5">
                    <span className="grid size-6 shrink-0 place-items-center rounded-md border border-[#3a2020] bg-[#1a1111] font-mono text-[10.5px] font-medium text-accent">
                      {block.n}
                    </span>
                    <span className="truncate font-display text-[12.5px] font-bold text-ink">{block.title}</span>
                    <span className="ml-auto hidden shrink-0 font-mono text-[10.5px] text-dim sm:inline">
                      {block.note}
                    </span>
                    <CopyButton text={block.code} />
                  </div>
                  <CodeBlock code={block.code} title={block.title} header={false} />
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* try it in a window + headless */}
        <div ref={extraRef} className="mt-6 grid gap-4 lg:grid-cols-2">
          <div className="card flex min-w-0 flex-col overflow-hidden">
            <div className="p-6 sm:p-7">
              <p className="eyebrow">Nested</p>
              <h3 className="mt-3 font-display text-xl leading-tight font-bold tracking-[-0.02em] text-ink">
                Try it in a window <span className="text-muted">— no logout.</span>
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted">
                wlroots 0.15 has an X11 backend, so HyperBlood can open as an ordinary window on the desktop you are
                already logged into. Run it from a terminal there.
              </p>
              <ul className="mt-4 grid gap-2 text-[13px] leading-6 text-[#d4c4c4]">
                {windowNotes.map((note) => (
                  <li key={note} className="flex items-start gap-2.5">
                    <Icon name="check" className="mt-1 size-3.5 shrink-0 text-ok" />
                    <span className="min-w-0">{note}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-auto border-t border-line bg-[#0a0a0c]">
              <CodeBlock code={windowBlock} title="Nested test window" note="WLR_BACKENDS=x11" />
            </div>
          </div>

          <div className="card flex min-w-0 flex-col overflow-hidden">
            <div className="p-6 sm:p-7">
              <p className="eyebrow">Headless</p>
              <h3 className="mt-3 font-display text-xl leading-tight font-bold tracking-[-0.02em] text-ink">
                No GPU or seat? Run it headless.
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted">
                Every screenshot on this page was made this way: the compositor runs on a headless output with the
                pixman renderer, and any xdg-shell client tiles automatically.
              </p>
              <p className="mt-3 text-[13px] leading-6 text-dim">
                Build the test clients with{' '}
                <code className="font-mono text-[12.5px] text-[#c9c9d1]">sh tools/build.sh</code> to drive pointer grabs
                and keypresses (vpointer), layer surfaces (vlayer) and window popups (vwin).
              </p>
            </div>
            <div className="mt-auto border-t border-line bg-[#0a0a0c]">
              <CodeBlock code={headlessBlock} title="Headless test drive" note="WLR_BACKENDS=headless · pixman" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
