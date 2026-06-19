import { redirect } from 'next/navigation'
import { isDbConfigured } from '@/lib/db'
import { isAuthConfigured } from '@/auth.config'
import { auth } from '@/auth'
import { getUserIdByEmail, getMenuByOwnerId } from '@/lib/db/queries'
import { mavraMenu } from '@/lib/data'
import { PanelApp } from '@/components/panel/PanelApp'
import { Onboarding } from '@/components/panel/Onboarding'
import { siteConfig } from '@/lib/site'

// Panel her zaman kişiye özel ve taze — statik önbelleğe alınmaz.
export const dynamic = 'force-dynamic'

export default async function PanelPage() {
  // Demo modu: DB ya da giriş hiç yapılandırılmadıysa Mavra'yı salt-okunur göster.
  if (!isDbConfigured || !isAuthConfigured) {
    return (
      <main id="icerik">
        <PanelApp initialMenu={mavraMenu} demo />
      </main>
    )
  }

  const session = await auth()
  const email = session?.user?.email
  if (!email) redirect('/giris')

  const user = { name: session.user?.name, email }
  const ownerId = await getUserIdByEmail(email)
  if (!ownerId) return <Onboarding siteUrl={siteConfig.url} />

  const menu = await getMenuByOwnerId(ownerId)
  if (!menu) return <Onboarding siteUrl={siteConfig.url} />

  return (
    <main id="icerik">
      <PanelApp initialMenu={menu} user={user} />
    </main>
  )
}
