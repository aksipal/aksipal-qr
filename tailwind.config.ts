import type { Config } from 'tailwindcss'

/**
 * Renkler CSS değişkenleri (boşlukla ayrılmış RGB kanalları) üzerinden tanımlanır.
 * Bu sayede hem `bg-accent/12` gibi opaklık modifikasyonları çalışır hem de
 * tema rengi çalışma zamanında --accent değişkeni değiştirilerek anında değişir.
 */
function withOpacity(variable: string) {
  return `rgb(var(${variable}) / <alpha-value>)`
}

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: withOpacity('--bg'),
        surface: {
          DEFAULT: withOpacity('--surface'),
          2: withOpacity('--surface-2'),
          3: withOpacity('--surface-3'),
        },
        border: {
          DEFAULT: withOpacity('--border'),
          strong: withOpacity('--border-strong'),
        },
        ink: withOpacity('--ink'),
        muted: withOpacity('--muted'),
        accent: {
          DEFAULT: withOpacity('--accent'),
          2: withOpacity('--accent-2'),
          hover: withOpacity('--accent-hover'),
          press: withOpacity('--accent-press'),
        },
        'on-accent': withOpacity('--on-accent'),
        success: withOpacity('--success'),
        soldout: withOpacity('--soldout'),
        danger: withOpacity('--accent-2'),
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        xs: '6px',
        sm: '10px',
        md: '14px',
        lg: '20px',
        xl: '28px',
      },
      maxWidth: {
        menu: '480px',
        'menu-wide': '680px',
        content: '1120px',
        panel: '1280px',
      },
      boxShadow: {
        card: '0 1px 0 0 rgba(245,239,228,.04) inset, 0 8px 24px -8px rgba(0,0,0,.55)',
        'card-hover':
          '0 1px 0 0 rgba(245,239,228,.06) inset, 0 16px 40px -12px rgba(0,0,0,.65)',
        pop: '0 24px 60px -16px rgba(0,0,0,.7)',
        glow: '0 0 0 1px rgba(var(--accent) / .25), 0 8px 32px -8px rgba(var(--accent) / .30)',
        rim: 'inset 0 1px 0 0 rgba(245,239,228,.05)',
      },
      letterSpacing: {
        label: '0.14em',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.22,1,0.36,1)',
        soft: 'cubic-bezier(0.33,1,0.68,1)',
        'in-out': 'cubic-bezier(0.65,0,0.35,1)',
      },
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
        'draw-underline': {
          from: { transform: 'scaleX(0)' },
          to: { transform: 'scaleX(1)' },
        },
      },
      animation: {
        'fade-up': 'fade-up .5s cubic-bezier(0.22,1,0.36,1) both',
        shimmer: 'shimmer 1.6s infinite',
      },
    },
  },
  plugins: [],
}

export default config
