# Aksipal QR Menü

Restoran ve kafeler için **ücretsiz, sınırsız ve kalıcı** premium QR menü platformu.
Türkiye pazarına yönelik. Bu repo **Aşama 1 (UI / Frontend)** çıktısıdır: tamamen
tasarlanmış, mock veriyle çalışan bir Next.js uygulaması. Backend (Neon) ve auth
Aşama 2'de bağlanacaktır.

> **İmza vaadi:** En kritik fark görsel kalite. Piyasadaki ücretli sistemlerden görsel
> olarak üstün; müşteride "bu ücretli olmalı" hissi yaratır.

---

## Hızlı başlangıç

```bash
npm install
npm run dev      # http://localhost:3000
```

Üretim derlemesi:

```bash
npm run build && npm start
npm run typecheck   # tip kontrolü
npm run lint        # eslint
```

> Not: `next/font/google` (Fraunces) ilk derlemede Google Fonts'tan font indirir;
> derleme ortamında internet erişimi gerekir. Geist & Geist Mono `geist` paketiyle
> gömülüdür (ağ gerekmez).

---

## Sayfalar

| Rota | Açıklama |
|---|---|
| `/` | `/qr`'a yönlendirir |
| `/qr` | **Tanıtım sayfası** — hero, canlı telefon önizlemesi, rakip karşılaştırması, özellikler, nasıl çalışır, SSS, CTA |
| `/panel` | **Yönetim paneli** — işletme bilgileri, kategori/ürün yönetimi (ekle/sil/sırala), tema seçimi, çoklu dil, anlık canlı önizleme, QR üretimi (PNG/SVG/yazdır). `noindex`. |
| `/m/[slug]` | **Genel menü** (müşteri görünümü) — mobil öncelikli, yapışkan scroll-spy kategori şeridi, dil değiştirici, tema uygulanmış, "Aksipal ile hazırlandı" imzası. Demo: `/m/mavra` |
| `/cerez-politikasi`, `/gizlilik-politikasi`, `/kullanim-kosullari` | KVKK uyumlu yasal metinler |

---

## Teknoloji

Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion · lucide-react ·
qrcode · next/font (Fraunces + Geist).

## Proje yapısı

```
app/                  Rotalar (App Router) + SEO dosyaları (sitemap, robots, manifest, OG)
components/
  ui/                 Button, Tag, Monogram, BrandMark
  layout/             GrainOverlay, MeshBackground, Footer, CookieConsent, AksipalSignature
  menu/               MenuView (scroll-spy), CategoryStrip, MenuItemRow, FeaturedSpotlight, ...
  landing/            Hero, PhonePreview, FeatureGrid, ComparisonTable, HowItWorks, Faq, ...
  panel/              PanelApp, BusinessTab, MenuTab, ThemeTab, QrPanel, LivePreview
  legal/              LegalPage düzeni
lib/                  data (mock), types, themes, i18n, motion, jsonld, og, consent, ...
public/               icon.svg (ve eklenecek görseller — bkz. docs/TESLIMAT.md)
```

## Tasarım sistemi

- **Renk:** koyu sıcak taban + altın vurgu. Tüm renkler CSS değişkeni (RGB kanalı)
  olarak `globals.css`'te; `tailwind.config.ts` bunları `bg-accent/12` gibi opaklık
  modifikasyonlarıyla kullanılabilir hale getirir.
- **6 seçilebilir tema:** Altın, Zeytin, Ateş, Deniz, Erik, Bakır (panelden seçilir,
  menüye anında uygulanır).
- **Tipografi:** Fraunces (başlık/ürün adı — premium serif) + Geist (gövde) + Geist Mono
  (fiyatlar, tabular-nums).
- **İmza öğeler:** yapışkan scroll-spy kategori şeridi (kayan altın pill), ince film
  greni, sıcak gradyan-mesh arka plan, cam (frosted) çubuklar, şef spot ışığı kartı.
- **Hareket:** ölçülü Framer Motion; `prefers-reduced-motion` saygısı her yerde.

## Sonraki aşamalar (referans)

- **Aşama 2 — Backend:** Neon (Serverless Postgres) + Drizzle ORM + Auth.js (Google).
  `lib/data.ts` içindeki `getMenuBySlug` / `getAllMenuSlugs` DB sorgularıyla değişecek;
  şema `master-promt` dosyasında. `/m/[slug]` rotasındaki `dynamicParams = false`
  satırı DB'ye geçince `true` yapılmalı (yeni slug'lar dinamik gelsin).
- **Aşama 3 — Deploy:** Vercel + env değişkenleri (bkz. `.env.example`).

Tüm görsel/logo yerleşimi ve teslim kontrol listesi için: **[docs/TESLIMAT.md](docs/TESLIMAT.md)**
