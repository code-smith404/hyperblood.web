import { AUTHOR_URL, BLOOD_URL, COMMENTS_URL, ISSUES_URL, README_URL, REPO, ZIP_URL, docLinks, keymapDocUrl } from '../content'
import { Icon } from './Icons'
import { Logo, Wordmark } from './Logo'

export function Footer() {
  const year = new Date().getFullYear()

  const columns = [
    {
      title: 'Project',
      links: [
        { label: 'GitHub repository', href: REPO, external: true },
        { label: 'README / manual', href: README_URL, external: true },
        { label: 'Issues', href: ISSUES_URL, external: true },
        { label: 'Download source ZIP', href: ZIP_URL, external: true },
      ],
    },
    {
      title: 'Documentation',
      links: [
        ...docLinks.slice(0, 4).map((d) => ({ label: d.title, href: d.href, external: true })),
        { label: 'Default keymap', href: keymapDocUrl, external: true },
      ],
    },
    {
      title: 'Community',
      links: [
        { label: 'Website comments', href: '#comments', external: false },
        { label: 'GitHub Discussions', href: COMMENTS_URL, external: true },
        { label: 'Blood language', href: BLOOD_URL, external: true },
        { label: 'Report a bug', href: ISSUES_URL, external: true },
      ],
    },
  ]

  return (
    <footer className="relative border-t border-line bg-[#060607]">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
      <div className="container-page py-14 sm:py-16">
        <div aria-hidden="true" className="pointer-events-none mb-10 -translate-x-[0.03em] select-none overflow-hidden sm:mb-12">
          <span className="block bg-gradient-to-b from-white/[0.1] via-white/[0.04] to-transparent bg-clip-text font-display text-[clamp(3rem,12.5vw,10rem)] leading-[0.8] font-bold tracking-[-0.055em] text-transparent">
            HyperBlood
          </span>
        </div>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:gap-12">
          <div className="max-w-sm">
            <a href="#home" className="inline-flex items-center gap-2.5" aria-label="HyperBlood — back to top">
              <Logo size="lg" />
              <Wordmark />
            </a>
            <p className="mt-4 text-[13.5px] leading-6 text-muted">
              A Hyprland-style Wayland compositor written in{' '}
              <a
                href={BLOOD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#d4d4d8] underline decoration-[#3f3f46] underline-offset-4 transition-colors hover:text-ink"
              >
                Blood
              </a>
              : a wlroots 0.15 compositor whose window-management policy lives in{' '}
              <code className="font-mono text-[12px] text-[#d4d4d8]">.blood</code> files.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-line bg-card px-2.5 py-1 font-mono text-[10.5px] text-muted">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-ok shadow-[0_0_8px_rgba(74,222,128,0.7)]" />
              Public on GitHub
            </p>
            <p className="mt-4 font-mono text-[10.5px] leading-5 text-dim">
              Independent project, inspired by Hyprland. Not affiliated with Hyprland or wlroots.
            </p>
          </div>

          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p className="font-mono text-[10px] font-medium tracking-[0.18em] text-[#8b8b94] uppercase">
                {column.title}
              </p>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={`${column.title}-${link.label}`}>
                    <a
                      href={link.href}
                      {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="group inline-flex items-center gap-1.5 text-[13px] text-muted transition-colors hover:text-ink"
                    >
                      {link.label}
                      {link.external && (
                        <Icon
                          name="external"
                          className="size-3 text-[#52525b] transition-colors group-hover:text-accent-soft"
                        />
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-7 text-[12.5px] text-dim lg:flex-row lg:items-center lg:justify-between">
          <p>
            © {year}{' '}
            <a href={AUTHOR_URL} target="_blank" rel="noopener noreferrer" className="text-muted transition-colors hover:text-ink">
              code-smith404
            </a>
            . HyperBlood is developed in the open on GitHub.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="inline-flex items-start gap-2 lg:max-w-[52ch]">
              <Icon name="scale" className="mt-0.5 size-4 shrink-0 text-[#8b8b94]" />
              <span>
                License: no license file is included in the repository yet — the source is publicly available on GitHub.
              </span>
            </span>
            <a
              href="#home"
              className="inline-flex items-center gap-1.5 font-medium text-muted transition-colors hover:text-ink"
            >
              Back to top
              <Icon name="arrowUp" className="size-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
