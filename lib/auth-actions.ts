'use server'

import { signIn, signOut } from '@/auth'

export async function googleSignIn() {
  await signIn('google', { redirectTo: '/panel' })
}

export async function doSignOut() {
  await signOut({ redirectTo: '/qr' })
}
