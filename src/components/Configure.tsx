import {
  configActions,
  configDocsUrl,
  configNotes,
  configPaths,
  configPlainBlock,
  configStartBlock,
} from '../content'
import { CodeBlock, CopyButton } from './CodeBlock'
import { Icon } from './Icons'
import { useReveal } from './Reveal'
import { SectionHead } from './SectionHead'

const format = {
  id: 'plain',
  label: 'Plain',
  file: '~/.config/hyprblood/config',
  note: 'key = value · max 64 binds',
  code: configPlainBlock,
} as const

export function Configure() {
  const pathsRef = useReveal<HTMLDivElement>()
  const codeRef = useReveal<HTMLDivElement>(80)
  const actionsRef = useReveal<HTMLDivElement>()
  const notesRef = useReveal<HTMLDivElement>(80)
  const startRef = useReveal<HTMLDivElement>()

  return (
    <section id="configuration" className="section-shell">
      <div className="container-page">
        <SectionHead
          index="05"
          label="Configuration"
          title={
            <>
              Make it yours. <span className="text-muted">One plain file.</span>
            </>
          }
          text="A config file sets the gaps, keyboard, startup commands and every keybinding, one key = value per line. It is parsed in Blood (config.blood); no Lua runtime is involved."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-12">
          <div ref={pathsRef} className="min-w-0">
            <h3 className="font-display text-xl font-bold tracking-tight text-ink">Where the config lives</h3>
            <p className="mt-2 max-w-[62ch] text-sm leading-6 text-muted">
              The first file that exists is read at startup and on reload. The search ends at the first hit.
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
                <code className="font-mono text-[12.5px] text-ink">defaults/</code>. A config file
                replaces the whole keymap and takes over the session, so add{' '}
                <code className="font-mono text-[12.5px] text-ink">exec-once</code> lines if you want the bar, wallpaper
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
              <span className="truncate font-mono text-[11.5px] text-muted">{format.file}</span>
              <span className="ml-auto hidden shrink-0 font-mono text-[10.5px] text-dim sm:inline">{format.note}</span>
            </div>

            <div className="flex items-center justify-end gap-3 border-b border-line bg-[#0d0d10] px-3 py-2">
              <CopyButton text={format.code} />
            </div>

            <div id="config-code" className="focus-visible:outline-offset-[-4px]">
              <CodeBlock code={format.code} title={format.label} header={false} />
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
                <code className="font-mono text-[12.5px] text-[#d4d4d8]">defaults/config</code> is the built-in
                keymap written as a commented plain file. Copy it, trim what you do not need, reload.
              </p>
              <ul className="mt-5 space-y-2.5 border-t border-line pt-4 text-[13.5px] leading-6 text-[#d4d4d8]">
                {[
                  'Globals: gaps (0..64), kb_layout, kb_variant, kb_options, kb_repeat (rate and delay)',
                  'bind = MODS, KEY, ACTION [arg], up to 64 bindings',
                  'exec-once = command, up to 8 startup commands',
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
