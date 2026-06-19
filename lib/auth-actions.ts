'use server'

import { AuthError } from 'next-auth'
import { signIn, signOut } from '@/auth'

export type AuthFormState = { error?: string }

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function googleSignIn() {
  await signIn('google', { redirectTo: '/panel' })
}

export async function doSignOut() {
  await signOut({ redirectTo: '/qr' })
}

/** E-posta + şifre ile giriş. */
export async function emailSignInAction(
  _prev: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const email = String(formData.get('email') ?? '').toLowerCase().trim()
  const password = String(formData.get('password') ?? '')
  if (!EMAIL_RE.test(email) || password.length < 6) {
    return { error: 'E-posta veya şifre hatalı.' }
  }
  try {
    await signIn('credentials', { email, password, redirectTo: '/panel' })
    return {}
  } catch (error) {
    if (error instanceof AuthError) return { error: 'E-posta veya şifre hatalı.' }
    throw error // başarı = NEXT_REDIRECT, dışarı bırak
  }
}

/** E-posta + şifre ile kayıt + otomatik giriş. */
export async function signUpAction(
  _prev: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const name = String(formData.get('name') ?? '').trim().slice(0, 80)
  const email = String(formData.get('email') ?? '').toLowerCase().trim()
  const password = String(formData.get('password') ?? '')

  if (name.length < 2) return { error: 'Lütfen adınızı girin.' }
  if (!EMAIL_RE.test(email)) return { error: 'Geçerli bir e-posta girin.' }
  if (password.length < 6) return { error: 'Şifre en az 6 karakter olmalı.' }

  const bcrypt = (await import('bcryptjs')).default
  const passwordHash = await bcrypt.hash(password, 10)
  const { createUserWithPassword } = await import('@/lib/db/queries')
  const res = await createUserWithPassword({ email, name, passwordHash })
  if (!res.ok) {
    return {
      error:
        res.error === 'exists'
          ? 'Bu e-posta zaten kayıtlı — giriş yapın.'
          : 'Kayıt başarısız, tekrar deneyin.',
    }
  }

  try {
    await signIn('credentials', { email, password, redirectTo: '/panel' })
    return {}
  } catch (error) {
    if (error instanceof AuthError) return { error: 'Giriş yapılamadı, tekrar deneyin.' }
    throw error
  }
}
