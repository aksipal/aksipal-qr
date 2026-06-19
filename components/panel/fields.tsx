'use client'

import { cn } from '@/lib/cn'

export function FormField({
  label,
  hint,
  htmlFor,
  children,
  className,
}: {
  label?: string
  hint?: string
  htmlFor?: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn('space-y-1.5', className)}>
      {label && (
        <label
          htmlFor={htmlFor}
          className="block text-[12px] font-medium uppercase tracking-[0.04em] text-muted"
        >
          {label}
        </label>
      )}
      {children}
      {hint && <p className="text-[11.5px] text-muted/70">{hint}</p>}
    </div>
  )
}

const inputBase =
  'w-full rounded-sm border border-border bg-surface-2 px-3 py-2.5 text-[14px] text-ink placeholder:text-muted/60 transition-colors focus:border-accent/40 focus:outline-none focus:ring-2 focus:ring-accent/30'

export function TextInput({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(inputBase, className)} {...props} />
}

export function TextArea({
  className,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn(inputBase, 'min-h-[64px] resize-y', className)} {...props} />
}

export function PriceInput({
  value,
  onChange,
  symbol = '₺',
}: {
  value: number
  onChange: (v: number) => void
  symbol?: string
}) {
  return (
    <div className="relative">
      <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 font-mono text-[14px] text-muted">
        {symbol}
      </span>
      <input
        type="number"
        inputMode="numeric"
        min={0}
        value={value}
        onChange={(e) => onChange(Number(e.target.value) || 0)}
        className={cn(inputBase, 'pl-7 font-mono tabular')}
      />
    </div>
  )
}

export function PanelToggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean
  onChange: (v: boolean) => void
  label?: string
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200',
        checked ? 'bg-accent' : 'bg-surface-3 ring-1 ring-inset ring-border-strong',
      )}
    >
      <span
        className={cn(
          'inline-block h-[18px] w-[18px] transform rounded-full bg-bg shadow transition-transform duration-200',
          checked ? 'translate-x-[22px]' : 'translate-x-[3px]',
        )}
      />
    </button>
  )
}

export function IconButton({
  className,
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(
        'flex h-8 w-8 items-center justify-center rounded-sm border border-border bg-surface-2 text-muted transition-colors hover:border-border-strong hover:text-ink disabled:cursor-not-allowed disabled:opacity-40',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
