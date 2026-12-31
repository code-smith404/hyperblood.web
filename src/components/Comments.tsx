import { useEffect, useRef } from 'react'
import { SITE_REPO, comments } from '../content'
import { Icon } from './Icons'
import { SectionHead } from './SectionHead'

/**
 * Comment thread backed by GitHub Issues (utterances, https://utteranc.es).
 *
 * The third-party script is injected only once the section is close to the
 * viewport, so nothing from utteranc.es loads while reading the rest of the
 * page. Cleanup removes the script and the iframe it added (React StrictMode
 * runs effects twice in development).
 */
export function Comments() {
  const host = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = host.current
    if (!el) return

    let script: HTMLScriptElement | null = null
    let observer: IntersectionObserver | null = null

    const load = () => {
      if (script || !comments.repo) return
      script = document.createElement('script')
      script.src = 'https://utteranc.es/client.js'
      script.async = true
      script.crossOrigin = 'anonymous'
      script.setAttribute('repo', comments.repo)
      script.setAttribute('issue-term', comments.issueTerm)
      script.setAttribute('theme', comments.theme)
      el.replaceChildren(script)
    }

    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return
          observer?.disconnect()
          load()
        },
        { rootMargin: '500px 0px' },
      )
      observer.observe(el)
    } else {
      load()
    }

    return () => {
      observer?.disconnect()
      script?.remove()
      el.replaceChildren()
    }
  }, [])

  return (
    <section
      id="comments"
      aria-labelledby="comments-title"
      className="relative scroll-mt-20 border-t border-line py-24 sm:py-28"
    >
      <div className="container-page">
        <SectionHead
          index="05"
          label="Comments"
          title={<span id="comments-title">Leave a comment.</span>}
          text="Questions, feedback or ideas for the project? Sign in with GitHub once and the thread below opens for writing. Comments are stored as issues in the website repository, with no separate comment server involved."
        />

        <div className="mt-10 rounded-2xl border border-line bg-card p-2 shadow-card sm:p-4">
          <div ref={host} className="min-h-28" />
        </div>

        <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-dim">
          <Icon name="github" className="size-4" />
          <span>Comment thread powered by</span>
          <a
            href="https://utteranc.es"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-muted transition-colors hover:text-ink"
          >
            utterances
          </a>
          <span>· stored as GitHub issues in</span>
          <a
            href={`${SITE_REPO}/issues`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-muted transition-colors hover:text-ink"
          >
            code-smith404 / hyperblood.web
          </a>
        </p>
      </div>
    </section>
  )
}
