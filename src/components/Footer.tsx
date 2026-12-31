import { AUTHOR_URL, ISSUES_URL, README_URL, REPO, docLinks } from '../content'
import { Icon } from './Icons'
import { Logo, Wordmark } from './Logo'

export function Footer() {
  const year = new Date().getFullYear()
  const projectLinks = [
    { label: 'GitHub repository', href: REPO, external: true },
    { label: 'README / manual', href: README_URL, external: true },
    { label: 'Issues', href: ISSUES_URL, external: true },
  ]

  return (
    <footer className="border-t border-line bg-[#070707]">
      <div className="container-page py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr] lg:gap-16">
          <div className="max-w-sm">
            <a href="#home" className="inline-flex items-center gap-2.5" aria-label="HyperBlood — back to top">
              <Logo size="lg" />
              <Wordmark />
            </a>
            <p className="mt-4 text-sm leading-6 text-muted">
              A Hyprland-style Wayland compositor written in{' '}
              <a
                href="https://bloodlang.dev"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#d4d4d8] underline decoration-[#3f3f46] underline-offset-4 hover:text-ink"
              >
                Blood
              </a>
              : a wlroots 0.15 compositor whose window-management policy lives in <code className="font-mono text-[13px] text-[#d4d4d8]">.blood</code>{' '}
              files.
            </p>
            <p className="mt-3 font-mono text-[11px] leading-5 text-dim">
              Independent project, inspired by Hyprland. Not affiliated with Hyprland or wlroots.
            </p>
          </div>

          <nav aria-label="Project">
            <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#8b8b94] uppercase">Project</p>
            <ul className="mt-4 space-y-2.5">
              {projectLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink"
                  >
                    {l.label}
                    <Icon name="external" className="size-3 text-[#52525b]" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Documentation">
            <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#8b8b94] uppercase">Documentation</p>
            <ul className="mt-4 space-y-2.5">
              {docLinks.slice(0, 4).map((d) => (
                <li key={d.href}>
                  <a
                    href={d.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted transition-colors hover:text-ink"
                  >
                    {d.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-7 text-[13px] text-dim sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year}{' '}
            <a href={AUTHOR_URL} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-ink">
              code-smith404
            </a>
            . HyperBlood is developed in the open on GitHub.
          </p>
          <p className="inline-flex items-start gap-2 sm:max-w-[46ch]">
            <Icon name="scale" className="mt-0.5 size-4 shrink-0 text-[#8b8b94]" />
            <span>
              License: no license file is included in the repository yet — the source is publicly available on GitHub.
            </span>
          </p>
        </div>
      </div>
    </footer>
  )
}
