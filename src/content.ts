import type { IconName } from './components/Icons'

export const REPO = 'https://github.com/code-smith404/Hyperblood'
export const README_URL = `${REPO}#readme`
export const ISSUES_URL = `${REPO}/issues`
export const ZIP_URL = `${REPO}/archive/refs/heads/main.zip`
export const BLOOD_URL = 'https://bloodlang.dev'
export const AUTHOR_URL = 'https://github.com/code-smith404'
export const SITE_REPO = 'https://github.com/code-smith404/hyperblood.web'

// Comment thread (src/components/Comments.tsx), embedded with giscus
// (https://giscus.app): every comment becomes a GitHub Discussion in the
// website repository. One-time setup: enable Discussions in the repository
// settings, install the giscus GitHub App on it, then paste the category id
// (starts with DIC_) from https://giscus.app into categoryId below.
// The widget's look comes from public/giscus-theme.css; it is loaded through
// jsDelivr because giscus requests custom themes with crossorigin="anonymous"
// and Wasmer Edge sends no CORS header for the site's own files.
export const COMMENTS_URL = 'https://github.com/code-smith404/hyperblood.web/discussions'

export const comments = {
  repo: 'code-smith404/hyperblood.web',
  repoId: 'R_kgDOWov3Ew',
  category: 'General',
  categoryId: 'DIC_kwDOWov3E84DO1Ro',
  term: 'HyperBlood website comments',
  themeUrl: 'https://cdn.jsdelivr.net/gh/code-smith404/hyperblood.web@main/public/giscus-theme.css',
} as const

// Wasmer Edge serves the screenshots with cache-control: max-age=31536000, so a
// recaptured image under the same name would stay stale in browsers for a year.
// Bump SHOTS_VERSION whenever public/screenshots/*.png change, so every image
// URL changes with them.
//
// Each capture ships as both the original PNG and a lossless WebP of the same
// pixels (76% smaller overall). <picture> picks the WebP and falls back to the
// PNG, so nothing depends on WebP support.
export const SHOTS_VERSION = '2'
const shotBase = (file: string) => `${import.meta.env.BASE_URL}screenshots/${file}?v=${SHOTS_VERSION}`
export const shotUrl = (file: string) => shotBase(file)
export const shotWebp = (file: string) => shotBase(file.replace(/\.png$/, '.webp'))

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'Native', href: '#native' },
  { label: 'Showcase', href: '#showcase' },
  { label: 'Docs', href: '#documentation' },
  { label: 'Config', href: '#configuration' },
  { label: 'Install', href: '#installation' },
  { label: 'Comments', href: '#comments' },
] as const

export const heroFacts = ['Blood', 'wlroots 0.15 today', 'XWayland', '136 blood tests'] as const

export const features: { icon: IconName; file: string; title: string; text: string }[] = [
  {
    icon: 'layout',
    file: 'layout.blood',
    title: 'Master-stack tiling',
    text: 'The first window takes the master slot on the left at full height; the rest stack in a column beside it with 10 px gaps by default. Floating windows keep their own geometry, and fullscreen covers the whole output.',
  },
  {
    icon: 'layers',
    file: 'layers.blood',
    title: 'Layer-shell surfaces',
    text: 'Bars, panels, launchers and wallpapers get anchors, margins and exclusive zones computed in Blood. When a bar appears or reserves space, the usable area is re-tiled right away.',
  },
  {
    icon: 'popup',
    file: 'popups.blood',
    title: 'Popups that stay on screen',
    text: 'xdg-shell popups on bars and on windows flip, slide and resize per constraint_adjustment, answer xdg_popup.reposition, follow a dragged parent and dismiss on an outside click — with or without a grab.',
  },
  {
    icon: 'code',
    file: 'compositor.blood',
    title: 'Policy written in Blood',
    text: 'Layout, focus, workspaces, keybindings, pointer grabs, layer placement and popup dismissal live in .blood files. bridge.c reads wlroots state into structs and calls the exported handlers.',
  },
  {
    icon: 'move',
    file: 'pointer grabs',
    title: 'Move, resize, maximize',
    text: 'SUPER + left drag floats and moves a window, right drag resizes from the corner nearest the cursor. Wayland and X11 clients can also request maximize and fill the usable area.',
  },
  {
    icon: 'x11',
    file: 'bridge.c',
    title: 'XWayland included',
    text: 'The first X11 client lazily starts Xwayland. X11 windows tile, focus, type, drag, maximize and close like native ones; override-redirect windows land at their own coordinates.',
  },
]

export const flow = [
  {
    n: '01',
    title: 'wlroots receives an event',
    text: 'A signal fires in the C bridge: a new surface, a key, a button, a commit.',
  },
  {
    n: '02',
    title: 'Blood decides what to do',
    text: 'An @export handler edits the flat State struct in place — focus, layout, popups, layers.',
  },
  {
    n: '03',
    title: 'The bridge applies it',
    text: 'Blood calls back through the Hub extern service, one fn per C helper, into wlroots.',
  },
] as const

// ── Native rewrite ─────────────────────────────────────────────────────────
// Sources: docs/native-migration.md and native/ in code-smith404/Hyperblood.
// Keep every number and phase state in step with that file when the core moves.

export const NATIVE_DOC_URL = `${REPO}/blob/main/docs/native-migration.md`
export const NATIVE_DIR_URL = `${REPO}/tree/main/native`

export type PhaseState = 'done' | 'active' | 'next'

export const nativePhases: { n: string; title: string; text: string; state: PhaseState }[] = [
  {
    n: '01',
    title: 'Dependency inventory',
    text: 'Every runtime library, C file and generated header classified: forbidden, replaceable, or kept as a system interface.',
    state: 'done',
  },
  {
    n: '02',
    title: 'Native architecture',
    text: 'Module boundaries and the rule that no compositor behaviour lives behind FFI.',
    state: 'done',
  },
  {
    n: '03',
    title: 'Wire codec + object table',
    text: 'Message headers, strings, 24.8 fixed point, and a bounded per-client object table.',
    state: 'done',
  },
  {
    n: '04',
    title: 'Transport + event loop',
    text: 'Hand-written SCM_RIGHTS cmsg over recvmsg/sendmsg, a per-server mapping, and a poll loop serving 16 clients at once.',
    state: 'done',
  },
  {
    n: '05',
    title: 'Core protocols',
    text: 'wl_display, wl_compositor, wl_surface, wl_shm, wl_output/seat, xdg_shell and layer_shell all answered in Blood.',
    state: 'done',
  },
  {
    n: '06',
    title: 'Backend + renderer',
    text: 'Headless software output, blit and frame callbacks are pixel-tested. A software KMS backend builds the kernel ioctl structs byte by byte, probes resources/connector/encoder, picks the preferred or largest mode, maps a dumb XRGB8888 buffer, sets the CRTC and page-flips every commit; a missing card falls back to the headless canvas. Hardware runs, GBM/EGL acceleration and damage tracking are still open.',
    state: 'active',
  },
  {
    n: '07',
    title: 'Input',
    text: 'evdev records are decoded in Blood and watcher-routed: an optional sixth argument names an input node or FIFO, the poll loop reads 24-byte records and sends wl_pointer motion/button/axis/frame plus wl_keyboard key/modifiers (Caps Lock locked mask included) to the focused client. The seat sends the us keymap over a memfd and moves pointer/keyboard focus with enter and leave; a FIFO smoke test and a replayed script drive it. Automatic /dev/input discovery and a real device run are still open.',
    state: 'done',
  },
  {
    n: '08',
    title: 'Desktop components',
    text: 'Bar with workspace pills, title and clock, a filtered launcher, notifications and screenshot regions, drawn from a built-in bitmap font and pixel-checked. A session state machine handles Super+1..9 workspaces, typing to filter, arrows, Enter, Escape and clicks on pills and rows, driven headless by replayed input. Tiling is shared: windows from every client sit in one strip and re-configure as the set changes. Config bindings drive the window actions too: gaps, exec-once, spawn, close, quit, focus/swap, fullscreen, float, workspace and reload.',
    state: 'done',
  },
  {
    n: '09',
    title: 'Remove wlroots, Lua and bridge.c',
    text: 'Lua 5.4 is gone from the compositor, bridge, build and defaults: config.lua is no longer read and the plain config is parsed in Blood. The native server parses the same syntax itself with evdev key codes: gaps, repeat and layout settings, exec-once commands and bind = mods, key, action for spawn, close, quit, focus/swap, fullscreen, float, workspace, movetoworkspace and reload, with spawned children reaped via waitpid. A pure-Blood Lua subset (luaconf.blood, no liblua) runs legacy config.lua scripts — comments, locals, for loops, tostring, .., os.getenv, tables, bind, exec_once — compiling them to the same lines; xkb layout/variant/options now build the keymap sent to keyboards and are resent on reload, and kb_repeat is applied with EVIOCSREP. Window rules and multi-output are native too: windowrule = float|fullscreen|workspace N|monitor N, class:PAT, title:PAT (with ^/$ anchors, first match wins) and output = NAME, WxH+X+Y up to four monitors forming a bounding-box canvas with separate wl_output globals, tiling/floating/fullscreen per monitor — all covered by the Lua subset via window_rule() and output(). wlroots and bridge.c stay until the native server matches a real session: XWayland and the wider client protocol surface.',
    state: 'active',
  },
  {
    n: '10',
    title: 'Benchmarks and tuning',
    text: 'Headless benchmark and software-path tuning done: release build plus blitting straight from the mapped shm pool took 1280×720 commits from 127 to 295 per second and one client\'s peak RSS from 11.4 to 7.7 MiB, with 4.3 MiB idle RSS (baseline 11.8) and 0.00% idle CPU. Hardware paths stay unmeasured.',
    state: 'active',
  },
]

export const nativeStats = [
  { value: '8,848', label: 'lines of Blood in native/' },
  { value: '92', label: 'native unit tests' },
  { value: '0', label: 'lint findings' },
  { value: '7 / 10', label: 'phases complete' },
] as const

export const nativeFacts = [
  'Lua 5.4 removed from the compositor, bridge, build and defaults; config is plain key = value, parsed in Blood',
  'No wlroots, libwayland-server or bridge.c in the target design',
  'SCM_RIGHTS transport, wl_shm pools and mapping, xdg_shell, layer_shell and evdev input state handled in Blood',
  'Committed shm buffers are composited and checked pixel-for-pixel in a PPM snapshot',
  'Headless benchmark idles at 4.3 MiB RSS and 0.00% CPU, against 11.8 MiB and 0.2% on wlroots',
  'A built-in 5×7 font draws the bar, launcher and notifications with no freetype, pango or cairo',
  'Layer exclusive zones reserve output space and toplevels are re-configured whenever a window or layer changes the tiling',
  'wl_keyboard.keymap carries the configured xkb layout in an SCM_RIGHTS memfd (resent on reload), and focus moves between clients with pointer/keyboard enter and leave',
  'Window rules (float, fullscreen, workspace, monitor) match app_id/title with ^/$ anchors, and configured outputs form a multi-monitor headless canvas with separate wl_output globals',
  'Windows of every connected client share one tiling strip, ordered by acceptance and creation so columns never shuffle',
  'A pure session state machine switches workspaces on Super+1..9, filters the launcher as you type and hit-tests bar pills and launcher rows',
  'The native config parser mirrors the legacy syntax with evdev key codes: gaps, exec-once, reload and bindings for spawn, close, quit, focus/swap, fullscreen, float and workspaces, with fork/execve children reaped via waitpid',
  'A pure-Blood Lua subset runs legacy config.lua scripts with no liblua, and the configured xkb layout/variant/options build the keymap (resent on reload) while kb_repeat is applied with EVIOCSREP',
  'Honest about what is missing: no /dev/dri or /dev/input here to run KMS input on hardware (the KMS probe and the device loop are tested through ABI checks and a FIFO), GBM/EGL, automatic device discovery, XWayland',
] as const

export const nativeTestBlock = `cd native && sh test/run.sh
# check · 92 unit tests · lint · release build · raw-wire socket client`

export const nativeMilestone = [
  { date: 'wire codec', note: 'framing and object table' },
  { date: 'transport', note: 'recvmsg/sendmsg + SCM_RIGHTS' },
  { date: 'poll loop', note: '16 clients, non-blocking reads' },
  { date: 'wl_shm + render', note: 'mapped pools, composite, PPM snapshot' },
  { date: 'shells', note: 'toplevels, layer bar, exclusive zones + re-tiling' },
  { date: 'input + bench', note: 'evdev state machine, 4.3 MiB idle' },
  { date: 'desktop', note: 'bar, launcher, notices, screenshots' },
  { date: 'session + seat', note: 'workspaces, launcher filter, clicks, pointer/keyboard focus' },
  { date: 'exclusive zones', note: 'reserved edges + toplevel re-tiling' },
  { date: 'keymap + focus', note: 'wl_keyboard.keymap fd, enter/leave, cross-client strip' },
  { date: 'evdev device loop', note: 'watched node or FIFO, key/motion/button/axis routed' },
  { date: 'KMS + tuning', note: 'byte-built ioctl structs, dumb scanout, 295 frames/s' },
  { date: 'config + binds', note: 'native parser, exec-once, spawn/close/quit, gaps, workspaces' },
  { date: 'lua + keymap', note: 'pure-Blood config.lua subset, layout/variant/options, reload' },
  { date: 'rules + outputs', note: 'window rules, multi-output canvas, Lua window_rule/output' },
] as const

export const shots = [
  {
    id: 'desktop',
    label: 'Desktop',
    title: 'The default look',
    file: 'default-desktop.png',
    alt: 'Three foot terminals tiled on a dark red wallpaper with a slim top bar: the focused master terminal on the left runs fastfetch and has a crimson border, the stack on the right lists the repository and shows git status with grey borders.',
    caption:
      'The default look on a headless 1280×720 output: a plain first launch with no config file: hyprblood starts its own bar (waybar, defaults/waybar) and dark-red wallpaper (swaybg, defaults/wallpaper.png), and three foot shells run fastfetch (which reports WM hyprblood, terminal foot 1.13.1, display 1280x720), ls and git status, with a 2 px #dc2626 focus border, #2f2f35 on the others and 10 px gaps.',
  },
  {
    id: 'tiling',
    label: 'Bare defaults',
    title: 'No bar, no wallpaper, no title bars',
    file: 'headless-3-terminals.png',
    alt: 'Three foot terminals tiled directly on a near-black backdrop with crimson and grey focus borders and no title bars: fastfetch on the left, a repository listing top right and git status bottom right.',
    caption:
      'With a config file that starts no bar or wallpaper the compositor paints its own #0a0a0d backdrop and draws a 2 px crimson frame around the focused window. Clients use server-side decorations, so foot drops its beige client-side title bar.',
  },
  {
    id: 'floating',
    label: 'Floating',
    title: 'Float above the tiling',
    file: 'floating-terminal.png',
    alt: 'The fastfetch terminal floating with a crimson border over the two tiled terminals on the desktop.',
    caption:
      'SUPER+V lifts the fastfetch terminal out of the tiling into a centred 800×540 floating window with the same focus border; the remaining two terminals re-tile behind it.',
  },
  {
    id: 'launcher',
    label: 'Launcher',
    title: 'Launcher on the overlay layer',
    file: 'launcher.png',
    alt: 'A rounded near-black application launcher with a crimson selection bar and red search icon centred over the desktop, the word foot typed into its search box, listing Foot Server, Foot and Foot Client.',
    caption:
      'SUPER+D runs defaults/wofi.sh: wofi opens on the overlay layer in the HyperBlood theme — near-black card, 1 px #26262c rules, crimson #dc2626 selection, monospace like the bar — with no ~/.config/wofi needed. It lists the real desktop entries and takes the keyboard while it is open, leaving the tiled terminals and the focused border underneath untouched.',
  },
] as const

export const keymap: { keys: string[]; action: string }[] = [
  { keys: ['SUPER', 'Return'], action: 'Spawn a terminal (foot)' },
  { keys: ['SUPER', 'D'], action: 'Open the launcher: wofi with the HyperBlood theme (or your own ~/.config/wofi)' },
  { keys: ['SUPER', 'Q / C'], action: 'Close the focused window — or the layer holding the keyboard' },
  { keys: ['SUPER', 'J / K'], action: 'Focus the next / previous window' },
  { keys: ['SUPER', 'Shift', 'J / K'], action: 'Swap the focused window with the next / previous tiled window' },
  { keys: ['SUPER', 'F'], action: 'Toggle fullscreen' },
  { keys: ['SUPER', 'V'], action: 'Toggle floating' },
  { keys: ['SUPER', '1…9'], action: 'Switch to workspace 1…9 and refocus the window you had focused there last' },
  { keys: ['SUPER', 'Shift', '1…9'], action: 'Move the focused window to that workspace and follow it' },
  { keys: ['SUPER', 'left drag'], action: 'Float and move a window' },
  { keys: ['SUPER', 'right drag'], action: 'Resize from the corner nearest the cursor' },
  { keys: ['SUPER', 'Shift', 'R'], action: 'Reload the config file' },
  { keys: ['SUPER', 'Shift + Q / Esc'], action: 'Quit — every layer surface is sent closed first' },
]

export const docLinks: { icon: IconName; tag: string; title: string; text: string; href: string }[] = [
  {
    icon: 'book',
    tag: 'architecture',
    title: 'How the two halves talk',
    text: 'wlroots signals, Blood @export handlers, the Hub service and the flat State struct that connects them.',
    href: `${REPO}#how-the-two-halves-talk`,
  },
  {
    icon: 'layers',
    tag: 'layers.blood',
    title: 'Layer-shell surfaces',
    text: 'Stacking order, placement, exclusive zones, keyboard focus, popups and dismissal.',
    href: `${REPO}#layer-shell-surfaces-bars-launchers-wallpapers`,
  },
  {
    icon: 'x11',
    tag: 'bridge.c',
    title: 'XWayland',
    text: 'Lazy Xwayland startup, how X11 windows become ordinary tiled views, and what is not supported yet.',
    href: `${REPO}#xwayland-x11-apps`,
  },
  {
    icon: 'terminal',
    tag: 'build & run',
    title: 'Build and run',
    text: 'Dependencies, the headless launch recipe, virtual-pointer test clients and the lint config.',
    href: `${REPO}#build-and-run`,
  },
  {
    icon: 'check',
    tag: 'verification',
    title: 'What was verified',
    text: 'The live checklist — every path was exercised on a headless output and captured with grim.',
    href: `${REPO}#what-was-verified`,
  },
  {
    icon: 'alert',
    tag: 'limits',
    title: 'Not done yet',
    text: 'Popup, layer-shell, maximize and XWayland limits, and the big Hyprland features still open.',
    href: `${REPO}#not-done-yet-honest-limits`,
  },
]

export const keymapDocUrl = `${REPO}#keys-super--logo-matched-by-xkb-keysym-like-hyprlands-bind--super-key-action`

export const limits = [
  'No animations, touchpad settings or idle/session-lock yet; multi-output is a headless canvas of configured monitors',
  'A single output, assumed at (0, 0) by the bridge',
  'No idle or session-lock handling',
  'Up to 32 tracked popups; nested chains are placed relative to the top-level parent',
  'No keyboard-grabbing override-redirect focus (rofi-style), and X11 popups are not in the Blood popup policy',
  'No per-device input settings; config errors are only counted, not reported with line numbers',
] as const

export const requirements: { label: string; value: string; code?: boolean; href?: string }[] = [
  { label: 'System', value: 'Linux with DRM + libinput, or the headless backend' },
  { label: 'Compiler', value: 'clang-16', code: true },
  { label: 'Compositor', value: 'wlroots 0.15 — the Debian/Ubuntu package, or 0.15.1 built from source elsewhere' },
  { label: 'Protocols', value: 'wayland-protocols and wayland-scanner' },
  { label: 'Language', value: 'The Blood toolchain on your PATH', href: BLOOD_URL },
  { label: 'Config', value: 'Plain key = value file, parsed in Blood — no Lua dependency', code: false },
]

export const optionalTools = [
  'foot',
  'waybar',
  'wofi',
  'swaybg',
  'wayland-utils',
  'grim',
  'wtype',
  'xwayland',
  'x11-apps',
  'x11-utils',
]

export const installBlocks: { n: string; title: string; note: string; code: string }[] = [
  {
    n: '01',
    title: 'Dependencies',
    note: 'Debian / Ubuntu · wlroots 0.15',
    code: `sudo apt-get install -y clang-16 libwlroots-dev libwayland-dev libxkbcommon-dev \\
    wayland-protocols libdrm-dev libpixman-1-dev`,
  },
  {
    n: '02',
    title: 'Get the source',
    note: 'GitHub · main branch',
    code: `git clone https://github.com/code-smith404/Hyperblood.git
cd Hyperblood`,
  },
  {
    n: '03',
    title: 'Build',
    note: 'Blood toolchain on PATH',
    code: `export BLOOD_CC=clang-16
./proto/gen.sh          # once; needs wayland-scanner + wayland-protocols
blood test              # 44 cases: layout, keys, config, workspaces, layers, popups
blood check && blood lint
blood build             # produces ./hyprblood`,
  },
  {
    n: '04',
    title: 'Run',
    note: 'Real hardware · DRM + libinput',
    code: `./hyprblood`,
  },
]

// ── Quick install ──────────────────────────────────────────────────────────

export const quickInstallBlock = `curl -fsSL https://raw.githubusercontent.com/code-smith404/Hyperblood/main/install.sh | sh`

export const quickInstallScriptUrl = `${REPO}/blob/main/install.sh`

export const quickInstallFlags: { flag: string; text: string }[] = [
  { flag: '--prefix DIR', text: 'install under DIR (default ~/.local, /usr/local as root)' },
  { flag: '--ref REF', text: 'branch or tag to build (default main)' },
  { flag: '--no-deps', text: 'skip system packages' },
  { flag: '--no-optional', text: 'skip swaybg, waybar, wofi, foot' },
  { flag: '--build-wlroots', text: 'always build wlroots 0.15.1 into the bundle' },
]

export const quickInstallNotes = [
  'Installs to ~/.local/opt/hyperblood (binary + defaults/) with a ~/.local/bin/hyprblood symlink',
  'Debian/Ubuntu use the system wlroots 0.15 (apt-get, tested on Debian 12)',
  'Arch and Fedora ship newer wlroots, so the installer builds wlroots 0.15.1 from source into the bundle (~1 min) and wraps the launcher to load it; the pacman/dnf package lists were not exercised on real Arch/Fedora',
  'Installs the Blood 0.0.28 toolchain into ~/.blood when blood is not on PATH; needs sudo for the packages',
  'Flags after the pipe: curl … | sh -s -- --no-deps',
] as const

export const windowBlock = `WLR_BACKENDS=x11 hyprblood
# or, from a checkout: WLR_BACKENDS=x11 ./hyprblood`

export const windowNotes = [
  'Opens HyperBlood as a resizable 1024×768 window on your current desktop — no logout, no TTY',
  'Needs XWayland: most Wayland desktops already set DISPLAY; otherwise run Xwayland :1 & and use DISPLAY=:1',
  'Click the window for keyboard focus; your host desktop keeps its own shortcuts, so some SUPER combinations may not reach HyperBlood',
  'Bar, wallpaper, launcher and tiling work inside the window; real monitors, touchpad and lid (DRM + libinput) need a TTY session',
] as const

export const headlessBlock = `export XDG_RUNTIME_DIR=/tmp/xdg && mkdir -p $XDG_RUNTIME_DIR && chmod 700 $XDG_RUNTIME_DIR
WLR_BACKENDS=headless WLR_RENDERER=pixman WLR_HEADLESS_OUTPUTS=1 ./hyprblood &
export WAYLAND_DISPLAY=wayland-0
swaybg -c '#1d3557' &   # wallpaper
foot &                  # any xdg-shell client tiles automatically
grim /tmp/shot.png      # wlr-screencopy works`

// ── Configuration guide ────────────────────────────────────────────────────

export const configPaths = [
  {
    n: '1',
    path: '$HYPRBLOOD_CONFIG',
    note: 'A path to any file, read as the plain key = value format.',
  },
  {
    n: '2',
    path: '$XDG_CONFIG_HOME/hyprblood/config',
    note: 'Read at startup and on reload. Defaults to ~/.config when XDG_CONFIG_HOME is unset.',
  },
] as const

export const configPlainBlock = `# ~/.config/hyprblood/config — plain key = value
# The lookup order above applies; # starts a whole-line comment.
gaps = 10                       # 0..64 px around tiled windows
kb_layout = us                  # xkb layout, variant and options
kb_variant = intl
kb_options = ctrl:nocaps
kb_repeat = 40 300              # repeat rate (keys/s), delay (ms)

exec-once = foot -e htop        # run once at session start (max 8)
exec-once = swaybg -i /wall.png

# bind = MODS, KEY, ACTION [arg]   (up to 64 bindings)
bind = SUPER, Return, spawn foot
bind = SUPER, D, spawn sh "$HYPRBLOOD_DEFAULTS/wofi.sh"
bind = SUPER, T, spawn foot -e htop
bind = SUPER, Q, close
bind = SUPER SHIFT, Q, quit
bind = SUPER, J, focus next
bind = SUPER SHIFT, J, swap next
bind = SUPER, F, fullscreen
bind = SUPER, V, float
bind = SUPER, 1, workspace 1
bind = SUPER SHIFT, 1, movetoworkspace 1
bind = SUPER SHIFT, R, reload
bind = ALT, Tab, focus next`

export const configStartBlock = `# the complete default keymap, plain key = value
mkdir -p ~/.config/hyprblood
cp defaults/config ~/.config/hyprblood/config

# optional terminal themes the screenshots use
cp defaults/foot/foot.ini ~/.config/foot/
cp defaults/fastfetch/config.jsonc ~/.config/fastfetch/

# the launcher already loads defaults/wofi on its own;
# copy it only if you want to override it
cp defaults/wofi/config defaults/wofi/style.css ~/.config/wofi/`

export const configActions: { action: string; text: string }[] = [
  { action: 'spawn <sh command>', text: 'Run a shell command through sh -c' },
  { action: 'close', text: 'Close the focused window — or the layer holding the keyboard' },
  { action: 'quit', text: 'Send every layer surface closed, then exit' },
  { action: 'focus next | prev', text: 'Move focus to the next / previous window' },
  { action: 'swap next | prev', text: 'Swap the focused window with its neighbour in the stack' },
  { action: 'fullscreen', text: 'Toggle fullscreen on the focused window' },
  { action: 'float', text: 'Toggle floating, keeping the current geometry' },
  { action: 'workspace 1..9', text: 'Switch to that workspace, refocusing the window you had focused there last' },
  { action: 'movetoworkspace 1..9', text: 'Move the focused window there and follow it' },
  { action: 'reload', text: 'Re-read the config and re-apply bindings, gaps and keyboard' },
]

export const configNotes: { title: string; text: string }[] = [
  {
    title: 'The default look is a fallback',
    text: 'With no config file hyprblood uses the built-in keymap and starts its own bar and wallpaper from defaults/. The moment a config file exists it replaces the whole keymap and takes over the session, so add exec-once lines if you still want a bar, wallpaper or terminal.',
  },
  {
    title: 'Keys and modifiers',
    text: 'Modifiers are SUPER / LOGO / WIN, SHIFT, CTRL / CONTROL and ALT, separated by spaces, + or _; at least one is required and they must match exactly. Keys are one character or names such as Return, Escape, Tab, Space, Backspace, Delete, Home, End, Prior, Next, Left, Up, Right, Down, Insert, Print, Menu and F1…F12. A later bind for the same modifiers and key replaces the earlier one.',
  },
  {
    title: 'Reloading',
    text: 'SUPER + Shift + R (if bound), kill -HUP <pid> or kill -USR2 <pid> re-read the file, re-apply bindings, gaps and keyboard settings and re-tile the current workspace. A missing file keeps the current settings.',
  },
  {
    title: 'The launcher theme',
    text: 'hyprblood exports HYPRBLOOD_DEFAULTS (the defaults/ folder next to the binary) to everything it spawns. The default SUPER+D runs sh "$HYPRBLOOD_DEFAULTS/wofi.sh", which opens wofi --show drun with defaults/wofi/config and style.css unless you already have your own wofi config or style in ~/.config/wofi — those always win.',
  },
  {
    title: 'What happens to bad lines',
    text: 'Unknown or malformed lines are skipped and counted without dropping the rest of the file. A missing or unreadable file keeps the current settings on reload, and a first start with no file uses the built-in defaults.',
  },
  {
    title: 'Lua config still works',
    text: 'Lua 5.4 itself was removed, but a pure-Blood Lua subset parses config.lua scripts again: comments, local, numeric for loops, tostring, .., os.getenv, kb_repeat tables, bind (both forms), exec_once and the config globals. Point HYPRBLOOD_CONFIG or the config argument at a .lua file, or write the same keys as plain key = value lines. Window rules, outputs and xkb settings are covered by the subset too: window_rule(...), windowrule(...), output(...) and true/false booleans.',
  },
]

export const configDocsUrl = `${REPO}#configuration`

export const repoFiles = [
  'layout.blood',
  'layers.blood',
  'popups.blood',
  'compositor.blood',
  'main.blood',
  'tests.blood',
  'bridge.c',
  'native/',
  'proto/gen.sh',
  'tools/',
] as const
