import type { Metadata } from 'next'
import { LegalPage } from '@/components/legal/LegalPage'
import { siteConfig } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Gizlilik Politikası ve KVKK Aydınlatma Metni',
  description:
    'Aksipal QR Menü gizlilik politikası ve KVKK kapsamında aydınlatma metni — kişisel verilerinizin nasıl işlendiği ve haklarınız.',
  alternates: { canonical: '/gizlilik-politikasi' },
}

export default function GizlilikPolitikasiPage() {
  return (
    <LegalPage
      title="Gizlilik Politikası ve KVKK Aydınlatma Metni"
      updated="17 Haziran 2026"
      intro="6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) kapsamında, veri sorumlusu sıfatıyla kişisel verilerinizi aşağıda açıklanan şekilde işliyoruz. Bu metin, KVKK m.10 ve Aydınlatma Yükümlülüğü Tebliği uyarınca hazırlanmıştır."
    >
      <h2>1. Veri Sorumlusunun Kimliği</h2>
      <p>
        Veri Sorumlusu: <strong>[Ticari unvan]</strong>, [adres]. İletişim:{' '}
        <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>. [Varsa
        VERBİS numarası / temsilci bilgileri.]
      </p>

      <h2>2. İşlenen Kişisel Veriler</h2>
      <ul>
        <li>
          <strong>İşletme sahipleri:</strong> Google hesabı ile oturum açma yoluyla elde
          edilen ad-soyad, e-posta adresi, profil bilgisi; oturum ve log kayıtları.
        </li>
        <li>
          <strong>Menü ziyaretçileri:</strong> Giriş gerektirmez. Yalnızca çerez
          tercihinize bağlı olarak anonim analitik veriler işlenebilir.
        </li>
      </ul>

      <h2>3. Kişisel Verilerin İşlenme Amaçları</h2>
      <ul>
        <li>Hesabınızın oluşturulması ve kimliğinizin doğrulanması,</li>
        <li>QR menü hizmetinin sunulması ve sürdürülmesi,</li>
        <li>Güvenliğin sağlanması ve kötüye kullanımın önlenmesi,</li>
        <li>Sizinle iletişim kurulması,</li>
        <li>(Açık rıza vermeniz hâlinde) hizmetin analiz edilip iyileştirilmesi.</li>
      </ul>

      <h2>4. İşlemenin Hukuki Sebepleri (KVKK m.5)</h2>
      <p>
        Verileriniz; sözleşmenin kurulması veya ifası için gerekli olması (m.5/2-c), veri
        sorumlusunun meşru menfaati (m.5/2-f) ve hukuki yükümlülüğün yerine getirilmesi
        (m.5/2-ç) hukuki sebeplerine dayanılarak işlenir. Açık rıza gerektiren çerez ve
        aktarım işlemleri yalnızca <strong>açık rızanıza (m.5/1)</strong> dayanılarak
        gerçekleştirilir.
      </p>

      <h2>5. Kişisel Verilerin Aktarılması ve Yurt Dışı Aktarım (m.8–9)</h2>
      <p>
        Verileriniz; barındırma ve kimlik doğrulama hizmeti aldığımız tedarikçiler (ör.
        Google) aracılığıyla işlenmekte ve bu kapsamda yurt dışına aktarılabilmektedir.
        Yurt dışı aktarımlar KVKK m.9 uyarınca [açık rızanıza / uygun güvencelere
        (standart sözleşme)] dayanılarak yapılır.
      </p>

      <h2>6. Kişisel Veri Toplama Yöntemi</h2>
      <p>
        Verileriniz; Google ile oturum açma, web formları ve çerezler aracılığıyla
        elektronik ortamda toplanır.
      </p>

      <h2>7. Saklama Süreleri</h2>
      <p>
        Verileriniz, hesabınız aktif olduğu sürece ve ilgili mevzuatın öngördüğü süreler
        boyunca saklanır. Hesabınızı kapattığınızda, kişisel verileriniz [X gün] içinde
        silinir, yok edilir veya anonim hâle getirilir.
      </p>

      <h2>8. İlgili Kişinin Hakları (KVKK m.11)</h2>
      <p>Herkes, veri sorumlusuna başvurarak aşağıdaki haklara sahiptir:</p>
      <ul>
        <li>Kişisel verisinin işlenip işlenmediğini öğrenme,</li>
        <li>İşlenmişse buna ilişkin bilgi talep etme,</li>
        <li>İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme,</li>
        <li>Yurt içinde/yurt dışında aktarıldığı üçüncü kişileri bilme,</li>
        <li>Eksik veya yanlış işlenmişse düzeltilmesini isteme,</li>
        <li>Silinmesini veya yok edilmesini isteme,</li>
        <li>Düzeltme/silme işlemlerinin aktarıldığı kişilere bildirilmesini isteme,</li>
        <li>
          Münhasıran otomatik sistemlerle analiz sonucu aleyhe bir sonucun ortaya
          çıkmasına itiraz etme,
        </li>
        <li>
          Kanuna aykırı işleme sebebiyle zarara uğraması hâlinde zararın giderilmesini
          talep etme.
        </li>
      </ul>

      <h2>9. Haklarınızı Nasıl Kullanırsınız?</h2>
      <p>
        Taleplerinizi, Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ uyarınca
        yazılı olarak veya{' '}
        <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a> adresine
        ileterek kullanabilirsiniz. Başvurularınız en geç <strong>30 gün</strong> içinde
        sonuçlandırılır.
      </p>

      <h2>10. Veri Güvenliği</h2>
      <p>
        Kişisel verilerinizin güvenliği için uygun teknik ve idari tedbirleri (erişim
        kontrolü, şifreleme, güncel altyapı vb.) alıyoruz.
      </p>

      <h2>11. Çerezler</h2>
      <p>
        Çerez kullanımına ilişkin ayrıntılar için{' '}
        <a href="/cerez-politikasi">Çerez Politikası</a>’nı inceleyebilirsiniz.
      </p>
    </LegalPage>
  )
}
