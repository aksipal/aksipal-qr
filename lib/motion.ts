import type { Variants, Transition } from 'framer-motion'

/** Premium "yerleşme" hisli easing eğrileri. */
export const ease = {
  out: [0.22, 1, 0.36, 1] as [number, number, number, number],
  soft: [0.33, 1, 0.68, 1] as [number, number, number, number],
  inOut: [0.65, 0, 0.35, 1] as [number, number, number, number],
}

export const springSoft: Transition = {
  type: 'spring',
  stiffness: 380,
  damping: 32,
}

/** Kademeli (stagger) liste konteyneri. */
export const listStagger: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.05, delayChildren: 0.08 },
  },
}

/** Stagger içindeki tek öğe. */
export const listItem: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: ease.out },
  },
}

/** Basit yukarı-belirme. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: ease.out } },
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.4, ease: ease.out } },
}

/**
 * prefers-reduced-motion açıkken transform tabanlı varyantları
 * yalnızca opaklığa indirger.
 */
export function reduceVariants(v: Variants, reduce: boolean): Variants {
  if (!reduce) return v
  const strip = (obj: unknown) => {
    if (!obj || typeof obj !== 'object') return obj
    const { y, x, scale, transition, ...rest } = obj as Record<string, unknown>
    void y
    void x
    void scale
    return { ...rest, transition: { duration: 0.2 } }
  }
  return {
    hidden: strip(v.hidden) as Variants['hidden'],
    show: strip(v.show) as Variants['show'],
  }
}
