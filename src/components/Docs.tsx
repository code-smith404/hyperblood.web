import { docLinks, keymap, keymapDocUrl, limits } from '../content'
import { Icon } from './Icons'
import { SectionHead } from './SectionHead'

export function Docs() {
  return (
    <section id="documentation" className="relative scroll-mt-20 border-t border-line py-24 sm:py-28 lg:py-32">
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

        {/* entry point cards */}
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {docLinks.map((doc) => (
            <li key={doc.href} className="min-w-0">
              <a
                href={doc.href}
                target="_blank"
                rel="noopener noreferrer"
                className="card group flex h-full flex-col p-5 transition-colors duration-150 hover:border-[#3d3d3d] hover:bg-[#1b1b1b] sm:p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="grid size-10 place-items-center rounded-lg border border-line bg-[#111] text-muted transition-colors group-hover:border-[#3d2020] group-hover:text-accent-soft">
                    <Icon name={doc.icon} className="size-[19px]" />
                  </span>
                  <span className="truncate font-mono text-[11px] tracking-wide text-[#6b6b74]">{doc.tag}</span>
                </div>
                <h3 className="mt-4 font-display text-lg leading-snug font-bold tracking-[-0.01em] text-ink">
                  {doc.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-muted">{doc.text}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent-soft">
                  Open section
                  <Icon
                    name="external"
                    className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </a>
            </li>
          ))}
        </ul>

        {/* keymap + limits */}
        <div className="mt-4 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="card min-w-0 p-6 sm:p-8">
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
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-soft transition-colors hover:text-ink"
              >
                Full table in the README
                <Icon name="external" className="size-3.5" />
              </a>
            </div>

            <p className="mt-3 max-w-[62ch] text-sm leading-6 text-muted">
              SUPER is matched by X11 keysym, like Hyprland&apos;s bind = SUPER, so it works whether or not the key is
              labelled Super. The map is a fixed table in{' '}
              <code className="font-mono text-[13px] text-[#d4d4d8]">compositor.blood</code>.
            </p>

            <ul className="mt-6 divide-y divide-line border-t border-line">
              {keymap.map((item) => (
                <li
                  key={item.action}
                  className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                >
                  <span className="flex flex-wrap items-center gap-1.5">
                    {item.keys.map((key, i) => (
                      <span key={key} className="inline-flex items-center gap-1.5">
                        {i > 0 && (
                          <span aria-hidden="true" className="px-0.5 font-mono text-xs text-[#52525b]">
                            +
                          </span>
                        )}
                        <kbd className="kbd">{key}</kbd>
                      </span>
                    ))}
                  </span>
                  <span className="text-sm leading-6 text-muted sm:max-w-[30ch] sm:text-right">{item.action}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 rounded-2xl border border-[#3d2020] bg-[linear-gradient(170deg,#170f0f_0%,#111111_60%)] p-6 sm:p-8">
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
            <ul className="mt-5 space-y-3">
              {limits.map((limit) => (
                <li key={limit} className="flex items-start gap-2.5 text-sm leading-6 text-[#d4d4d8]">
                  <span aria-hidden="true" className="mt-[9px] size-1.5 shrink-0 rounded-full bg-accent/80" />
                  {limit}
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-[#2e1c1c] pt-5 text-sm leading-6 text-dim">
              Looking for something on this list? Open an issue on GitHub or describe what you need in a pull request.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
