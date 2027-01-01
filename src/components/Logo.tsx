// The official mark, served from /public. It is the only logo asset in the
// project: every size below renders this file, never a copy or a redraw.
const LOGO_URL = `${import.meta.env.BASE_URL}logo.webp`

const BOX = {
  sm: 'size-7',
  md: 'size-8 sm:size-9',
  lg: 'size-11',
  hero: 'size-[84px] sm:size-[104px]',
} as const

export function Logo({
  size = 'md',
  alt = '',
  className = '',
}: {
  size?: keyof typeof BOX
  alt?: string
  className?: string
}) {
  return (
    <img
      src={LOGO_URL}
      alt={alt}
      aria-hidden={alt ? undefined : 'true'}
      width={512}
      height={512}
      decoding="async"
      draggable={false}
      className={`relative block shrink-0 object-contain select-none ${BOX[size]} ${className}`}
      style={{ filter: 'drop-shadow(0 6px 16px rgba(220,38,38,0.35))' }}
    />
  )
}

export function Wordmark() {
  return (
    <span className="font-display text-[19px] leading-none font-bold tracking-[-0.035em] text-ink">
      HyperBlood<span className="text-accent">.</span>
    </span>
  )
}
