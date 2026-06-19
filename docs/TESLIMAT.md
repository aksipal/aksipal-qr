# Aksipal QR Menü — Teslim Notları & Kontrol Listesi

Bu doküman, **tek tek kontrol edebilmeniz** için her istenen maddenin nerede
karşılandığını, eklemeniz gereken görselleri ve doldurulacak alanları listeler.

---

## 1. İstenen maddeler — kontrol listesi

| İstek | Durum | Nerede |
|---|---|---|
| **Sağ altta "Tasarım: Aksipal" → aksipal.com** | ✅ | Sabit rozet: `components/layout/AksipalSignature.tsx` (menü dışı tüm sayfalarda, sağ alt). Menü sayfasında footer'da: `components/menu/MenuFooter.tsx`. Footer'da da var: `components/layout/Footer.tsx`. Hepsi `lib/site.ts` → `brand.href` (aksipal.com) kullanır. |
| **Çerez yönetimi (KVKK uyumlu)** | ✅ | `components/layout/CookieConsent.tsx` — granül kategoriler (Zorunlu/İşlevsel/Analitik), **Reddet = Kabul ile eşit ağırlık**, varsayılan kapalı, çerez duvarı yok. Tercihler `aksipal_cookie_consent` çerezi + localStorage'da. Footer'daki "Çerez Ayarları" paneli yeniden açar. Mantık: `lib/consent.ts`. |
| **KVKK / yasal sayfalar** | ✅ | `/cerez-politikasi`, `/gizlilik-politikasi` (KVKK Aydınlatma + m.11 hakları), `/kullanim-kosullari`. İçerikler güncel KVKK Çerez Rehberi'ne göre Türkçe hazırlandı. **Köşeli parantezleri doldurun** (bkz. §3). |
| **sitemap** | ✅ | `app/sitemap.ts` (dinamik, tüm menüleri + statik sayfaları listeler) → `/sitemap.xml`. |
| **robots** | ✅ | `app/robots.ts` → `/robots.txt`; `/panel` ve `/api` engelli. Panel ayrıca `noindex` meta (`app/panel/layout.tsx`). |
| **Full mobil responsive** | ✅ | Her sayfa mobil öncelikli tasarlandı; panel iki kolon (masaüstü) / sekme + alt "Önizleme" sayfası (mobil); menü `max-w-menu-wide` okuma kolonu. |
| **SEO + best practices** | ✅ | Aşağıda §2'de tam liste. |
| **Görsele/düzene önem** | ✅ | Premium tasarım sistemi, Fraunces+Geist tipografi, 6 tema, scroll-spy imza şeridi, film greni, gradyan-mesh, cam çubuklar, şef spot ışığı. |
| **Türkiye'ye hitap** | ✅ | Tamamen Türkçe arayüz (TR varsayılan) + EN; gerçekçi İstanbul/Ege kafe demo menüsü; KVKK; TL fiyatlar. |

---

## 2. Uygulanan SEO & best-practice'ler (detay)

- **Metadata API**: `metadataBase`, başlık şablonu, açıklama, anahtar kelimeler, OpenGraph, Twitter card — `app/layout.tsx`. Dinamik menü meta: `generateMetadata` (`app/m/[slug]/page.tsx`).
- **Canonical URL** her sayfada; **`viewport`/`themeColor`** ayrı export (Next 14 best practice).
- **JSON-LD yapısal veri**: Restaurant → hasMenu → MenuSection → MenuItem → Offer (`lib/jsonld.ts`) — Google zengin sonuçları için. Landing'de Organization şeması.
- **Dinamik OG görselleri** (1200×630 PNG): `/opengraph-image`, `/qr/opengraph-image`, `/m/[slug]/opengraph-image` (edge runtime, `lib/og.tsx`).
- **PWA**: `app/manifest.ts` (standalone, theme-color, ikonlar), `appleWebApp` meta.
- **Performans**: `next/font` (self-host, swap, `latin-ext` Türkçe glifler), `next/image` (AVIF/WebP), menü sayfası statik (SSG) + sunucu bileşeni; sadece etkileşimli adalar `'use client'`.
- **Güvenlik başlıkları**: `next.config.mjs` (HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy), `poweredByHeader: false`.
- **Erişilebilirlik (a11y)**: "İçeriğe geç" skip link, semantik `<h1/h2>`, `aria-current` scroll-spy, odak halkaları, `prefers-reduced-motion`, `lang="tr"`, dokunma hedefleri ≥ 44px.
- **Hata/durum sayfaları**: `app/not-found.tsx`, `app/error.tsx`, `app/global-error.tsx`, `app/m/[slug]/loading.tsx` (skeleton). Geçersiz menü slug'ı **gerçek 404** döner (soft-404 yok).
- **Favicon/ikon**: `app/icon.svg` + `public/icon.svg`.

---

## 3. Yayına almadan önce doldurulacaklar

1. **Alan adı**: `.env.local` → `NEXT_PUBLIC_SITE_URL=https://aksipal-qr.com` (canonical, sitemap, OG, QR linkleri bunu kullanır). Şu an `http://localhost:3000`. Marka/kredi linki (`lib/site.ts` → `brand.href`) ayrıca `aksipal.com` olarak kalır.
2. **İletişim e-postası**: `lib/site.ts` → `contactEmail` (şu an `iletisim@aksipal.com`).
3. **Yasal metin placeholder'ları**: `/cerez-politikasi`, `/gizlilik-politikasi`, `/kullanim-kosullari` içindeki `[Ticari unvan]`, `[adres]`, `[VERBİS no]`, `[X gün]`, `[il]` alanları. **Önemli:** yurt dışı veri aktarımı (Google), VERBİS yükümlülüğü ve saklama süreleri için bir hukuk danışmanından onay alın (araştırmada işaretlendi).
4. **Instagram/sosyal**: `components/layout/Footer.tsx` içindeki `instagram.com/aksipal`.

---

## 4. 🎨 Görsel & logo rehberi (sizin bakacağınız kısım)

Şu an her şey **gerçek fotoğraf olmadan** premium görünecek şekilde tasarlandı
(tipografik menü + tema renginde üretilmiş zarif placeholder'lar). Aşağıdakileri
eklerseniz görsellik bir üst seviyeye çıkar. Hiçbiri zorunlu değil.

### A) Aksipal markası

| Görsel | Yer | Öneri |
|---|---|---|
| **Aksipal logosu** | Şu an SVG marka işareti kod içinde (`components/ui/BrandMark.tsx`) + favicon `app/icon.svg`. | Gerçek bir Aksipal logonuz varsa SVG olarak verin; `BrandMark` ve `icon.svg`'yi onunla değiştiririz. |
| **PWA ikonları (PNG)** | `public/` | 192×192, 512×512 ve 512×512 *maskable* PNG. Şu an sadece SVG ikon var; mağaza/ana ekran için PNG'ler önerilir. Verirseniz `app/manifest.ts`'e eklerim. |
| **apple-touch-icon** | `app/apple-icon.png` | 180×180 PNG. iOS ana ekran ikonu. |

### B) Tanıtım sayfası (`/qr`)

- **Hero görseli:** Şu an sağda **canlı telefon önizlemesi** var (gerçek menüyü gösterir — fotoğraf gerektirmez, çok etkili). İstersen arkasına gerçek bir restoran/yemek fotoğrafı koyabiliriz. Öneri: koyu tonlu, atmosferik bir kafe içi fotoğrafı (Unsplash: *"moody restaurant interior"*, *"cafe ambiance dark"*).
- Şu an ek fotoğrafa **ihtiyaç yok**; sayfa tasarımsal olarak tamamlandı.

### C) Menü sayfası (`/m/mavra`) — en çok fark yaratan yer

- **Ürün fotoğrafları:** Panelde her ürün için "Görsel" anahtarı var. Açık olan ürünler şu an tema renginde placeholder gösterir. Gerçek fotoğraf eklemek için:
  - `lib/data.ts` içinde ilgili ürüne `image: 'https://.../foto.jpg'` ekleyin (veya Aşama 2'de panelden yükleme gelecek).
  - `DishImage` bileşeni otomatik olarak `next/image` ile gösterir.
  - **Öneri kaynak:** Unsplash. Her üründe İngilizce arama anahtarı hazır (`imageHint` alanı). Örn. *"kunefe turkish dessert pistachio"*, *"gourmet beef burger cheddar fries"*, *"turkish breakfast spread"*.
  - **Boyut:** kare, min 400×400px; thumbnail 72×72 ve şef kartı geniş kullanılır.
- **Şef spot ışığı kartı (featured):** Şu an "Mavra Serpme Kahvaltı". En iyi fotoğrafınızı buraya koyun — sayfanın en görünür kartı (geniş, gradyan scrim'li). Öneri: yatay, iştah açıcı, üstten çekim.
- **İşletme logosu:** `lib/data.ts` → `business.logoUrl`. Yoksa baş harf monogramı (M) gösterilir. Logo verirseniz yuvarlak kırpılır (kare, min 200×200).

### D) Demo işletme

Demo "Mavra Kahve & Bistro" — gerçekçi Ege esintili kafe. İsterseniz kendi
gerçek bir referans işletmenizle değiştirebiliriz (`lib/data.ts`).

---

## 5. Bilinmesi gerekenler

- **Fontlar:** İlk `npm run build`/`dev` sırasında Fraunces, Google Fonts'tan indirilir — ağ erişimi gerekir. Geist gömülüdür.
- **Panel verisi geçici:** Aşama 1 demosu olduğundan panel değişiklikleri tarayıcıda tutulur (kalıcı kayıt Aşama 2'de Neon ile).
- **`dynamicParams = false`:** Aşama 1'de menü kaydı sabit (sadece `mavra`). DB'ye geçince `app/m/[slug]/page.tsx` içinde `true` yapın.
