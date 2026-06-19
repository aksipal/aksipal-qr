import { Reveal } from './Reveal'
import { cn } from '@/lib/cn'

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
}: {
  eyebrow?: string
  title: React.ReactNode
  subtitle?: string
  align?: 'center' | 'left'
}) {
  return (
    <div
      className={cn(
        'max-w-2xl',
        align === 'center' ? 'mx-auto text-center' : 'text-left',
      )}
    >
      {eyebrow && (
        <Reveal>
          <span className="text-[12px] font-semibold uppercase tracking-label text-accent">
            {eyebrow}
          </span>
        </Reveal>
      )}
      <Reveal delay={0.05}>
        <h2 className="mt-3 font-display text-[30px] font-medium leading-[1.1] tracking-[-0.015em] text-ink [text-wrap:balance] sm:text-[40px]">
          {title}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.1}>
          <p className="mt-3 text-pretty text-[15.5px] leading-relaxed text-muted">
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  )
}
