# Aksipal QR Menü

Restoran ve kafeler için **ücretsiz, sınırsız ve kalıcı** premium QR menü platformu —
Türkiye pazarına yönelik. İşletme Google ile giriş yapar, menüsünü oluşturur, kendine
özel kalıcı bir link (`/m/isletme-adi`) ve QR kod alır. **QR bir kez basılır, yıllarca
değişmez** — içerik panelden güncellenir.

> **Fark:** En kritik fark görsel kalite. Mobil öncelikli, sinema gibi akan, premium bir
> menü deneyimi — müşteride "bu ücretli olmalı" hissi yaratır.

Canlı örnek menü: **`/m/mavra`** · Tanıtım: **`/qr`** · Panel: **`/panel`**

---

## ⚡ Hızlı başlangıç

```bash
git clone https://github.com/aksipal/aksipal-qr.git
cd aksipal-qr
npm install

# Ortam değişkenleri (gizli değerler buraya — git'e GİTMEZ):
cp .env.example .env.local      # Windows PowerShell: Copy-Item .env.example .env.local

npm run dev                     # http://localhost:3000
```

> 💡 **Sırsız da çalışır.** `.env.local` boşken uygulama yerleşik demo veriyle (mock) ve
> "demo modu" girişle çalışır. `.env.local` doldukça **otomatik** olarak gerçek
> veritabanına (Neon) ve Google girişine geçer — hiçbir şeyi elle değiştirmen gerekmez.

> ⚠️ `next/font/google` (Fraunces) ilk derlemede Google Fonts'tan font indirir; derleme
> ortamında internet gerekir. Geist & Geist Mono `geist` paketiyle gömülüdür.

---

## 🔧 Kendine göre nasıl uyarlarsın? (Neyi nerede değiştirirsin)

Bu repoyu kendi işletmen/markanız için kullanacaksan, dokunman gereken yerler:

| Ne | Dosya | Açıklama |
|---|---|---|
| **Marka, alan adı, iletişim** | `lib/site.ts` | Site adı, `aksipal.com` linkleri, iletişim e‑postası, açıklama. İlk burayı değiştir. |
| **Menü içeriği (demo)** | `lib/data.ts` | Örnek "Mavra" menüsü (işletme + kategoriler + ürünler). Kendi menünle değiştir **veya** veritabanını kullan. |
| **Menü içeriği (veritabanı)** | `lib/db/seed.ts` | Neon'a yüklenecek başlangıç verisi. `npm run db:seed` ile yüklenir. |
| **Tema renkleri** | `app/globals.css` (`.theme-*`) + `lib/themes.ts` | 6 hazır tema (Altın, Zeytin, Ateş, Deniz, Erik, Bakır). Renkler CSS değişkeni; yenisini ekleyebilirsin. |
| **Yazı tipleri** | `app/layout.tsx` | Fraunces (başlık) + Geist (gövde). `next/font` ile. |
| **Görseller / logo** | `public/` + `lib/data.ts` (`image` alanı) | Ürün fotoğrafları ve logo. Rehber: [`docs/TESLIMAT.md`](docs/TESLIMAT.md). |
| **"Aksipal" imzaları** | `components/layout/AksipalSignature.tsx`, `components/menu/MenuFooter.tsx`, `lib/site.ts` | Sağ alttaki "Tasarım: Aksipal" ve menü altındaki "Aksipal ile hazırlandı" imzaları. |
| **Yasal metinler** | `app/cerez-politikasi`, `app/gizlilik-politikasi`, `app/kullanim-kosullari` | KVKK/çerez/koşullar. **Köşeli parantezli `[...]` yerleri kendi şirket bilgilerinle doldur.** Yayın öncesi bir hukukçuya gösterilmesi önerilir. |

---

## 🔐 Ortam değişkenleri ve güvenlik

Gerçek değerler **yalnızca `.env.local`** dosyasına yazılır ve bu dosya **git'e
gönderilmez** (`.gitignore`'da). Repoda paylaşılan tek env dosyası, değerleri **boş**
olan `.env.example` şablonudur.

| Değişken | Ne işe yarar | Nereden |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | canonical, sitemap, OG, QR linkleri | Kendi adresin |
| `DATABASE_URL` | Neon Postgres bağlantısı | Neon panosu → Connect (pooled) |
| `AUTH_SECRET` | Auth.js oturum imzalama sırrı | `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"` |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Google ile giriş | Google Cloud Console → OAuth |
| `AUTH_URL` | canlı domain (yalnızca üretimde) | Kendi domainin |

> ❗ **Asla** gerçek bağlantı adresini, şifreyi veya secret'ı koda/commit'e yazma. Hepsi
> `.env.local` ya da Vercel ortam değişkenlerinde durur.

Kurulumun tüm adımları (Neon + Google OAuth + Vercel, ekran ekran):
**[`docs/KURULUM.md`](docs/KURULUM.md)**

---

## 🗄️ Veritabanı (Neon + Drizzle)

```bash
# .env.local içine DATABASE_URL'i ekledikten sonra:
npm run db:push     # tabloları oluşturur (users, businesses, categories, items)
npm run db:seed     # demo menüyü yükler
npm run db:studio   # tabloları tarayıcıda gez
```

DB tanımlıysa `/m/[slug]` menüyü Neon'dan, değilse `lib/data.ts` mock verisinden okur
(`lib/menu-service.ts` bu geçişi yönetir).

## 🔑 Giriş (Auth.js v5 + Google)

`GOOGLE_CLIENT_ID/SECRET` tanımlıysa `/giris` Google girişini açar ve `/panel` oturum
ister. Tanımlı değilse panel "demo modu"nda herkese açık kalır. Detay:
[`docs/KURULUM.md`](docs/KURULUM.md) §2.

---

## 📦 Komutlar

| Komut | Açıklama |
|---|---|
| `npm run dev` | Geliştirme sunucusu (http://localhost:3000) |
| `npm run build` / `npm start` | Üretim derlemesi / sunucu |
| `npm run typecheck` | TypeScript tip kontrolü |
| `npm run lint` | ESLint |
| `npm run db:push` | Şemayı Neon'a uygula |
| `npm run db:seed` | Demo veriyi yükle |
| `npm run db:studio` | Drizzle Studio |

---

## 🗂️ Proje yapısı (repoda ne nerede)

```
app/                      Rotalar (Next.js App Router) + SEO dosyaları
  qr/                       Tanıtım (landing) sayfası
  panel/                    Yönetim paneli (noindex, giriş korumalı)
  m/[slug]/                 Genel menü sayfası (müşteri görünümü) + JSON-LD, OG
  giris/                    Google ile giriş sayfası
  api/auth/[...nextauth]/   Auth.js uç noktası
  cerez-politikasi/ ...     KVKK yasal sayfaları
  sitemap.ts robots.ts manifest.ts opengraph-image.tsx   SEO altyapısı
  layout.tsx globals.css    Kök düzen, fontlar, tasarım token'ları (CSS değişkenleri)

components/
  ui/                       Button, Tag, Monogram, BrandMark
  layout/                   Grain/Mesh arka plan, Footer, ÇerezOnayı, Aksipal imzası
  menu/                     MenuView (scroll-spy), CategoryStrip, MenuItemRow, Spotlight…
  landing/                  Hero, telefon önizleme, özellikler, karşılaştırma, SSS…
  panel/                    PanelApp, işletme/menü/tema sekmeleri, QR paneli, canlı önizleme
  legal/                    Yasal sayfa düzeni

lib/
  data.ts                   Demo menü verisi (mock)
  db/                       Drizzle şema, Neon istemcisi, sorgular, seed
  menu-service.ts           DB → mock geçiş mantığı
  site.ts themes.ts i18n.ts types.ts motion.ts jsonld.ts consent.ts …  yardımcılar
auth.config.ts auth.ts      Auth.js yapılandırması (Google, demo-güvenli)
drizzle.config.ts           Drizzle Kit yapılandırması
docs/                       KURULUM.md (kurulum/deploy) · TESLIMAT.md (görsel/teslim)
```

---

## 🎨 Tasarım sistemi

- **Renk:** koyu, sıcak taban + altın vurgu. Tüm renkler CSS değişkeni (RGB kanalı)
  olarak `globals.css`'te; `tailwind.config.ts` bunları `bg-accent/12` gibi opaklık
  modifikasyonlarıyla kullanılır hâle getirir. **6 tema** çalışma anında değişir.
- **Tipografi:** Fraunces (başlık/ürün adı) + Geist (gövde) + Geist Mono (fiyat, tabular).
- **İmza öğeler:** yapışkan scroll-spy kategori şeridi (kayan altın pill), ince film
  greni, sıcak gradyan-mesh arka plan, cam (frosted) çubuklar, şef spot ışığı kartı.
- **Hareket:** ölçülü Framer Motion; `prefers-reduced-motion` her yerde saygılı.
- **Erişilebilirlik & SEO:** semantik HTML, odak halkaları, JSON-LD (Restaurant→Menu),
  sitemap/robots/manifest, dinamik OG görselleri, güvenlik başlıkları.

---

## ⚙️ Teknoloji

Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion · lucide-react ·
qrcode · Neon (Serverless Postgres) · Drizzle ORM · Auth.js v5 (Google) ·
next/font (Fraunces + Geist).

---

## 📄 Lisans & telif

Bu proje **Aksipal** tarafından geliştirilmiştir. "Aksipal" markası ve logosu Aksipal'e
aittir. Kodu kendi işletmen için uyarlayabilirsin; uyarladığında marka imzalarını
(`lib/site.ts`, imza bileşenleri) kendi markanla değiştirmen beklenir.

Modern web ve otomasyon çözümleri için: **[aksipal.com](https://aksipal.com)**
