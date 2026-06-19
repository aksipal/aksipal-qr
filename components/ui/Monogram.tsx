import Image from 'next/image'
import { cn } from '@/lib/cn'

/** İşletme logosu — gerçek logo yoksa baş harften cam monogram üretir. */
export function Monogram({
  text,
  logoUrl,
  size = 56,
  className,
}: {
  text: string
  logoUrl?: string
  size?: number
  className?: string
}) {
  if (logoUrl) {
    return (
      <span
        className={cn(
          'relative inline-flex shrink-0 overflow-hidden rounded-full ring-1 ring-inset ring-ink/10',
          className,
        )}
        style={{ width: size, height: size }}
      >
        <Image src={logoUrl} alt="" fill sizes={`${size}px`} className="object-cover" />
      </span>
    )
  }

  return (
    <span
      aria-hidden
      className={cn(
        'glass relative inline-flex shrink-0 items-center justify-center rounded-full font-display font-medium text-accent ring-1 ring-inset ring-accent/25',
        className,
      )}
      style={{ width: size, height: size, fontSize: size * 0.42 }}
    >
      <span
        className="pointer-events-none absolute inset-0 rounded-full opacity-60"
        style={{
          background:
            'radial-gradient(60% 60% at 30% 25%, rgb(var(--accent) / 0.20), transparent 70%)',
        }}
      />
      <span className="relative">{text}</span>
    </span>
  )
}
