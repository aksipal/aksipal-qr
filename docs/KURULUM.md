# Aksipal QR Menü — Kurulum & Deploy Rehberi (Aşama 2 + 3)

Bu rehber **Neon (veritabanı)**, **Google ile Giriş** ve **Vercel (yayın)** adımlarını
sırasıyla anlatır. Her değerin **nereden alınacağını** ve **nereye yazılacağını** gösterir.

> ⚙️ Akıllı tasarım: Sırları eklemeden de uygulama çalışır (mock veri + demo modu).
> `.env.local` doldukça uygulama otomatik olarak gerçek veritabanına ve Google girişine
> geçer. Yani adım adım, bir şeyi bozmadan ilerleyebiliriz.

Önce hazırlık:
```bash
cp .env.example .env.local   # yoksa; (Windows PowerShell: Copy-Item .env.example .env.local)
```

---

## 1) NEON — Veritabanı (5 dk)

Projen zaten hazır: **tinybean‑prod**, Frankfurt, Postgres 17. Tek gereken bağlantı adresi.

**a. Bağlantı adresini al**
1. Neon panosunda sağ üstteki **“Connect”** butonuna bas.
2. Açılan kutuda **Connection string**’i kopyala. **“Connection pooling” açık** olsun
   (pooled). Şuna benzer:
   ```
   postgresql://kullanici:SIFRE@ep-xxx-pooler.eu-central-1.aws.neon.tech/neondb?sslmode=require
   ```

**b. `.env.local` içine yapıştır**
```
DATABASE_URL=postgresql://...pooler...neon.tech/neondb?sslmode=require
```

**c. Tabloları oluştur ve demo veriyi yükle**
```bash
npm run db:push    # şemayı Neon'a kurar (users, businesses, categories, items)
npm run db:seed    # "Mavra" demo menüsünü yükler (8 kategori, 44 ürün)
```

**d. Doğrula**
```bash
npm run dev
```
→ `http://localhost:3000/m/mavra` artık **veritabanından** geliyor.
İstersen `npm run db:studio` ile tabloları tarayıcıda gör.

> 💡 İpucu: `db:push` hızlı geliştirme içindir (şemayı doğrudan uygular). Üretimde
> sürümlemeli migration istersen `npm run db:generate` + `npm run db:migrate`.

---

## 2) GOOGLE İLE GİRİŞ — OAuth (10 dk)

**a. Google Cloud Console**
1. https://console.cloud.google.com → üstten yeni bir proje oluştur (örn. “Aksipal”).
2. Sol menü **APIs & Services → OAuth consent screen**:
   - User type: **External** → Create.
   - App name: **Aksipal QR Menü**, destek e‑postası, geliştirici e‑postası doldur.
   - Scopes: varsayılan (email, profile) yeterli. Kaydet.
   - “Test users” bölümüne kendi Gmail’ini ekle (yayına almadan önce test için).
3. **APIs & Services → Credentials → Create Credentials → OAuth client ID**:
   - Application type: **Web application**.
   - **Authorized JavaScript origins**:
     ```
     http://localhost:3000
     https://aksipal-qr.com        (canlı domainin)
     ```
   - **Authorized redirect URIs** (çok önemli, birebir):
     ```
     http://localhost:3000/api/auth/callback/google
     https://aksipal-qr.com/api/auth/callback/google
     ```
   - Create → **Client ID** ve **Client secret** verilir.

**b. `.env.local` içine yapıştır**
```
GOOGLE_CLIENT_ID=xxxxxxxx.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=xxxxxxxx
AUTH_SECRET=...   (zaten üretildi; dururken kalsın)
```

**c. Test et**
```bash
npm run dev
```
→ `http://localhost:3000/giris` → **“Google ile devam et”** → giriş yapınca `/panel`’e
döner ve `users` tablosuna kaydolursun. Artık `/panel` oturum ister (giriş yapmadan
açılmaz). Google sırları boşken `/panel` demo olarak açık kalır.

---

## 3) VERCEL — Yayına alma (10 dk)

**a. Projeyi Vercel’e bağla**
- En kolayı: kodu bir GitHub deposuna gönder → Vercel’de **Add New → Project → Import**.
- Veya CLI: `npm i -g vercel` → `vercel` ( filk kurulum) → `vercel --prod`.
- Framework otomatik **Next.js** algılanır. Bölge **Frankfurt (fra1)** olarak ayarlı
  (`vercel.json`) — Neon ile aynı bölge, düşük gecikme.

**b. Environment Variables (Vercel → Project → Settings → Environment Variables)**
Aşağıdakileri **Production** (ve istersen Preview) için ekle:

| Değişken | Değer | Nereden |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://aksipal-qr.com` | Kendi domainin |
| `DATABASE_URL` | `postgresql://...pooler...` | Neon → Connect (pooled) |
| `AUTH_SECRET` | yeni rastgele 32 bayt | `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"` |
| `GOOGLE_CLIENT_ID` | `...apps.googleusercontent.com` | Google Cloud Credentials |
| `GOOGLE_CLIENT_SECRET` | `...` | Google Cloud Credentials |
| `AUTH_URL` | `https://aksipal-qr.com` | Kendi domainin |

> Not: Üretim için **yeni bir `AUTH_SECRET`** üret (yereldekiyle aynı olmasın).

**c. Deploy et** → Vercel build alır.

**d. Son iki bağlantıyı tamamla**
1. **Google**: Credentials’a canlı redirect URI’nin eklendiğinden emin ol:
   `https://aksipal-qr.com/api/auth/callback/google`.
2. **OAuth consent screen**’i “Publish” et (test kullanıcı sınırını kaldırmak için).
3. **Domain**: Vercel → Settings → Domains → `aksipal-qr.com` ekle (mevcut siten varsa
   `/qr` ve `/m/...` alt rotaları olarak bağla).

---

## Değişken Özet Tablosu

| Değişken | Yerel (`.env.local`) | Canlı (Vercel) | Zorunlu mu? |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` | `https://aksipal-qr.com` | Evet |
| `DATABASE_URL` | Neon pooled | Neon pooled | DB için |
| `AUTH_SECRET` | üretildi | yeni üret | Giriş için |
| `GOOGLE_CLIENT_ID` | Google | Google | Giriş için |
| `GOOGLE_CLIENT_SECRET` | Google | Google | Giriş için |
| `AUTH_URL` | (gerekmez) | `https://aksipal-qr.com` | Canlıda evet |

---

## Bana göndermen gerekenler (istersen ben gireyim)

`.env.local` git’e gönderilmez (gizli). İstersen şu üç değeri bana ver, ben yerele girip
`db:push` + `db:seed` çalıştırıp menüyü gerçek veritabanına alayım:

1. **Neon connection string** (Connect → pooled)
2. **GOOGLE_CLIENT_ID**
3. **GOOGLE_CLIENT_SECRET**

> Bunlar parola niteliğindedir; yalnızca gizli `.env.local`’e yazılır, koda/gite girmez.

---

## Sık karşılaşılan sorunlar

- **`redirect_uri_mismatch`** → Google’daki redirect URI birebir
  `.../api/auth/callback/google` olmalı (http/https ve domain tam eşleşmeli).
- **Giriş sonrası hata / `MissingSecret`** → `AUTH_SECRET` tanımlı değil.
- **`db:push` bağlanamıyor** → `DATABASE_URL` sonunda `?sslmode=require` olmalı;
  pooled adres çalışmazsa Neon’daki “direct connection” (unpooled) adresini dene.
- **Menü hâlâ mock görünüyor** → `DATABASE_URL` boş ya da `db:seed` çalışmamış.
  Dolu + seed edilmişse otomatik DB’den gelir.
- **Yeni eklenen işletme canlıda 404** → `app/m/[slug]/page.tsx` içinde
  `dynamicParams = false` var (Aşama 1 ayarı). Çok kiracılı canlı kullanım için
  `true` yapılmalı (yeni menüler anında açılır).
