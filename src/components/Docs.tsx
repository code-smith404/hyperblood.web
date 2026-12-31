import { docLinks, keymap, keymapDocUrl, limits } from '../content'
import { Icon } from './Icons'
import { useReveal } from './Reveal'
import { SectionHead } from './SectionHead'

function DocCard({ doc, delay }: { doc: (typeof docLinks)[number]; delay: number }) {
  const ref = useReveal<HTMLLIElement>(delay)
  return (
    <li ref={ref} className="min-w-0">
      <a
        href={doc.href}
        target="_blank"
        rel="noopener noreferrer"
        className="card card-link group flex h-full flex-col p-5 sm:p-6"
      >
        <div className="flex items-center justify-between gap-3">
          <span className="grid size-10 place-items-center rounded-lg border border-line bg-[#0d0d10] text-muted transition-colors duration-200 group-hover:border-[#3d2020] group-hover:text-accent-soft">
            <Icon name={doc.icon} className="size-[19px]" />
          </span>
          <span className="truncate font-mono text-[10.5px] tracking-wide text-[#6b6b74]">{doc.tag}</span>
        </div>
        <h3 className="mt-4 font-display text-[17px] leading-snug font-bold tracking-[-0.01em] text-ink">
          {doc.title}
        </h3>
        <p className="mt-2 flex-1 text-[13.5px] leading-6 text-muted">{doc.text}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-accent-soft">
          Open section
          <Icon
            name="external"
            className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </span>
      </a>
    </li>
  )
}

export function Docs() {
  const keysRef = useReveal<HTMLDivElement>()
  const limitsRef = useReveal<HTMLDivElement>(80)

  return (
    <section id="documentation" className="section-shell">
      <div className="container-page">
        <SectionHead
          index="03"
          label="Documentation"
          title={
            <>
              The manual is the README. <span className="text-muted">No wiki, no drift.</span>
            </>
          }
          text="HyperBlood is documented where it is built. Each card below opens the matching section of the repository README — the same text the project is verified against."
        />

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {docLinks.map((doc, i) => (
            <DocCard key={doc.href} doc={doc} delay={(i % 3) * 70} />
          ))}
        </ul>

        <div ref={keysRef} className="card mt-4 min-w-0 p-6 sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
            <div>
              <p className="eyebrow">Keys</p>
              <h3 className="mt-3 font-display text-2xl leading-tight font-bold tracking-[-0.02em] text-ink">
                Default keymap
              </h3>
            </div>
            <a
              href={keymapDocUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-accent-soft transition-colors hover:text-ink"
            >
              Full table in the README
              <Icon name="external" className="size-3.5" />
            </a>
          </div>

          <p className="mt-3 max-w-[72ch] text-sm leading-6 text-muted">
            SUPER is matched by X11 keysym, like Hyprland&apos;s bind = SUPER, so it works whether or not the key is
            labelled Super. The map is a fixed table in{' '}
            <code className="font-mono text-[12.5px] text-[#d4d4d8]">compositor.blood</code>.
          </p>

          <ul className="mt-6 grid border-t border-line sm:grid-cols-2 sm:gap-x-10">
            {keymap.map((item) => (
              <li
                key={item.action}
                className="flex flex-col gap-2 border-b border-line py-3 transition-colors hover:bg-white/[0.015] lg:flex-row lg:items-center lg:justify-between lg:gap-6"
              >
                <span className="flex flex-wrap items-center gap-1.5">
                  {item.keys.map((key, i) => (
                    <span key={key} className="inline-flex items-center gap-1.5">
                      {i > 0 && (
                        <span aria-hidden="true" className="px-0.5 font-mono text-[11px] text-[#52525b]">
                          +
                        </span>
                      )}
                      <kbd className="kbd">{key}</kbd>
                    </span>
                  ))}
                </span>
                <span className="text-[13px] leading-6 text-muted lg:max-w-[30ch] lg:text-right">{item.action}</span>
              </li>
            ))}
          </ul>
        </div>

        <div
          ref={limitsRef}
          className="mt-4 min-w-0 rounded-2xl border border-[#3d2020] bg-[linear-gradient(170deg,#170f0f_0%,#0f0f12_60%)] p-6 sm:p-8"
        >
          <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-10">
            <div>
              <p className="eyebrow">
                <span className="text-accent" aria-hidden="true">
                  !
                </span>
                Scope
              </p>
              <h3 className="mt-3 font-display text-2xl leading-tight font-bold tracking-[-0.02em] text-ink">
                Honest limits
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted">
                HyperBlood does not claim to be a finished Hyprland replacement. These are the limits the README lists
                today:
              </p>
              <p className="mt-5 border-t border-[#2e1c1c] pt-5 text-[13px] leading-6 text-dim">
                Looking for something on this list? Open an issue on GitHub or describe what you need in a pull
                request.
              </p>
            </div>
            <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {limits.map((limit) => (
                <li key={limit} className="flex items-start gap-2.5 text-[13px] leading-6 text-[#d4d4d8]">
                  <span aria-hidden="true" className="mt-[9px] size-1.5 shrink-0 rounded-full bg-accent/80" />
                  {limit}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
