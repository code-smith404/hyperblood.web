import { useState } from 'react'
import { Icon } from './Icons'

const modes = [
  { id: 1, label: 'Master-stack', short: 'Master', name: 'MASTER-STACK', windows: '3 windows tiled · gap 6 px' },
  { id: 2, label: 'Two windows', short: 'Two', name: 'TWO WINDOWS', windows: '2 windows tiled · gap 6 px' },
  { id: 3, label: 'Fullscreen', short: 'Full', name: 'FULLSCREEN', windows: '1 window · covers the output' },
] as const

function Tilde() {
  return <span className="text-accent-text">~/Hyperblood</span>
}

function WindowBar({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-[#262626] bg-[#141414] px-2.5 py-1.5">
      <span aria-hidden="true" className="flex gap-1">
        <i className="block size-2 rounded-full bg-[#3a3a3a]" />
        <i className="block size-2 rounded-full bg-[#3a3a3a]" />
        <i className="block size-2 rounded-full bg-accent/80" />
      </span>
      <span className="ml-1 truncate font-mono text-[11px] text-[#a1a1aa]">{title}</span>
      <span aria-hidden="true" className="ml-auto hidden font-mono text-[10px] text-[#52525b] sm:inline">
        − ×
      </span>
    </div>
  )
}

function Contours() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 105"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 size-full"
    >
      <defs>
        <radialGradient id="hb-glow" cx="68%" cy="62%" r="70%">
          <stop stopColor="#dc2626" stopOpacity="0.55" />
          <stop offset="1" stopColor="#140b0b" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="200" height="105" fill="#100c0c" />
      <ellipse cx="135" cy="65" rx="145" ry="85" fill="url(#hb-glow)" />
      {Array.from({ length: 11 }, (_, i) => (
        <path
          key={i}
          d="M13 96C-5 65 18 23 54 18c31-5 26 33 66 25 26-5 28-42 65-39s39 49 25 77c-11 21-49 5-70 15-23 11-5 33-34 40-42 10-77-13-93-40Z"
          transform={`translate(${i * 6 - 21} ${i * 4 - 15}) rotate(${i * 4} 100 52)`}
          fill="none"
          stroke="#f87171"
          strokeWidth="0.8"
          opacity={0.16 + i * 0.035}
        />
      ))}
    </svg>
  )
}

export function MockDesktop() {
  const [mode, setMode] = useState<1 | 2 | 3>(1)
  const fullscreen = mode === 3
  const current = modes[mode - 1]

  return (
    <div className="relative min-w-0">
      {/* red ambience behind the frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 -inset-y-8 rounded-[40px] bg-[radial-gradient(ellipse_at_55%_50%,rgba(220,38,38,0.28),transparent_70%)] blur-2xl"
      />

      {/* layout switcher, floating above the frame */}
      <div className="relative z-10 mb-3 flex items-center justify-between gap-3">
        <div role="group" aria-label="Preview layout" className="inline-flex items-center gap-0.5 rounded-full border border-line bg-[#0e0e11] p-1">
          {modes.map((m) => {
            const on = m.id === mode
            return (
              <button
                key={m.id}
                type="button"
                aria-pressed={on}
                aria-label={`Preview ${m.name.toLowerCase()} layout`}
                onClick={() => setMode(m.id)}
                className={`inline-flex h-7 shrink-0 cursor-pointer items-center rounded-full px-2.5 text-[11.5px] font-medium whitespace-nowrap transition-colors sm:px-3 ${
                  on
                    ? 'bg-accent text-white shadow-[0_8px_20px_-10px_rgba(220,38,38,0.95)]'
                    : 'text-muted hover:bg-card hover:text-ink'
                }`}
              >
                <span className="sm:hidden">{m.short}</span>
                <span className="hidden sm:inline">{m.label}</span>
              </button>
            )
          })}
        </div>
        <div className="hidden shrink-0 items-center gap-1 sm:flex">
          <button
            type="button"
            aria-label="Previous layout"
            onClick={() => setMode((((mode + 1) % 3) + 1) as 1 | 2 | 3)}
            className="grid size-7 cursor-pointer place-items-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-ink"
          >
            <Icon name="chevronLeft" className="size-3.5" />
          </button>
          <span aria-hidden="true" className="w-8 text-center font-mono text-[10.5px] tracking-[0.12em] text-dim">
            0{mode}
          </span>
          <button
            type="button"
            aria-label="Next layout"
            onClick={() => setMode(((mode % 3) + 1) as 1 | 2 | 3)}
            className="grid size-7 cursor-pointer place-items-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-ink"
          >
            <Icon name="chevronRight" className="size-3.5" />
          </button>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-[#2f2f2f] bg-[#0d0d0d] shadow-[0_1px_0_rgba(255,255,255,0.06)_inset,0_40px_90px_-30px_rgba(0,0,0,0.9),0_0_0_1px_rgba(0,0,0,0.6)]">
        {/* compositor bar */}
        <div className="flex h-10 items-center justify-between gap-2 border-b border-line bg-[#121212] px-2.5 sm:px-3">
          <span className="truncate font-mono text-[11px] tracking-wide text-[#8b8b94]">
            hyprblood <span className="text-[#3f3f46]">·</span> {current.name.toLowerCase()}
          </span>
          <span className="shrink-0 font-mono text-[11px] whitespace-nowrap text-[#8b8b94]">1280 × 720</span>
        </div>

        {/* desktop */}
        <div className="bg-[radial-gradient(ellipse_at_80%_70%,rgba(120,20,20,0.28),transparent_70%)] p-2.5 sm:p-3">
          <div
            className={`grid gap-2 ${fullscreen ? 'grid-cols-1' : 'grid-cols-[3fr_2fr]'} ${fullscreen ? 'h-[clamp(200px,23vw,286px)]' : 'h-[clamp(210px,24vw,296px)]'}`}
          >
            {/* master terminal */}
            <div className="flex min-w-0 flex-col overflow-hidden rounded-lg border border-[#7f1d1d] bg-[#0f0f0f] shadow-[0_0_0_1px_rgba(220,38,38,0.12),0_18px_40px_-24px_rgba(220,38,38,0.6)]">
              <WindowBar title={fullscreen ? 'foot — master · fullscreen' : 'foot — master'} />
              <div className="space-y-1.5 p-2.5 font-mono text-[11px] leading-relaxed text-[#d4d4d8] sm:p-3.5 sm:text-xs">
                <p className="truncate">
                  <Tilde /> <span className="text-dim">$</span> ./hyprblood
                </p>
                <p className="truncate">
                  <span className="text-ok">✓</span> Wayland ready <span className="text-dim">·</span> headless output
                </p>
                <p className="truncate">
                  <span className="text-ok">✓</span> {current.windows}
                </p>
                <p className="truncate text-[#a1a1aa]">
                  <span className="text-ok">✓</span> blood test 44/44 <span className="text-dim">·</span> lint 0
                </p>
                {fullscreen && (
                  <p className="truncate">
                    <span className="text-ok">✓</span> fullscreen covers the whole output
                  </p>
                )}
                <p className="truncate text-[#7c7c85]">// SUPER+J focus · SUPER+V float · SUPER+1…9 ws</p>
                <p className="pt-1.5 text-accent-text">
                  ❯ <span aria-hidden="true" className="ml-1 inline-block h-3 w-1.5 translate-y-[2px] bg-accent" />
                </p>
              </div>
            </div>

            {/* right column */}
            {!fullscreen && (
              <div className={`grid min-w-0 gap-2 ${mode === 1 ? 'grid-rows-2' : 'grid-rows-1'}`}>
                {mode === 1 ? (
                  <>
                    <div className="min-w-0 overflow-hidden rounded-lg border border-line bg-[#111]">
                      <WindowBar title="layout.blood" />
                      <div className="space-y-1 p-2.5 font-mono text-[11px] leading-relaxed text-[#d4d4d8] sm:p-3">
                        <p className="text-[#7c7c85]">// master / stack</p>
                        <p>
                          <span className="text-accent-soft">split</span> = 3 / 5
                        </p>
                        <p>
                          <span className="text-accent-soft">gap</span> = 6 px
                        </p>
                      </div>
                    </div>
                    <div className="relative min-h-0 overflow-hidden rounded-lg border border-line">
                      <Contours />
                      <span className="absolute right-2 bottom-2 rounded border border-[#5c2626] bg-[#160d0d]/90 px-1.5 py-0.5 font-mono text-[10px] text-[#fca5a5]">
                        HB / 01
                      </span>
                    </div>
                  </>
                ) : (
                  <div className="flex min-w-0 flex-col overflow-hidden rounded-lg border border-line bg-[#111]">
                    <WindowBar title="foot — tests" />
                    <div className="space-y-1 p-2.5 font-mono text-[11px] leading-relaxed text-[#d4d4d8] sm:p-3">
                      <p className="truncate">
                        <Tilde /> <span className="text-dim">$</span> blood test
                      </p>
                      <p className="truncate text-[#a1a1aa]">ok listed=44 picked=44</p>
                      <p className="truncate">
                        <span className="text-ok">passed=43</span> <span className="text-dim">failed=0</span>
                      </p>
                      <p className="truncate text-[#7c7c85]">// layout.blood + layers.blood</p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* caption strip */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 font-mono text-[11px] tracking-wide text-dim">
        <span className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-ok shadow-[0_0_8px_rgba(74,222,128,0.8)]" />
          LIVE LAYOUT DEMO
          <span className="hidden text-dim sm:inline">— pick a layout above</span>
        </span>
        <span aria-live="polite" className="text-[#a1a1aa]">
          {current.name}
        </span>
      </div>
    </div>
  )
}
