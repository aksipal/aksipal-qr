import Image from 'next/image'
import { cn } from '@/lib/cn'
import { getCategoryIcon } from '@/lib/icons'

/**
 * Ürün görseli. Gerçek fotoğraf (item.image) varsa next/image ile gösterir,
 * yoksa tema renginde şık bir duotone placeholder + kategori ikonu üretir.
 * (Gerçek fotoğraflar Aşama 2'de panelden yüklenecek.)
 */
export function DishImage({
  src,
  alt,
  iconKey,
  className,
  rounded = 'rounded-md',
  priority = false,
  sizes,
}: {
  src?: string
  alt: string
  iconKey: string
  className?: string
  rounded?: string
  priority?: boolean
  sizes?: string
}) {
  const Icon = getCategoryIcon(iconKey)

  if (src) {
    return (
      <div className={cn('relative overflow-hidden', rounded, className)}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes ?? '120px'}
          priority={priority}
          className="object-cover"
        />
      </div>
    )
  }

  return (
    <div
      aria-hidden
      className={cn(
        'relative flex items-center justify-center overflow-hidden ring-1 ring-inset ring-ink/[0.07]',
        rounded,
        className,
      )}
      style={{
        backgroundImage:
          'radial-gradient(120% 100% at 20% 0%, rgb(var(--accent) / 0.22), transparent 55%), linear-gradient(150deg, rgb(var(--surface-3)), rgb(var(--surface-2)))',
      }}
    >
      <Icon className="relative h-1/3 w-1/3 text-accent/60" strokeWidth={1.4} />
    </div>
  )
}
