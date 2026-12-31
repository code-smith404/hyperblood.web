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

export const shotUrl = (file: string) => `${import.meta.env.BASE_URL}screenshots/${file}`

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'Documentation', href: '#documentation' },
  { label: 'Installation', href: '#installation' },
  { label: 'Comments', href: '#comments' },
] as const

export const heroFacts = ['wlroots 0.15', 'Blood', 'XWayland', '43 blood tests'] as const

export const features: { icon: IconName; file: string; title: string; text: string }[] = [
  {
    icon: 'layout',
    file: 'layout.blood',
    title: 'Master-stack tiling',
    text: 'The first window takes the master slot on the left at full height; the rest stack in a column beside it with 6 px gaps. Floating windows keep their own geometry, and fullscreen covers the whole output.',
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

export const shots = [
  {
    id: 'tiling',
    label: 'Tiling',
    title: 'Master-stack tiling',
    file: 'headless-3-terminals.png',
    alt: 'Three foot terminals tiled on a dark desktop: a large master window on the left and two windows stacked on the right.',
    caption:
      'Three foot terminals on a headless output: window 0 is the master on the left at 3/5 of the usable width, the other two stack in a column on the right with 6 px gaps.',
  },
  {
    id: 'layers',
    label: 'Layer shell',
    title: 'Layer-shell bars',
    file: 'layers-bars.png',
    alt: 'Top and bottom bars shrink the tiled area, with a small corner overlay and a navy wallpaper behind.',
    caption:
      'Top and bottom bars claim exclusive zones before any window is placed; a corner overlay sits on the top layer and the wallpaper on the background layer.',
  },
  {
    id: 'launcher',
    label: 'Launcher',
    title: 'Exclusive-keyboard launcher',
    file: 'layers-launcher.png',
    alt: 'A centred launcher on the overlay layer above two tiled terminals.',
    caption:
      'A launcher on the overlay layer takes the keyboard while it is open, without disturbing the tiling underneath.',
  },
  {
    id: 'menu',
    label: 'Bar menu',
    title: 'Popups on bars',
    file: 'layers-popup.png',
    alt: 'A menu opening as an xdg popup below a button in the top bar, above the tiled terminals.',
    caption:
      'A bar menu opens as an xdg popup on the top layer, below its bar button and above the tiled windows.',
  },
  {
    id: 'window-popup',
    label: 'Window popup',
    title: 'Popups on windows',
    file: 'popup-window-flip.png',
    alt: 'A 200 by 140 orange popup flipped above a click point near the bottom edge of a teal application window.',
    caption:
      'A click at (1100, 650) near the bottom edge opens the 200×140 popup at (901, 511)–(1100, 650), fully on screen, and it keeps following the window when dragged.',
  },
  {
    id: 'x11',
    label: 'XWayland',
    title: 'X11 apps maximize',
    file: 'xwayland-maximized.png',
    alt: 'An X11 test window maximized to fill the area below a 30 pixel top bar.',
    caption:
      'An Xlib client asks for maximize through _NET_WM_STATE; the view fills the usable area at (0, 30)–(1279, 719) and unmaximizes back to its tile.',
  },
] as const

export const keymap: { keys: string[]; action: string }[] = [
  { keys: ['SUPER', 'Return'], action: 'Spawn a terminal (foot)' },
  { keys: ['SUPER', 'Q / C'], action: 'Close the focused window — or the layer holding the keyboard' },
  { keys: ['SUPER', 'J / K'], action: 'Focus the next / previous window' },
  { keys: ['SUPER', 'Shift', 'J / K'], action: 'Swap the focused window with the next / previous tiled window' },
  { keys: ['SUPER', 'F'], action: 'Toggle fullscreen' },
  { keys: ['SUPER', 'V'], action: 'Toggle floating' },
  { keys: ['SUPER', '1…9'], action: 'Switch to workspace 1…9' },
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
  'No animations, per-window rules, multi-output, touchpad settings or idle/session-lock yet',
  'A single output, assumed at (0, 0) by the bridge',
  'No idle or session-lock handling',
  'Up to 32 tracked popups; nested chains are placed relative to the top-level parent',
  'No keyboard-grabbing override-redirect focus (rofi-style), and X11 popups are not in the Blood popup policy',
  'No per-device input settings; config errors are only counted, not reported with line numbers',
] as const

export const requirements: { label: string; value: string; code?: boolean; href?: string }[] = [
  { label: 'System', value: 'Linux with DRM + libinput, or the headless backend' },
  { label: 'Compiler', value: 'clang-16', code: true },
  { label: 'Compositor', value: 'wlroots 0.15 (libwlroots-dev on Debian / Ubuntu)' },
  { label: 'Protocols', value: 'wayland-protocols and wayland-scanner' },
  { label: 'Language', value: 'The Blood toolchain on your PATH', href: BLOOD_URL },
]

export const optionalTools = ['foot', 'wayland-utils', 'grim', 'wtype', 'swaybg', 'xwayland', 'x11-apps', 'x11-utils']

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
blood test              # 43 cases: layout, keys, config, workspaces, layers, popups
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

export const headlessBlock = `export XDG_RUNTIME_DIR=/tmp/xdg && mkdir -p $XDG_RUNTIME_DIR && chmod 700 $XDG_RUNTIME_DIR
WLR_BACKENDS=headless WLR_RENDERER=pixman WLR_HEADLESS_OUTPUTS=1 ./hyprblood &
export WAYLAND_DISPLAY=wayland-0
swaybg -c '#1d3557' &   # wallpaper
foot &                  # any xdg-shell client tiles automatically
grim /tmp/shot.png      # wlr-screencopy works`

export const repoFiles = [
  'layout.blood',
  'layers.blood',
  'popups.blood',
  'compositor.blood',
  'main.blood',
  'tests.blood',
  'bridge.c',
  'proto/gen.sh',
  'tools/',
] as const
