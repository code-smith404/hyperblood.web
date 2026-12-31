// Served from /public; the base is relative ('./') so the URL works from any path.
const LOGO_URL = `${import.meta.env.BASE_URL}logo.webp`

export function Logo({ size = 'md' }: { size?: 'md' | 'lg' }) {
  const box = size === 'lg' ? 'size-10 rounded-xl' : 'size-8 rounded-[9px]'
  return (
    <span
      aria-hidden="true"
      className={`relative block shrink-0 overflow-hidden bg-white shadow-[0_0_0_1px_rgba(255,255,255,0.16),0_8px_24px_-8px_rgba(220,38,38,0.75)] ${box}`}
    >
      <span
        className="absolute inset-0 bg-no-repeat"
        style={{ backgroundImage: `url(${LOGO_URL})`, backgroundSize: '160%', backgroundPosition: '50% 50%' }}
      />
    </span>
  )
}

export function Wordmark() {
  return (
    <span className="font-display text-[19px] leading-none font-bold tracking-[-0.035em] text-ink">
      HyperBlood<span className="text-accent">.</span>
    </span>
  )
}
