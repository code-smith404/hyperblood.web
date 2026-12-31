import type { ReactNode } from 'react'

export function SectionHead({
  index,
  label,
  title,
  text,
  align = 'left',
}: {
  index: string
  label: string
  title: ReactNode
  text: string
  align?: 'left' | 'center'
}) {
  const centered = align === 'center'
  return (
    <div className={centered ? 'mx-auto max-w-2xl text-center' : 'max-w-3xl'}>
      <p className={`eyebrow ${centered ? 'justify-center' : ''}`}>
        <span className="text-accent/90">{index}</span>
        <span aria-hidden="true" className="h-px w-5 bg-line-strong" />
        <span className="text-muted">{label}</span>
      </p>
      <h2 className="mt-5 font-display text-[clamp(1.95rem,3.7vw,2.9rem)] leading-[1.06] font-bold tracking-[-0.035em] text-ink">
        {title}
      </h2>
      <p className="mt-4 max-w-[62ch] text-[15.5px] leading-[1.75] text-muted sm:text-base">{text}</p>
    </div>
  )
}
