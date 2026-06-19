import { cn } from '@/lib/cn'

/** Sıcak gradyan-mesh ambians — içeriğin arkasında sabit, derinlik katar. */
export function MeshBackground({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn('pointer-events-none fixed inset-0 -z-10 mesh-bg', className)}
    />
  )
}
