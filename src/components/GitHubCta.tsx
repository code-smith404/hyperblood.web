import { ISSUES_URL, README_URL, REPO, ZIP_URL, repoFiles } from '../content'
import { Icon } from './Icons'

export function GitHubCta() {
  return (
    <section aria-labelledby="github-title" className="relative overflow-hidden border-t border-line">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-56 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(220,38,38,0.2),transparent)] blur-2xl"
      />
      <div className="container-page relative py-24 sm:py-28">
        <div className="grid gap-10 rounded-3xl border border-[#3a2222] bg-[linear-gradient(160deg,#1a1010_0%,#120f0f_45%,#111111_100%)] p-7 sm:p-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-14 lg:p-14">
          <div className="min-w-0">
            <p className="eyebrow">Open source</p>
            <h2
              id="github-title"
              className="mt-4 font-display text-[clamp(1.9rem,3.6vw,2.75rem)] leading-[1.08] font-bold tracking-[-0.035em] text-ink"
            >
              Built in the open.
            </h2>
            <p className="mt-4 max-w-[48ch] text-[16px] leading-7 text-muted">
              The compositor, the Blood policy files, the C bridge, the test clients and every capture in the README
              live in one public repository. Read the code, report what breaks, or send a pull request.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a href={REPO} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <Icon name="github" className="size-[18px]" />
                View on GitHub
              </a>
              <a href={ISSUES_URL} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                <Icon name="issue" className="size-[18px]" />
                Report an issue
              </a>
            </div>

            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <a
                href={README_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-accent-soft transition-colors hover:text-ink"
              >
                Read the README
                <Icon name="external" className="size-3.5" />
              </a>
              <a
                href={ZIP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-muted transition-colors hover:text-ink"
              >
                <Icon name="download" className="size-4" />
                Download source ZIP
              </a>
            </div>
          </div>

          {/* repository card */}
          <div className="min-w-0 overflow-hidden rounded-2xl border border-line bg-[#0c0c0c]/90 shadow-card">
            <div className="flex items-center gap-3 border-b border-line bg-[#131313] px-4 py-3">
              <Icon name="github" className="size-4 text-muted" />
              <span className="truncate font-mono text-[13px] text-ink">code-smith404 / Hyperblood</span>
              <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line bg-card px-2 py-0.5 font-mono text-[11px] text-muted">
                <Icon name="branch" className="size-3" />
                main
              </span>
            </div>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 px-4 py-4 font-mono text-[13px] sm:grid-cols-3 sm:px-5">
              {repoFiles.map((file) => (
                <li key={file} className="flex min-w-0 items-center gap-2 text-[#c9c9d1]">
                  <span aria-hidden="true" className="size-1.5 shrink-0 rounded-[2px] bg-accent/80" />
                  <span className="truncate">{file}</span>
                </li>
              ))}
            </ul>
            <div className="border-t border-line px-4 py-3 font-mono text-[11px] leading-5 text-dim sm:px-5">
              <span className="text-ok">$</span> git clone https://github.com/code-smith404/Hyperblood.git
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
