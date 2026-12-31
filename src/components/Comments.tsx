import { useEffect, useRef } from 'react'
import { COMMENTS_URL, comments } from '../content'
import { Icon } from './Icons'
import { SectionHead } from './SectionHead'

/**
 * Comment thread backed by GitHub Discussions (giscus, https://giscus.app).
 *
 * The third-party script is injected only once the section is close to the
 * viewport, so nothing from giscus.app loads while reading the rest of the
 * page. The widget's look comes from public/giscus-theme.css (site palette),
 * served through jsDelivr because giscus requests custom themes with
 * crossorigin="anonymous" and Wasmer Edge sends no CORS header.
 */
export function Comments() {
  const host = useRef<HTMLDivElement>(null)
  const connected = comments.categoryId.length > 0

  useEffect(() => {
    if (!connected) return
    const el = host.current
    if (!el) return

    let script: HTMLScriptElement | null = null
    let observer: IntersectionObserver | null = null

    const load = () => {
      if (script) return
      script = document.createElement('script')
      script.src = 'https://giscus.app/client.js'
      script.async = true
      script.crossOrigin = 'anonymous'
      const attrs: Record<string, string> = {
        repo: comments.repo,
        'repo-id': comments.repoId,
        category: comments.category,
        'category-id': comments.categoryId,
        mapping: 'specific',
        term: comments.term,
        strict: '0',
        'reactions-enabled': '1',
        'emit-metadata': '0',
        'input-position': 'top',
        theme: comments.themeUrl,
        lang: 'en',
        loading: 'lazy',
      }
      for (const [key, value] of Object.entries(attrs)) script.setAttribute(`data-${key}`, value)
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
  }, [connected])

  return (
    <section
      id="comments"
      aria-labelledby="comments-title"
      className="relative scroll-mt-20 border-t border-line py-24 sm:py-28"
    >
      <div className="container-page">
        <SectionHead
          index="06"
          label="Comments"
          title={<span id="comments-title">Leave a comment.</span>}
          text="Questions, feedback or ideas for the project? Sign in with GitHub once and the thread below opens for writing. Comments are stored as GitHub Discussions in the website repository, with no separate comment server involved."
        />

        <div className="mt-10 rounded-2xl border border-line bg-surface p-2 shadow-card sm:p-4">
          {connected ? (
            <div ref={host} className="min-h-28" />
          ) : (
            <p className="flex min-h-28 items-center justify-center px-4 py-10 text-center text-sm text-dim">
              The discussion thread opens here once comments are connected to GitHub Discussions.
            </p>
          )}
        </div>

        <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-dim">
          <Icon name="github" className="size-4" />
          <span>Comment thread powered by</span>
          <a
            href="https://giscus.app"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-muted transition-colors hover:text-ink"
          >
            giscus
          </a>
          <span>· stored as GitHub Discussions in</span>
          <a
            href={COMMENTS_URL}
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
