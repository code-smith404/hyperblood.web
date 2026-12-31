import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Icon } from './Icons'

/** Tiny shell highlighter: commands in white, flags and KEY=VALUE in soft red, comments dimmed. */
function highlight(code: string): ReactNode[] {
  return code.split('\n').map((line, lineIndex, all) => {
    let codePart = line
    let comment = ''
    let inSingle = false
    for (let i = 0; i < line.length; i++) {
      const ch = line[i]
      if (ch === "'") inSingle = !inSingle
      else if (
        ch === '-' &&
        line[i + 1] === '-' &&
        (i + 2 === line.length || /\s/.test(line[i + 2])) &&
        !inSingle &&
        (i === 0 || /\s/.test(line[i - 1]))
      ) {
        codePart = line.slice(0, i)
        comment = line.slice(i)
        break
      } else if (ch === '#' && !inSingle && (i === 0 || /\s/.test(line[i - 1]))) {
        codePart = line.slice(0, i)
        comment = line.slice(i)
        break
      }
    }

    let command = true
    const tokens = codePart.match(/\s+|\S+/g) ?? []
    const nodes = tokens.map((token, j) => {
      if (/^\s+$/.test(token)) return token
      let cls = 'text-[#d4d4d8]'
      if (token === '\\' || token === '&') {
        cls = 'text-[#52525b]'
      } else if (token === '&&') {
        cls = 'text-accent'
        command = true
      } else if (command) {
        cls = 'font-medium text-ink'
        command = false
      } else if (/^[A-Za-z_][A-Za-z0-9_]*=/.test(token)) {
        const eq = token.indexOf('=')
        return (
          <span key={j}>
            <span className="text-accent-soft">{token.slice(0, eq)}</span>
            <span className="text-[#52525b]">=</span>
            <span className="text-[#e4e4e7]">{token.slice(eq + 1)}</span>
          </span>
        )
      } else if (token.startsWith('-')) {
        cls = 'text-accent-soft'
      }
      return (
        <span key={j} className={cls}>
          {token}
        </span>
      )
    })

    return (
      <span key={lineIndex}>
        {nodes}
        {comment && <span className="text-[#8a8a94]">{comment}</span>}
        {lineIndex < all.length - 1 ? '\n' : ''}
      </span>
    )
  })
}

function fallbackCopy(text: string): boolean {
  const ta = document.createElement('textarea')
  ta.value = text
  ta.setAttribute('readonly', '')
  ta.style.position = 'fixed'
  ta.style.top = '-1000px'
  document.body.appendChild(ta)
  ta.select()
  let ok = false
  try {
    ok = document.execCommand('copy')
  } catch {
    ok = false
  }
  document.body.removeChild(ta)
  return ok
}

export function CopyButton({ text, label = 'Copy' }: { text: string; label?: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle')
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  function done(ok: boolean) {
    setState(ok ? 'copied' : 'failed')
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setState('idle'), 2000)
  }

  function onCopy() {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(
        () => done(true),
        () => done(fallbackCopy(text)),
      )
    } else {
      done(fallbackCopy(text))
    }
  }

  return (
    <button
      type="button"
      onClick={onCopy}
      className="inline-flex h-7 shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-line bg-card px-2.5 text-[11px] font-medium text-muted transition-colors hover:border-line-strong hover:bg-card-hi hover:text-ink"
      aria-label={`${label} to clipboard`}
    >
      <Icon name={state === 'copied' ? 'check' : 'copy'} className={`size-3.5 ${state === 'copied' ? 'text-ok' : ''}`} />
      <span aria-hidden="true">{state === 'copied' ? 'Copied' : state === 'failed' ? 'Press Ctrl+C' : label}</span>
      <span className="sr-only" role="status">
        {state === 'copied' ? 'Copied to clipboard' : ''}
      </span>
    </button>
  )
}

export function CodeBlock({
  code,
  title,
  note,
  header = true,
  wrap = false,
}: {
  code: string
  title: string
  note?: string
  header?: boolean
  wrap?: boolean
}) {
  return (
    <div className="min-w-0">
      {header && (
        <div className="flex items-center justify-between gap-3 border-b border-line/70 px-4 py-2.5 sm:px-5">
          <div className="flex min-w-0 flex-wrap items-baseline gap-x-2.5 gap-y-1">
            <span className="font-display text-[12.5px] font-bold text-ink">{title}</span>
            {note && <span className="font-mono text-[10.5px] text-dim">{note}</span>}
          </div>
          <CopyButton text={code} />
        </div>
      )}
      <pre
        className={`px-4 py-4 font-mono text-[12.5px] leading-[1.8] text-[#d4d4d8] sm:px-5 sm:text-[13px] ${
          wrap ? 'break-words whitespace-pre-wrap' : 'overflow-x-auto'
        }`}
      >
        <code>{highlight(code)}</code>
      </pre>
    </div>
  )
}
