# 🍳 Mutfak Dijital Ajans — Web Sitesi & CMS

Mutfak Dijital Ajans için geliştirilmiş tam özellikli web sitesi ve içerik yönetim sistemi.

---

## 🚀 Hızlı Başlangıç

### Gereksinimler
- Node.js 18+
- npm veya yarn

### Kurulum

```bash
# 1. Bağımlılıkları yükle
npm install

# 2. .env dosyasını oluştur
cp .env.example .env
# .env dosyasını düzenleyerek SESSION_SECRET değerini değiştir!

# 3. Veritabanını kur ve seed et
npx prisma migrate dev --name init
npx tsx prisma/seed.ts

# 4. Geliştirme sunucusunu başlat
npm run dev
```

Uygulama `http://localhost:3000` adresinde çalışacak.

---

## 🔑 Admin Paneli Erişimi

### Yöntem 1 — Easter Egg (Gizli Giriş)
Sitenin **herhangi bir sayfasında** klavyede sırasıyla şu tuşlara bas:

```
M → U → T → F → A → K
```

Ekranda bir modal açılacak. Şifreyi gir:

```
brandnazmutfakburak
```

### Yöntem 2 — Doğrudan URL
Şifreyi bilerek `/admin` adresine git — oturum yoksa ana sayfaya yönlendirilirsin, ancak Easter Egg modalı ile giriş yapabilirsin.

---

## 📁 Proje Yapısı

```
mutfak/
├── app/
│   ├── (frontend)/          # Ana site sayfaları
│   │   ├── page.tsx         # Ana sayfa
│   │   ├── services/        # Hizmetler (/services)
│   │   ├── work/            # Portfolyo (/work, /work/[slug])
│   │   ├── blog/            # Blog (/blog, /blog/[slug])
│   │   ├── about/           # Hakkımızda (/about)
│   │   └── contact/         # İletişim (/contact)
│   ├── admin/               # Admin paneli (/admin/*)
│   │   ├── page.tsx         # Dashboard
│   │   ├── blog/            # Blog yönetimi
│   │   ├── portfolio/       # Portfolyo yönetimi
│   │   ├── about/           # Hakkımızda editörü
│   │   ├── messages/        # Gelen mesajlar
│   │   ├── moodboard/       # İlham panosu
│   │   └── settings/        # Site ayarları
│   └── api/                 # REST API endpoint'leri
│       ├── auth/            # Giriş/çıkış
│       ├── posts/           # Blog API
│       ├── portfolio/       # Portfolyo API
│       ├── about/           # Hakkımızda API
│       ├── settings/        # Ayarlar API
│       ├── contact/         # İletişim formu API
│       ├── chat/            # Chat widget API
│       ├── upload/          # Dosya yükleme API
│       └── moodboard/       # Moodboard API
├── components/
│   ├── frontend/            # Önyüz bileşenleri
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── EasterEggModal.tsx
│   │   ├── ChatWidget.tsx
│   │   ├── ContactForm.tsx
│   │   └── PortfolioGrid.tsx
│   └── admin/               # Admin bileşenleri
│       ├── AdminSidebar.tsx
│       ├── TipTapEditor.tsx
│       ├── ImageUpload.tsx
│       ├── BlogEditorForm.tsx
│       ├── PortfolioEditorForm.tsx
│       ├── AboutEditorClient.tsx
│       ├── SettingsForm.tsx
│       ├── MoodboardClient.tsx
│       ├── MessagesClient.tsx
│       └── DeleteButton.tsx
├── lib/
│   ├── db.ts                # Prisma client
│   ├── session.ts           # iron-session konfigürasyonu
│   ├── auth.ts              # Auth helpers
│   ├── email.ts             # E-posta gönderimi
│   └── utils.ts             # Yardımcı fonksiyonlar, SERVICES sabiti
└── prisma/
    ├── schema.prisma        # Veritabanı şeması
    └── seed.ts              # Seed scripti
```

---

## ⚙️ Ortam Değişkenleri (.env)

| Değişken | Açıklama | Zorunlu |
|---|---|---|
| `DATABASE_URL` | SQLite: `file:./dev.db` | ✅ |
| `SESSION_SECRET` | En az 32 karakter rastgele string | ✅ |
| `NEXT_PUBLIC_SITE_URL` | Site URL'si | ✅ |
| `SMTP_HOST` | SMTP sunucu adresi | ❌ |
| `SMTP_PORT` | SMTP port (varsayılan: 587) | ❌ |
| `SMTP_USER` | SMTP kullanıcı adı | ❌ |
| `SMTP_PASS` | SMTP şifresi | ❌ |
| `SMTP_FROM` | Gönderen adresi | ❌ |

E-posta yapılandırması yapılmazsa mesajlar yine de veritabanına kaydedilir ve admin panelinden görülebilir.

---

## 🌐 Sayfalar

| URL | Açıklama |
|---|---|
| `/` | Ana sayfa (Hero, Hizmetler, Öne Çıkan İşler, Blog) |
| `/services` | Hizmetler sayfası |
| `/work` | Portfolyo grid (filtrelenebilir) |
| `/work/[slug]` | Portfolyo detay |
| `/blog` | Blog listesi |
| `/blog/[slug]` | Blog yazısı detay |
| `/about` | Hakkımızda (dinamik içerik) |
| `/contact` | İletişim formu |
| `/admin` | Admin dashboard |
| `/admin/blog` | Blog yönetimi |
| `/admin/portfolio` | Portfolyo yönetimi |
| `/admin/about` | Hakkımızda düzenleme |
| `/admin/messages` | Gelen mesajlar |
| `/admin/moodboard` | İlham panosu |
| `/admin/settings` | Site ayarları |

---

## 🎨 Tasarım Sistemi

- **Font:** Syne (display) + DM Sans (body) + DM Mono (mono)
- **Renk Paleti:** Koyu mod ağırlıklı — `#0A0A0A` arka plan, `#FF4500` vurgu rengi
- **Bileşenler:** Tailwind CSS tabanlı, özel utility sınıfları
- **Animasyonlar:** CSS keyframe animasyonları

---

## 🤖 Özellikler

### Frontend
- ✅ Responsive tasarım (mobil, tablet, masaüstü)
- ✅ Hamburger menü (mobil)
- ✅ Öne çıkan portfolyo koşullu render (veritabanı boşsa gizlenir)
- ✅ Blog yazısı görüntüleme sayacı
- ✅ Dinamik SEO metadata
- ✅ İletişim formu (veritabanına kayıt + e-posta bildirimi)

### Admin
- ✅ Easter egg giriş mekanizması (MUTFAK tuş dizisi)
- ✅ iron-session ile güvenli oturum (7 gün)
- ✅ TipTap zengin metin editörü
- ✅ Sürükle-bırak görsel yükleme
- ✅ Blog: Yayınla / Taslak / Öne Çıkar
- ✅ Portfolyo: Öne Çıkar (Ana sayfada görünsün)
- ✅ Hakkımızda WYSIWYG editörü
- ✅ Dinamik site ayarları
- ✅ Gelen mesaj yönetimi (okundu/okunmadı)
- ✅ İlham Panosu (Moodboard kartları)

### Chat Widget
- ✅ Sağ alt köşede sabit yüzen buton
- ✅ SSS butonları (önceden tanımlı cevaplar)
- ✅ Serbest mesaj → veritabanına kaydedilir + admin'e bildirim

---

## 🚢 Production Deploy

### Vercel (Önerilen)

```bash
# Vercel CLI ile
vercel deploy
```

PostgreSQL için `DATABASE_URL`'yi güncelle:
```
DATABASE_URL="postgresql://user:password@host:5432/mutfak"
```

### Docker

```bash
docker build -t mutfak .
docker run -p 3000:3000 mutfak
```

---

## 🛠️ Geliştirme Komutları

```bash
npm run dev          # Geliştirme sunucusu
npm run build        # Production build
npm run start        # Production başlatma
npm run db:migrate   # Veritabanı migration
npm run db:seed      # Seed verisi ekle
npm run db:studio    # Prisma Studio (veritabanı GUI)
```

---

## 📝 Notlar

- Görsel yüklemeler `public/uploads/` klasörüne kaydedilir.
- Varsayılan SQLite veritabanı `prisma/dev.db` dosyasında saklanır.
- Admin şifresi değiştirmek için `prisma/seed.ts` dosyasındaki şifreyi güncelleyip `npm run db:seed` çalıştırın.

---

*Dijitalin mutfağında lezzetle yapıldı. 🍳*
# mutfak
