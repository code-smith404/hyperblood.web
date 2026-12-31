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
  return (
    <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p className="eyebrow">
        <span className="text-[#8b8b94]">{index}</span>
        <span aria-hidden="true" className="h-px w-5 bg-[#3f3f46]" />
        {label}
      </p>
      <h2 className="mt-4 font-display text-[clamp(1.9rem,3.6vw,2.85rem)] leading-[1.08] font-bold tracking-[-0.035em] text-ink">
        {title}
      </h2>
      <p className="mt-4 text-[16px] leading-7 text-muted">{text}</p>
    </div>
  )
}
