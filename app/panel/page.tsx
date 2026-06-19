import { isDbConfigured } from '@/lib/db'
import { isAuthConfigured } from '@/auth.config'
import { getOwnerId } from '@/lib/owner'
import { getMenuByOwnerId } from '@/lib/db/queries'
import { mavraMenu } from '@/lib/data'
import { PanelApp } from '@/components/panel/PanelApp'
import { Onboarding } from '@/components/panel/Onboarding'
import { siteConfig } from '@/lib/site'

// Panel her zaman kişiye özel ve taze — statik önbelleğe alınmaz.
export const dynamic = 'force-dynamic'

export default async function PanelPage() {
  // Demo modu: DB ya da Google girişi henüz yapılandırılmadıysa
  // Mavra örneğini salt-okunur göster (kaydetme devre dışı).
  if (!isDbConfigured || !isAuthConfigured) {
    return (
      <main id="icerik">
        <PanelApp initialMenu={mavraMenu} demo />
      </main>
    )
  }

  // Buraya geldiyse auth aktif — layout oturumu zaten doğruladı.
  const ownerId = await getOwnerId()
  if (!ownerId) return <Onboarding siteUrl={siteConfig.url} />

  const menu = await getMenuByOwnerId(ownerId)
  if (!menu) return <Onboarding siteUrl={siteConfig.url} />

  return (
    <main id="icerik">
      <PanelApp initialMenu={menu} />
    </main>
  )
}
