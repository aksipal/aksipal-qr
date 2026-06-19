import type { Metadata } from 'next'
import { LegalPage } from '@/components/legal/LegalPage'
import { siteConfig } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Çerez Politikası',
  description:
    'Aksipal QR Menü çerez politikası — hangi çerezleri neden kullandığımız ve tercihlerinizi nasıl yönetebileceğiniz.',
  alternates: { canonical: '/cerez-politikasi' },
}

export default function CerezPolitikasiPage() {
  return (
    <LegalPage
      title="Çerez Politikası"
      updated="17 Haziran 2026"
      intro="Bu Çerez Politikası, Aksipal QR Menü (“Platform”, “biz”) tarafından işletilen aksipal-qr.com ve alt sayfalarında çerezlerin nasıl kullanıldığını açıklar. KVKK ve Kişisel Verileri Koruma Kurulu’nun Çerez Uygulamaları Hakkında Rehberi ile uyumlu olarak hazırlanmıştır."
    >
      <h2>1. Çerez Nedir?</h2>
      <p>
        Çerezler, bir web sitesini ziyaret ettiğinizde cihazınıza (bilgisayar, telefon,
        tablet) kaydedilen küçük metin dosyalarıdır. Sitenin düzgün çalışmasını,
        tercihlerinizin hatırlanmasını ve kullanım istatistiklerinin ölçülmesini sağlarlar.
      </p>

      <h2>2. Hangi Tür Çerezleri Kullanıyoruz?</h2>
      <h3>Zorunlu / Gerekli Çerezler</h3>
      <p>
        Platformun çalışması için gereklidir; oturum yönetimi, güvenlik ve çerez
        tercihinizin saklanması gibi temel işlevleri sağlar. Bu çerezler{' '}
        <strong>açık rıza gerektirmez</strong> ve kapatılamaz.
      </p>
      <h3>İşlevsel Çerezler</h3>
      <p>
        Dil ve tema tercihiniz gibi ayarları hatırlayarak deneyiminizi iyileştirir.
        Yalnızca açık rızanızla çalışır.
      </p>
      <h3>Analitik / Performans Çerezleri</h3>
      <p>
        Platformun nasıl kullanıldığını anonim olarak ölçmemize yardımcı olur. Yalnızca
        açık rızanızla çalışır ve siz onay vermeden yüklenmez.
      </p>

      <h2>3. Kullandığımız Çerezlerin Listesi</h2>
      <table>
        <thead>
          <tr>
            <th>Çerez</th>
            <th>Sağlayıcı</th>
            <th>Amaç</th>
            <th>Süre</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>aksipal_cookie_consent</td>
            <td>1. taraf</td>
            <td>Çerez tercihlerinizi saklar (Zorunlu)</td>
            <td>12 ay</td>
          </tr>
          <tr>
            <td>[oturum çerezi]</td>
            <td>1. taraf</td>
            <td>Oturum ve güvenlik (Zorunlu)</td>
            <td>Oturum süresi</td>
          </tr>
          <tr>
            <td>[analitik çerez]</td>
            <td>[Analitik sağlayıcı]</td>
            <td>Anonim kullanım ölçümü (Analitik)</td>
            <td>[süre]</td>
          </tr>
        </tbody>
      </table>

      <h2>4. Üçüncü Taraf Çerezleri ve Yurt Dışı Aktarım</h2>
      <p>
        Google ile oturum açma veya analitik araçların kullanımı, ilgili çerezler
        aracılığıyla kişisel verilerinizin yurt dışına aktarılmasına yol açabilir. Bu
        aktarımlar KVKK m.9 kapsamında değerlendirilir. Ayrıntılar için{' '}
        <a href="/gizlilik-politikasi">Gizlilik Politikası ve KVKK Aydınlatma Metni</a>’ni
        inceleyebilirsiniz.
      </p>

      <h2>5. Çerez Tercihlerinizi Nasıl Yönetirsiniz?</h2>
      <p>
        Site genelinde her sayfanın altında yer alan{' '}
        <strong>“Çerez Ayarları”</strong> bağlantısına tıklayarak çerez tercih panelini
        istediğiniz an yeniden açabilir, kategori bazında onayınızı verebilir veya geri
        alabilirsiniz. Zorunlu olmayan çerezler varsayılan olarak kapalıdır. Ayrıca
        tarayıcınızın ayarlarından da çerezleri yönetebilirsiniz.
      </p>

      <h2>6. Açık Rızanın Geri Alınması</h2>
      <p>
        Verdiğiniz açık rızayı, vermeniz kadar kolay bir şekilde geri alabilirsiniz.
        Tercihinizi güncellediğinizde, ilgili çerezler durdurulur.
      </p>

      <h2>7. Değişiklikler</h2>
      <p>
        Bu politikayı zaman zaman güncelleyebiliriz. Önemli değişikliklerde çerez bildirimi
        yeniden gösterilir. Güncel sürüm her zaman bu sayfada yayımlanır.
      </p>

      <h2>8. İletişim</h2>
      <p>
        Sorularınız için: <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>
        {' '}— Veri Sorumlusu: [Ticari unvan], [adres].
      </p>
    </LegalPage>
  )
}
