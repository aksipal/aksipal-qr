'use client'

import { useState } from 'react'
import { useFormState, useFormStatus } from 'react-dom'
import { Loader2, AlertCircle, Mail, Lock, User } from 'lucide-react'
import {
  googleSignIn,
  emailSignInAction,
  signUpAction,
  type AuthFormState,
} from '@/lib/auth-actions'
import { cn } from '@/lib/cn'

const initial: AuthFormState = {}

export function SignInForm({ hasGoogle }: { hasGoogle: boolean }) {
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [loginState, loginAction] = useFormState(emailSignInAction, initial)
  const [signupState, signupAction] = useFormState(signUpAction, initial)

  const error = mode === 'login' ? loginState.error : signupState.error

  return (
    <div className="w-full">
      <h1 className="font-display text-[26px] font-medium tracking-[-0.015em] text-ink">
        {mode === 'login' ? 'Tekrar hoş geldin' : 'Hesap oluştur'}
      </h1>
      <p className="mt-1.5 text-[14px] leading-relaxed text-muted">
        Menünü oluşturmak ve yönetmek için {mode === 'login' ? 'giriş yap' : 'kayıt ol'}.
      </p>

      {hasGoogle && (
        <>
          <form action={googleSignIn} className="mt-6">
            <GoogleButton />
          </form>
          <div className="my-5 flex items-center gap-3">
            <span className="h-px flex-1 bg-border" />
            <span className="text-[12px] text-muted/70">veya e-posta ile</span>
            <span className="h-px flex-1 bg-border" />
          </div>
        </>
      )}

      <form
        action={mode === 'login' ? loginAction : signupAction}
        className={cn('space-y-3', !hasGoogle && 'mt-6')}
      >
        {mode === 'signup' && (
          <Field
            icon={<User className="h-4 w-4" />}
            name="name"
            type="text"
            placeholder="Adın"
            autoComplete="name"
            required
          />
        )}
        <Field
          icon={<Mail className="h-4 w-4" />}
          name="email"
          type="email"
          placeholder="ornek@eposta.com"
          autoComplete="email"
          required
        />
        <Field
          icon={<Lock className="h-4 w-4" />}
          name="password"
          type="password"
          placeholder={mode === 'signup' ? 'Şifre (en az 6 karakter)' : 'Şifre'}
          autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
          required
        />

        {error && (
          <p className="flex items-center gap-1.5 text-[12.5px] text-accent-2">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            {error}
          </p>
        )}

        <SubmitButton label={mode === 'login' ? 'Giriş yap' : 'Kayıt ol ve başla'} />
      </form>

      <p className="mt-5 text-center text-[13px] text-muted">
        {mode === 'login' ? 'Hesabın yok mu? ' : 'Zaten hesabın var mı? '}
        <button
          type="button"
          onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
          className="font-medium text-accent underline-offset-2 hover:underline"
        >
          {mode === 'login' ? 'Kayıt ol' : 'Giriş yap'}
        </button>
      </p>
    </div>
  )
}

function Field({
  icon,
  ...props
}: { icon: React.ReactNode } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="flex h-12 items-center rounded-sm border border-border bg-surface-2 pl-3.5 transition-colors focus-within:border-accent/40 focus-within:ring-2 focus-within:ring-accent/30">
      <span className="text-muted/70">{icon}</span>
      <input
        {...props}
        className="h-full min-w-0 flex-1 bg-transparent px-3 text-[15px] text-ink placeholder:text-muted/50 focus:outline-none"
      />
    </div>
  )
}

function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus()
  return (
    <button
      type="submit"
      disabled={pending}
      className="btn-gold flex h-12 w-full items-center justify-center gap-2 rounded-sm text-[15px] font-medium shadow-rim transition-all hover:brightness-105 disabled:pointer-events-none disabled:opacity-60"
    >
      {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : label}
    </button>
  )
}

function GoogleButton() {
  const { pending } = useFormStatus()
  return (
    <button
      type="submit"
      disabled={pending}
      className="flex h-12 w-full items-center justify-center gap-3 rounded-sm border border-border bg-surface-2 px-5 text-[15px] font-medium text-ink transition-all duration-200 hover:border-border-strong hover:bg-surface-3 active:scale-[0.98] disabled:opacity-60"
    >
      {pending ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
          <path fill="#FFC107" d="M43.6 20.5h-1.9V20H24v8h11.3c-1.6 4.7-6.1 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 8.2 29.3 6 24 6 14.1 6 6 14.1 6 24s8.1 18 18 18 18-8.1 18-18c0-1.2-.1-2.3-.4-3.5z" transform="scale(0.5)" />
          <path fill="#FF3D00" d="M8.3 14.7l6.6 4.8C16.6 15.8 19.9 14 24 14c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 8.2 29.3 6 24 6 16.3 6 9.7 10.3 8.3 14.7z" transform="scale(0.5)" />
          <path fill="#4CAF50" d="M24 42c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.1 33.1 26.7 34 24 34c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.6 37.6 16.2 42 24 42z" transform="scale(0.5)" />
          <path fill="#1976D2" d="M43.6 20.5H24v8h11.3c-.8 2.2-2.2 4.1-4.1 5.6l6.2 5.2C41.4 36.2 44 30.7 44 24c0-1.2-.1-2.3-.4-3.5z" transform="scale(0.5)" />
        </svg>
      )}
      Google ile devam et
    </button>
  )
}
