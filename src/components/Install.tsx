import { BLOOD_URL, ZIP_URL, headlessBlock, installBlocks, optionalTools, requirements } from '../content'
import { CodeBlock } from './CodeBlock'
import { Icon } from './Icons'
import { SectionHead } from './SectionHead'

export function Install() {
  return (
    <section id="installation" className="relative scroll-mt-20 border-t border-line py-24 sm:py-28 lg:py-32">
      <div className="container-page">
        <SectionHead
          index="05"
          label="Installation"
          title={
            <>
              Build HyperBlood <span className="text-muted">from source.</span>
            </>
          }
          text="There are no prebuilt binaries yet. The commands below are the ones the README uses: Debian/Ubuntu dependencies, the Blood toolchain, and a test drive on the headless backend if you have no GPU or seat."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-12">
          {/* requirements */}
          <div className="min-w-0">
            <h3 className="font-display text-xl font-bold tracking-tight text-ink">Requirements</h3>
            <ul className="card mt-4 divide-y divide-line overflow-hidden">
              {requirements.map((req) => (
                <li key={req.label} className="flex items-start gap-3 px-4 py-3.5 sm:px-5">
                  <Icon name="check" className="mt-1 size-4 shrink-0 text-ok" />
                  <span className="w-[76px] shrink-0 pt-0.5 font-mono text-[11px] tracking-wide text-dim uppercase">
                    {req.label}
                  </span>
                  <span className="min-w-0 text-[14.5px] leading-6 text-[#d4d4d8]">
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
                        </a>
                        {' '}on your PATH
                      </>
                    ) : req.code ? (
                      <code className="font-mono text-[13px] text-ink">{req.value}</code>
                    ) : (
                      req.value
                    )}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <h3 className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#8b8b94] uppercase">
                Optional · test clients &amp; live checks
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {optionalTools.map((tool) => (
                  <li
                    key={tool}
                    className="rounded-md border border-line bg-card px-2.5 py-1 font-mono text-xs text-[#c9c9d1]"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#3d2020] bg-[#160e0e] px-4 py-3.5 text-sm leading-6 text-[#d4c4c4]">
              <Icon name="alert" className="mt-1 size-4 shrink-0 text-accent" />
              <p>
                The protocol headers are generated once with <code className="font-mono text-[13px] text-ink">./proto/gen.sh</code>,
                which needs <code className="font-mono text-[13px] text-ink">wayland-scanner</code> and{' '}
                <code className="font-mono text-[13px] text-ink">wayland-protocols</code>. The Blood toolchain comes from{' '}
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

            <a href={ZIP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-secondary mt-6 h-11 text-sm">
              <Icon name="download" className="size-4" />
              Download source ZIP
            </a>
          </div>

          {/* terminal */}
          <div className="min-w-0 overflow-hidden rounded-2xl border border-line bg-[#0c0c0c] shadow-card">
            <div className="flex items-center gap-3 border-b border-line bg-[#131313] px-4 py-3">
              <span aria-hidden="true" className="flex gap-1.5">
                <i className="block size-2.5 rounded-full bg-[#dc2626]" />
                <i className="block size-2.5 rounded-full bg-[#3f3f46]" />
                <i className="block size-2.5 rounded-full bg-[#3f3f46]" />
              </span>
              <span className="ml-1 truncate font-mono text-xs text-muted">hyperblood — build from source</span>
              <span className="ml-auto hidden font-mono text-[11px] text-[#5f5f68] sm:inline">bash · Debian / Ubuntu</span>
            </div>
            <ol className="divide-y divide-line">
              {installBlocks.map((block) => (
                <li key={block.n}>
                  <CodeBlock code={block.code} title={`${block.n} · ${block.title}`} note={block.note} />
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* headless */}
        <div className="mt-6 grid gap-8 rounded-2xl border border-line bg-surface p-6 sm:p-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-12">
          <div className="min-w-0">
            <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-accent-soft uppercase">Headless</p>
            <h3 className="mt-3 font-display text-2xl leading-tight font-bold tracking-[-0.02em] text-ink">
              No GPU or seat? Run it headless.
            </h3>
            <p className="mt-4 text-[15px] leading-7 text-muted">
              Every screenshot on this page was made this way: the compositor runs on a headless output with the
              pixman renderer, and any xdg-shell client tiles automatically.
            </p>
            <p className="mt-3 text-sm leading-6 text-dim">
              Build the test clients with <code className="font-mono text-[13px] text-[#c9c9d1]">sh tools/build.sh</code> to
              drive pointer grabs (vpointer), layer surfaces (vlayer) and window popups (vwin).
            </p>
          </div>
          <div className="min-w-0 overflow-hidden rounded-xl border border-line bg-[#0c0c0c]">
            <CodeBlock code={headlessBlock} title="Headless test drive" note="WLR_BACKENDS=headless · pixman" />
          </div>
        </div>
      </div>
    </section>
  )
}
