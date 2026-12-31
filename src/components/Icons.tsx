import type { SVGProps } from 'react'

const paths = {
  layout: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M12.5 4v16M12.5 12.2H21" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12.5 9 5 9-5" />
    </>
  ),
  popup: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <rect x="9" y="11" width="9" height="7" rx="1" />
      <path d="m12 8 3 3" />
    </>
  ),
  code: <path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18" />,
  move: (
    <>
      <path d="M12 3v18M3 12h18" />
      <path d="m9 6 3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3" />
    </>
  ),
  x11: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="m8.5 9 7 6m0-6-7 6" />
    </>
  ),
  terminal: <path d="m5 6 5 6-5 6m8 0h6" />,
  github: (
    <path
      fill="currentColor"
      stroke="none"
      d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.55.1.76-.24.76-.53v-2.07c-3.1.67-3.75-1.32-3.75-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.7 1.15 1.7 1.15 1 .1 1.04 2.02 3.23 1.44.1-.73.39-1.22.71-1.5-2.47-.28-5.07-1.23-5.07-5.5 0-1.21.44-2.21 1.15-2.99-.12-.28-.5-1.41.11-2.94 0 0 .94-.3 3.05 1.14a10.62 10.62 0 0 1 5.55 0c2.12-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.66.12 2.94.71.78 1.14 1.78 1.14 2.99 0 4.28-2.6 5.22-5.08 5.49.4.35.75 1.01.75 2.04v2.57c0 .3.2.64.77.53A11.1 11.1 0 0 0 12 .9Z"
    />
  ),
  external: <path d="M6 18 18 6M8 6h10v10" />,
  chevronLeft: <path d="m14.5 5-7 7 7 7" />,
  chevronRight: <path d="m9.5 5 7 7-7 7" />,
  arrowUp: <path d="M12 20V5m-6 6 6-6 6 6" />,
  maximize: <path d="M4 9V5a1 1 0 0 1 1-1h4M20 9V5a1 1 0 0 0-1-1h-4M4 15v4a1 1 0 0 0 1 1h4M20 15v4a1 1 0 0 1-1 1h-4" />,
  star: (
    <path d="m12 3.6 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.8l5.9-.9L12 3.6Z" />
  ),
  spark: <path d="M12 3v4m0 10v4M3 12h4m10 0h4M5.6 5.6l2.8 2.8m7.2 7.2 2.8 2.8m0-12.8-2.8 2.8m-7.2 7.2-2.8 2.8" />,
  arrowRight: <path d="M4 12h15m-6-6 6 6-6 6" />,
  arrowDown: <path d="M12 4v15m-6-6 6 6 6-6" />,
  download: <path d="M12 3v12m-4-4 4 4 4-4M5 20h14" />,
  copy: (
    <>
      <rect x="8" y="8" width="12" height="12" rx="2" />
      <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  book: (
    <>
      <path d="M4 19.5V5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2Zm0 0A1.5 1.5 0 0 0 5.5 21H19v-3" />
      <path d="M8 7.5h7" />
    </>
  ),
  alert: (
    <>
      <path d="M12 3.5 2.8 19.5h18.4L12 3.5Z" />
      <path d="M12 10v4.3M12 17.2h.01" />
    </>
  ),
  branch: (
    <>
      <circle cx="6" cy="5.5" r="2.2" />
      <circle cx="6" cy="18.5" r="2.2" />
      <circle cx="18" cy="8" r="2.2" />
      <path d="M6 7.7v8.6M18 10.2c0 4-6 3.3-11.2 5.2" />
    </>
  ),
  issue: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
    </>
  ),
  scale: (
    <>
      <path d="M12 3v18M5 6h14M7 6l-3.5 7h7L7 6Zm10 0-3.5 7h7L17 6Z" />
      <path d="M9 21h6" />
    </>
  ),
} as const

export type IconName = keyof typeof paths

export function Icon({ name, className = '', ...rest }: { name: IconName } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
      {...rest}
    >
      {paths[name]}
    </svg>
  )
}
