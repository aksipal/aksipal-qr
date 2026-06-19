import Link from 'next/link'
import { cn } from '@/lib/cn'

/** Küçük QR-esinli glif — Aksipal logo işareti. */
export function BrandGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn('h-6 w-6', className)}
      fill="none"
      aria-hidden
    >
      <rect x="2" y="2" width="8" height="8" rx="2" className="stroke-accent" strokeWidth="1.8" />
      <rect x="14" y="2" width="8" height="8" rx="2" className="stroke-accent/55" strokeWidth="1.8" />
      <rect x="2" y="14" width="8" height="8" rx="2" className="stroke-accent/55" strokeWidth="1.8" />
      <rect x="5" y="5" width="2" height="2" rx="0.5" className="fill-accent" />
      <path d="M14 14h3v3M22 14v8h-8M22 19h-3" className="stroke-accent" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

/** Aksipal sözcük işareti (wordmark). */
export function BrandMark({
  href = '/qr',
  className,
}: {
  href?: string
  className?: string
}) {
  return (
    <Link
      href={href}
      className={cn(
        'group inline-flex items-center gap-2.5 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/55',
        className,
      )}
    >
      <BrandGlyph className="transition-transform duration-300 ease-out group-hover:rotate-3" />
      <span className="font-display text-[19px] font-medium tracking-tight text-ink">
        Aksipal
        <span className="text-accent"> Menü</span>
      </span>
    </Link>
  )
}
