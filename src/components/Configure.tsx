import { useRef, useState, type KeyboardEvent } from 'react'
import {
  configActions,
  configDocsUrl,
  configLuaBlock,
  configNotes,
  configPaths,
  configPlainBlock,
  configStartBlock,
} from '../content'
import { CodeBlock, CopyButton } from './CodeBlock'
import { Icon } from './Icons'
import { useReveal } from './Reveal'
import { SectionHead } from './SectionHead'

const formats = [
  {
    id: 'plain',
    label: 'Plain',
    file: '~/.config/hyprblood/config',
    note: 'key = value · max 64 binds',
    code: configPlainBlock,
  },
  {
    id: 'lua',
    label: 'Lua 5.4',
    file: '~/.config/hyprblood/config.lua',
    note: 'loops · locals · os.getenv',
    code: configLuaBlock,
  },
] as const

export function Configure() {
  const [activeFormat, setActiveFormat] = useState<'plain' | 'lua'>('plain')
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const current = formats.find((f) => f.id === activeFormat) ?? formats[0]
  const pathsRef = useReveal<HTMLDivElement>()
  const codeRef = useReveal<HTMLDivElement>(80)
  const actionsRef = useReveal<HTMLDivElement>()
  const notesRef = useReveal<HTMLDivElement>(80)
  const startRef = useReveal<HTMLDivElement>()

  function onTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft' && e.key !== 'Home' && e.key !== 'End') return
    e.preventDefault()
    const next =
      e.key === 'Home' ? 0 : e.key === 'End' ? formats.length - 1 : (i + (e.key === 'ArrowRight' ? 1 : -1) + formats.length) % formats.length
    setActiveFormat(formats[next].id)
    tabRefs.current[next]?.focus()
  }

  return (
    <section id="configuration" className="section-shell">
      <div className="container-page">
        <SectionHead
          index="05"
          label="Configuration"
          title={
            <>
              Make it yours. <span className="text-muted">One file, plain or Lua.</span>
            </>
          }
          text="A config file sets the gaps, keyboard, startup commands and every keybinding. Write it as plain key = value lines or as a Lua 5.4 script — both reach the same actions, and a Lua error never leaves you without a desktop."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-12">
          <div ref={pathsRef} className="min-w-0">
            <h3 className="font-display text-xl font-bold tracking-tight text-ink">Where the config lives</h3>
            <p className="mt-2 max-w-[62ch] text-sm leading-6 text-muted">
              The first file that exists is read at startup and on reload. The search ends at the first hit, and{' '}
              <code className="font-mono text-[12.5px] text-[#d4d4d8]">config.lua</code> wins over a plain{' '}
              <code className="font-mono text-[12.5px] text-[#d4d4d8]">config</code> beside it.
            </p>
            <ol className="card mt-4 divide-y divide-line overflow-hidden">
              {configPaths.map((entry) => (
                <li key={entry.n} className="flex items-start gap-3 px-4 py-3.5 sm:px-5">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border border-line bg-[#0d0d10] font-mono text-[10.5px] text-[#8b8b94]">
                    {entry.n}
                  </span>
                  <span className="min-w-0">
                    <code className="block font-mono text-[12px] break-all text-accent-soft sm:text-[12.5px]">
                      {entry.path}
                    </code>
                    <span className="mt-1 block text-[13.5px] leading-6 text-muted">{entry.note}</span>
                  </span>
                </li>
              ))}
            </ol>

            <div className="mt-4 flex items-start gap-3 rounded-xl border border-[#3d2020] bg-[#160e0e] px-4 py-3.5 text-[13.5px] leading-6 text-[#d4c4c4]">
              <Icon name="alert" className="mt-1 size-4 shrink-0 text-accent" />
              <p>
                With no config file at all, hyprblood uses its built-in keymap and starts its own bar and wallpaper from{' '}
                <code className="font-mono text-[12.5px] text-ink">defaults/</code>. A config file — plain or Lua —
                replaces the whole keymap and takes over the session, so add{' '}
                <code className="font-mono text-[12.5px] text-ink">exec_once</code> lines if you want the bar, wallpaper
                or an app at login.
              </p>
            </div>

            <a
              href={configDocsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-medium text-accent-soft transition-colors hover:text-ink"
            >
              Full reference in the README
              <Icon name="external" className="size-3.5" />
            </a>
          </div>

          <div ref={codeRef} className="terminal min-w-0">
            <div className="terminal-bar">
              <span aria-hidden="true" className="terminal-dots">
                <i />
                <i />
                <i />
              </span>
              <span className="truncate font-mono text-[11.5px] text-muted">{current.file}</span>
              <span className="ml-auto hidden shrink-0 font-mono text-[10.5px] text-dim sm:inline">{current.note}</span>
            </div>

            <div className="flex items-center justify-between gap-3 border-b border-line bg-[#0d0d10] px-3 py-2">
              <div role="tablist" aria-label="Config format" className="flex items-center gap-1">
                {formats.map((format, i) => {
                  const selected = format.id === activeFormat
                  return (
                    <button
                      key={format.id}
                      ref={(el) => {
                        tabRefs.current[i] = el
                      }}
                      type="button"
                      role="tab"
                      id={`config-tab-${format.id}`}
                      aria-selected={selected}
                      aria-controls="config-code"
                      tabIndex={selected ? 0 : -1}
                      onClick={() => setActiveFormat(format.id)}
                      onKeyDown={(e) => onTabKeyDown(e, i)}
                      className={`inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md px-3 font-mono text-[11.5px] font-medium transition-colors ${
                        selected
                          ? 'bg-card-hi text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]'
                          : 'text-muted hover:bg-card hover:text-ink'
                      }`}
                    >
                      {selected && <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />}
                      {format.label}
                    </button>
                  )
                })}
              </div>
              <CopyButton text={current.code} />
            </div>

            <div
              id="config-code"
              role="tabpanel"
              aria-labelledby={`config-tab-${current.id}`}
              tabIndex={0}
              className="focus-visible:outline-offset-[-4px]"
            >
              <CodeBlock code={current.code} title={current.label} header={false} />
            </div>
          </div>
        </div>

        {/* start from the defaults */}
        <div ref={startRef} className="card mt-4 overflow-hidden">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
            <div className="p-6 sm:p-8">
              <p className="eyebrow">Start here</p>
              <h3 className="mt-3 font-display text-2xl leading-tight font-bold tracking-[-0.02em] text-ink">
                Begin with the defaults
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted">
                <code className="font-mono text-[12.5px] text-[#d4d4d8]">defaults/config.lua</code> is the built-in
                keymap written as a commented Lua script. Copy it, trim what you do not need, reload.
              </p>
              <ul className="mt-5 space-y-2.5 border-t border-line pt-4 text-[13.5px] leading-6 text-[#d4d4d8]">
                {[
                  'Globals: gaps (0..64), kb_layout, kb_variant, kb_options, kb_repeat = { rate, delay }',
                  'bind(line) or bind(mods, key, action[, argument]), up to 64 bindings',
                  'exec_once(command), up to 8 startup commands',
                  'HYPRBLOOD_DEFAULTS is exported to every spawned command and points at defaults/',
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <Icon name="check" className="mt-1 size-3.5 shrink-0 text-ok" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-t border-line bg-[#0a0a0c] lg:border-t-0 lg:border-l">
              <CodeBlock code={configStartBlock} title="Copy the defaults" note="from the repository root" />
            </div>
          </div>
        </div>

        {/* actions table + notes */}
        <div className="mt-4 grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
          <div ref={actionsRef} className="card min-w-0 p-6 sm:p-8">
            <p className="eyebrow">Actions</p>
            <h3 className="mt-3 font-display text-2xl leading-tight font-bold tracking-[-0.02em] text-ink">
              What a bind can do
            </h3>
            <p className="mt-3 text-sm leading-6 text-muted">
              The same names work in <code className="font-mono text-[12.5px] text-[#d4d4d8]">bind = …</code> and in{' '}
              <code className="font-mono text-[12.5px] text-[#d4d4d8]">bind(…)</code>.
            </p>
            <ul className="mt-5 divide-y divide-line border-t border-line">
              {configActions.map((item) => (
                <li
                  key={item.action}
                  className="flex flex-col gap-1.5 py-3 transition-colors hover:bg-white/[0.015] sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                >
                  <code className="font-mono text-[12px] whitespace-nowrap text-ink">{item.action}</code>
                  <span className="text-[13.5px] leading-6 text-muted sm:max-w-[34ch] sm:text-right">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            ref={notesRef}
            className="min-w-0 rounded-2xl border border-[#3d2020] bg-[linear-gradient(170deg,#170f0f_0%,#0f0f12_60%)] p-6 sm:p-8"
          >
            <p className="eyebrow">
              <span className="text-accent" aria-hidden="true">
                i
              </span>
              Good to know
            </p>
            <h3 className="mt-3 font-display text-2xl leading-tight font-bold tracking-[-0.02em] text-ink">
              Rules that keep you out of trouble
            </h3>
            <dl className="mt-5 space-y-5">
              {configNotes.map((note) => (
                <div key={note.title} className="border-t border-[#2e1c1c] pt-4 first:border-t-0 first:pt-0">
                  <dt className="font-display text-[15px] font-bold text-ink">{note.title}</dt>
                  <dd className="mt-1.5 text-[13.5px] leading-6 text-muted">{note.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
