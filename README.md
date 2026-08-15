# SCOOPZZ!

Gen-Z artisan ice cream brand site — customer-facing storefront, ice cream builder, POS, dan admin dashboard. Built with Next.js 15, React 19, dan Tailwind CSS v3.

---

## Tech Stack

| Layer | Library |
|---|---|
| Framework | Next.js 15 (App Router, Turbopack) |
| Language | TypeScript 5 (strict) |
| Styling | Tailwind CSS v3 |
| Animation | Framer Motion 11 |
| State | Zustand 5 (persist ke localStorage) |
| Forms | React Hook Form + Zod |
| Icons | Lucide React |
| Analytics | Vercel Analytics |
| Deploy | Vercel (Hobby compatible) |

Tidak ada backend, tidak ada database. Semua state di-manage client-side via Zustand dengan persistence ke `localStorage`.

---

## Struktur Halaman

```
/                  → Homepage
/menu              → Katalog produk dengan filter & search
/flavors           → Flavor board — semua rasa yang tersedia
/builder           → Ice cream builder (pilih rasa, format, topping)
/cart              → Cart & checkout (simulasi payment)
/custom            → Form custom order
/about             → Brand story & info lokasi
/wall              → Photo wall

/admin             → Admin dashboard (manajemen order, flavor, revenue)
/pos               → POS kasir
```

---

## Memulai

### 1. Clone & install

```bash
git clone <repo-url>
cd scoopzz
npm install
```

### 2. Set environment variables

Buat file `.env.local` di root project:

```bash
cp .env.local .env.local
```

Isi dengan password yang lu mau:

```env
NEXT_PUBLIC_ADMIN_PASSWORD=isi_password_admin
NEXT_PUBLIC_POS_PASSWORD=isi_password_pos
```

> **Penting:** `.env.local` sudah di-ignore oleh Git. Jangan pernah commit file ini.

### 3. Jalankan dev server

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

---

## Admin & POS

| Route | Akses |
|---|---|
| `/admin` | Password dari `NEXT_PUBLIC_ADMIN_PASSWORD` |
| `/pos` | Password dari `NEXT_PUBLIC_POS_PASSWORD` |

Auth menggunakan `sessionStorage` — otomatis logout ketika tab ditutup.

> **Catatan keamanan:** Password di-bundle ke client-side JavaScript (sifat `NEXT_PUBLIC_`). Ini acceptable untuk project skala ini, tapi jangan pakai password yang sama di tempat lain yang lebih sensitif.

---

## Data & State

Semua data produk, flavor, format, dan topping ada di folder `/data` sebagai static TypeScript — tidak perlu API call apapun. State runtime (cart, order, builder session) di-manage Zustand dan persist ke `localStorage` dengan key:

| Store | localStorage key |
|---|---|
| Orders | `scoopzz_orders_v1` |
| Flavors | `scoopzz_flavors_v1` |
| Cart | `scoopzz_cart_v1` |

---

## Deploy ke Vercel

1. Push repo ke GitHub
2. Import project di [vercel.com](https://vercel.com)
3. Set environment variables di Vercel dashboard:
   - `NEXT_PUBLIC_ADMIN_PASSWORD`
   - `NEXT_PUBLIC_POS_PASSWORD`
4. Deploy

Tidak perlu konfigurasi tambahan — sudah compatible dengan Vercel Hobby tier.

---

## Scripts

```bash
npm run dev      # dev server dengan Turbopack
npm run build    # production build
npm run start    # jalankan production build
npm run lint     # ESLint check
```

---

## Struktur Folder

```
scoopzz/
├── app/
│   ├── (site)/        # Customer-facing routes
│   └── (admin)/       # Admin & POS routes
├── components/
│   ├── home/
│   ├── menu/
│   ├── builder/
│   ├── cart/
│   ├── admin/
│   ├── pos/
│   ├── wall/
│   ├── custom/
│   ├── flavors/
│   ├── about/
│   ├── layout/
│   └── shared/
├── data/              # Static product, flavor, format, topping data
├── hooks/             # Custom React hooks
├── lib/               # Utilities & auth helper
├── stores/            # Zustand stores
└── types/             # TypeScript type definitions
```

---

## Author

**Evan Rasyid Ega Pratama**
GitHub & Instagram: [@evanrasyidd](https://github.com/evanrasyidd)
