import {
  configActions,
  configDocsUrl,
  configLuaBlock,
  configNotes,
  configPaths,
  configPlainBlock,
  configStartBlock,
} from '../content'
import { CodeBlock } from './CodeBlock'
import { Icon } from './Icons'
import { SectionHead } from './SectionHead'

export function Configure() {
  return (
    <section id="configuration" className="relative scroll-mt-20 border-t border-line py-24 sm:py-28 lg:py-32">
      <div className="container-page">
        <SectionHead
          index="04"
          label="Configuration"
          title={
            <>
              Make it yours. <span className="text-muted">One file, plain or Lua.</span>
            </>
          }
          text="A config file sets the gaps, keyboard, startup commands and every keybinding. Write it as plain key = value lines or as a Lua 5.4 script — both reach the same actions, and a Lua error never leaves you without a desktop."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-12">
          {/* where the config lives */}
          <div className="min-w-0">
            <h3 className="font-display text-xl font-bold tracking-tight text-ink">Where the config lives</h3>
            <p className="mt-2 max-w-[62ch] text-sm leading-6 text-muted">
              The first file that exists is read at startup and on reload. The search ends at the first hit, and{' '}
              <code className="font-mono text-[13px] text-[#d4d4d8]">config.lua</code> wins over a plain{' '}
              <code className="font-mono text-[13px] text-[#d4d4d8]">config</code> beside it.
            </p>
            <ol className="card mt-4 divide-y divide-line overflow-hidden">
              {configPaths.map((entry) => (
                <li key={entry.n} className="flex items-start gap-3 px-4 py-3.5 sm:px-5">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border border-line bg-[#111] font-mono text-[11px] text-[#8b8b94]">
                    {entry.n}
                  </span>
                  <span className="min-w-0">
                    <code className="block font-mono text-[12.5px] break-all text-accent-soft sm:text-[13px]">
                      {entry.path}
                    </code>
                    <span className="mt-1 block text-sm leading-6 text-muted">{entry.note}</span>
                  </span>
                </li>
              ))}
            </ol>

            <div className="mt-4 flex items-start gap-3 rounded-xl border border-[#3d2020] bg-[#160e0e] px-4 py-3.5 text-sm leading-6 text-[#d4c4c4]">
              <Icon name="alert" className="mt-1 size-4 shrink-0 text-accent" />
              <p>
                With no config file at all, hyprblood uses its built-in keymap and starts its own bar and wallpaper from{' '}
                <code className="font-mono text-[13px] text-ink">defaults/</code>. A config file — plain or Lua — replaces
                the whole keymap and takes over the session, so add <code className="font-mono text-[13px] text-ink">exec_once</code>{' '}
                lines if you want the bar, wallpaper or an app at login.
              </p>
            </div>

            <a
              href={configDocsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent-soft transition-colors hover:text-ink"
            >
              Full reference in the README
              <Icon name="external" className="size-3.5" />
            </a>
          </div>

          {/* plain config example */}
          <div className="min-w-0 overflow-hidden rounded-2xl border border-line bg-[#0c0c0c] shadow-card">
            <div className="flex items-center gap-3 border-b border-line bg-[#131313] px-4 py-3">
              <span aria-hidden="true" className="flex gap-1.5">
                <i className="block size-2.5 rounded-full bg-[#dc2626]" />
                <i className="block size-2.5 rounded-full bg-[#3f3f46]" />
                <i className="block size-2.5 rounded-full bg-[#3f3f46]" />
              </span>
              <span className="ml-1 truncate font-mono text-xs text-muted">~/.config/hyprblood/config</span>
              <span className="ml-auto hidden font-mono text-[11px] text-[#5f5f68] sm:inline">plain · key = value</span>
            </div>
            <CodeBlock code={configPlainBlock} title="Plain config" note="comments start with # · max 64 binds" />
          </div>
        </div>

        {/* Lua example + start from defaults */}
        <div className="mt-4 grid gap-4 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="min-w-0 overflow-hidden rounded-2xl border border-line bg-[#0c0c0c] shadow-card">
            <div className="flex items-center gap-3 border-b border-line bg-[#131313] px-4 py-3">
              <span aria-hidden="true" className="flex gap-1.5">
                <i className="block size-2.5 rounded-full bg-[#dc2626]" />
                <i className="block size-2.5 rounded-full bg-[#3f3f46]" />
                <i className="block size-2.5 rounded-full bg-[#3f3f46]" />
              </span>
              <span className="ml-1 truncate font-mono text-xs text-muted">~/.config/hyprblood/config.lua</span>
              <span className="ml-auto hidden font-mono text-[11px] text-[#5f5f68] sm:inline">Lua 5.4</span>
            </div>
            <CodeBlock code={configLuaBlock} title="Lua config" note="loops, locals, os.getenv — real Lua" />
          </div>

          <div className="card flex min-w-0 flex-col p-6 sm:p-7">
            <p className="eyebrow">Start here</p>
            <h3 className="mt-3 font-display text-2xl leading-tight font-bold tracking-[-0.02em] text-ink">
              Begin with the defaults
            </h3>
            <p className="mt-3 text-sm leading-6 text-muted">
              <code className="font-mono text-[13px] text-[#d4d4d8]">defaults/config.lua</code> is the built-in keymap
              written as a commented Lua script. Copy it, trim what you do not need, reload.
            </p>
            <div className="mt-5 overflow-hidden rounded-xl border border-line bg-[#0c0c0c]">
              <CodeBlock code={configStartBlock} title="Copy the defaults" note="from the repository root" />
            </div>
            <ul className="mt-5 space-y-2.5 border-t border-line pt-4 text-sm leading-6 text-[#d4d4d8]">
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
        </div>

        {/* actions table + notes */}
        <div className="mt-4 grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="card min-w-0 p-6 sm:p-8">
            <p className="eyebrow">Actions</p>
            <h3 className="mt-3 font-display text-2xl leading-tight font-bold tracking-[-0.02em] text-ink">
              What a bind can do
            </h3>
            <p className="mt-3 text-sm leading-6 text-muted">
              The same names work in <code className="font-mono text-[13px] text-[#d4d4d8]">bind = …</code> and in{' '}
              <code className="font-mono text-[13px] text-[#d4d4d8]">bind(…)</code>.
            </p>
            <ul className="mt-5 divide-y divide-line border-t border-line">
              {configActions.map((item) => (
                <li
                  key={item.action}
                  className="flex flex-col gap-1.5 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                >
                  <code className="font-mono text-[12.5px] whitespace-nowrap text-ink">{item.action}</code>
                  <span className="text-sm leading-6 text-muted sm:max-w-[34ch] sm:text-right">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 rounded-2xl border border-[#3d2020] bg-[linear-gradient(170deg,#170f0f_0%,#111111_60%)] p-6 sm:p-8">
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
                  <dd className="mt-1.5 text-sm leading-6 text-muted">{note.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
