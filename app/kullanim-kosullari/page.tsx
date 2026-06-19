import type { Metadata } from 'next'
import { LegalPage } from '@/components/legal/LegalPage'

export const metadata: Metadata = {
  title: 'Kullanım Koşulları',
  description:
    'Aksipal QR Menü kullanım koşulları — hizmetin kapsamı, kullanıcı yükümlülükleri ve sorumluluk sınırları.',
  alternates: { canonical: '/kullanim-kosullari' },
}

export default function KullanimKosullariPage() {
  return (
    <LegalPage
      title="Kullanım Koşulları"
      updated="17 Haziran 2026"
      intro="Aksipal QR Menü’yü (“Platform”) kullanarak aşağıdaki koşulları kabul etmiş olursunuz. Lütfen dikkatlice okuyunuz."
    >
      <h2>1. Taraflar ve Tanımlar</h2>
      <p>
        Bu koşullar; Platform’u işleten <strong>[Ticari unvan]</strong> (“biz”) ile
        Platform’u kullanan işletme sahipleri ve ziyaretçiler (“kullanıcı”) arasındaki
        ilişkiyi düzenler.
      </p>

      <h2>2. Hizmetin Kapsamı</h2>
      <p>
        Platform, işletmelerin dijital QR menü oluşturmasına ve yayımlamasına olanak tanıyan
        ücretsiz bir hizmettir. İşletme sahibi menüsünü oluşturur, kalıcı bir bağlantı ve QR
        kod alır.
      </p>

      <h2>3. Üyelik ve Hesap</h2>
      <p>
        Hesap oluşturmak için Google ile oturum açmanız gerekir. Hesabınızın güvenliğinden
        ve hesabınız altında gerçekleştirilen işlemlerden siz sorumlusunuz.
      </p>

      <h2>4. Kullanıcı Yükümlülükleri</h2>
      <ul>
        <li>Menü içeriğinin (ürün, fiyat, açıklama) doğruluğundan kullanıcı sorumludur.</li>
        <li>İçeriğin yürürlükteki mevzuata ve üçüncü kişi haklarına uygun olması gerekir.</li>
        <li>Yanıltıcı, yasa dışı veya başkalarının haklarını ihlal eden içerik yüklenemez.</li>
      </ul>

      <h2>5. Yasaklı Kullanımlar</h2>
      <p>
        Platform’u; hizmeti kötüye kullanmak, güvenliğini tehlikeye atmak, izinsiz erişim
        sağlamak veya yasa dışı amaçlarla kullanmak yasaktır.
      </p>

      <h2>6. Fikri Mülkiyet</h2>
      <p>
        Platform’un tasarımı, kodu, markası ve “Aksipal” adı bize aittir. İşletmelerin
        yüklediği menü içerikleri ilgili işletmeye aittir; bu içeriği yayımlama hakkını bize
        tanımış sayılırlar.
      </p>

      <h2>7. İçerik Sorumluluğu</h2>
      <p>
        Menülerde yer alan bilgilerden (fiyat, alerjen, içerik vb.) yalnızca ilgili işletme
        sorumludur. Platform, bu içeriklerin doğruluğunu garanti etmez.
      </p>

      <h2>8. Hizmet Sürekliliği ve Sorumluluğun Sınırlandırılması</h2>
      <p>
        Hizmet “olduğu gibi” sunulur. Kesintisiz veya hatasız çalışacağını taahhüt etmeyiz.
        Mevzuatın izin verdiği ölçüde, dolaylı zararlardan sorumlu değiliz.
      </p>

      <h2>9. Ücretlendirme</h2>
      <p>
        Platform şu anda ücretsizdir. Karşılığında menülerin altında ince bir “Aksipal ile
        hazırlandı” imzası yer alır. Gelecekte ücretlendirme veya özellik değişikliği yapma
        hakkımız saklıdır; bu durumda önceden bilgilendirme yapılır.
      </p>

      <h2>10. Fesih ve Hesap Kapatma</h2>
      <p>
        Dilediğiniz zaman hesabınızı kapatabilirsiniz. Koşulların ihlali hâlinde hesabınızı
        askıya alma veya kapatma hakkımız saklıdır.
      </p>

      <h2>11. Sözleşme Değişiklikleri</h2>
      <p>
        Bu koşulları güncelleyebiliriz. Güncel sürüm bu sayfada yayımlanır; kullanmaya devam
        etmeniz değişiklikleri kabul ettiğiniz anlamına gelir.
      </p>

      <h2>12. Uygulanacak Hukuk ve Yetkili Mahkeme</h2>
      <p>
        Bu koşullara Türkiye Cumhuriyeti hukuku uygulanır. Uyuşmazlıklarda [il] Mahkemeleri
        ve İcra Daireleri yetkilidir.
      </p>
    </LegalPage>
  )
}
