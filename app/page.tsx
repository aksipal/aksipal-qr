import { redirect } from 'next/navigation'

/** Kök adres tanıtım sayfasına yönlendirir. */
export default function Home() {
  redirect('/qr')
}
