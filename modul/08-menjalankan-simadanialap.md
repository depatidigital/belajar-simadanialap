# Modul 8 — Menjalankan Simadani Alap di laptop

Kode Simadani Alap untuk belajar ada di repo publik **<https://github.com/depatidigital/simadanialap>**.
Pengembangan tim berjalan di repo GitLab (privat); minta admin tim menambahkan akun Anda bila sudah
ikut mengembangkan. File `.env` berisi rahasia dan **tidak pernah** ada di repo mana pun.

## 1. Pasang PostgreSQL

1. Unduh dari <https://www.postgresql.org/download/windows/> (versi 16 atau lebih baru).
2. Saat instalasi, catat **password** untuk user `postgres`. Port bawaan: `5432`.
3. Buat database kosong untuk pengembangan, misalnya lewat aplikasi **pgAdmin** yang ikut terpasang:
   klik kanan *Databases* → *Create* → nama `simadani_dev`.

Alamat database ditulis sebagai **connection string**:

```
postgresql://postgres:PASSWORD@localhost:5432/simadani_dev
```

## 2. Ambil kode

```bash
git clone https://github.com/depatidigital/simadanialap.git
cd simadanialap
corepack enable          # mengaktifkan pnpm versi yang dipakai proyek
pnpm install             # mengunduh semua paket (bisa beberapa menit)
```

## 3. Siapkan `.env`

```bash
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env
```

Buka `apps/api/.env`, isi minimal:

| Variabel | Isi |
|----------|-----|
| `DATABASE_URL` | connection string dari langkah 1 |
| `NEXTAUTH_SECRET` | teks acak panjang (penanda tangan sesi login). Buat dengan: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` |

Fitur lain (penyimpanan file S3, WhatsApp, email, TTE) memerlukan kunci masing-masing; tanpa kunci
itu aplikasi tetap jalan, hanya fitur tersebut tidak aktif. TTE memakai mode **mock** (pura-pura)
bila `TTE_PROVIDER` tidak diisi.

## 4. Siapkan database: migrate + seed

```bash
pnpm db:migrate      # menjalankan semua migration → membuat seluruh tabel
pnpm db:seed         # mengisi data awal (organisasi, akun admin, template)
```

Cek: `cd apps/api && npx prisma migrate status` → *Database schema is up to date*.
Lihat isinya: `npx prisma studio`.

## 5. Jalankan

Dua terminal, dari folder `simadanialap`:

```bash
pnpm dev:api     # API di http://localhost:4001
pnpm dev:web     # Web di http://localhost:4000
```

Buka <http://localhost:4000> dan login dengan `admin@empatlawangkab.go.id` dan password yang dicetak oleh
`pnpm db:seed` (atau isi `SEED_ADMIN_PASSWORD` di `.env` sebelum seed).

## 6. Masalah yang sering terjadi

| Gejala | Penyebab & solusi |
|--------|-------------------|
| `The column ... does not exist` / `The table ... does not exist` | Ada migration baru yang belum dijalankan → `pnpm db:migrate` |
| `Can't reach database server at localhost:5432` | PostgreSQL belum jalan, atau `DATABASE_URL` salah |
| `EADDRINUSE: address already in use :::4001` | Port masih dipakai program lain (API lama masih jalan). Tutup terminal lamanya |
| `EPERM ... query-engine` saat `prisma generate` (Windows) | API masih jalan dan mengunci file. Hentikan API dulu |
| `pnpm: command not found` | Jalankan `corepack enable` atau `npm install -g pnpm` |
| Halaman putih / tombol tidak bereaksi | Buka DevTools (F12) → tab Console dan Network, baca error-nya |
| Login gagal "Email atau kata sandi salah" | Akun tidak ada di database lokal Anda, atau password beda dengan server |

## 7. Setiap mulai bekerja

```bash
git checkout main && git pull
pnpm install         # bila package.json berubah
pnpm db:migrate      # bila ada migration baru
git checkout -b fitur/nama-pekerjaan
pnpm dev:api   # dan di terminal lain: pnpm dev:web
```

## Langkah dengan Claude

Clone repo dulu (bagian 2), lalu buka folder **`simadanialap`** di VS Code. Claude akan menjalankan perintah; baca setiap perintah sebelum menyetujuinya.

**Langkah 1** — ketik ke Claude:

> Pandu saya menyiapkan repo ini sampai jalan: corepack enable, pnpm install, salin .env.example menjadi .env di apps/api dan apps/web. Jangan isi nilai rahasia; tanyakan ke saya.

✅ Cek: Folder node_modules terbentuk; file .env ada.

**Langkah 2** — ketik ke Claude:

> Saya sudah membuat database PostgreSQL bernama simadani_dev (password postgres saya akan saya isi sendiri di .env). Buatkan NEXTAUTH_SECRET acak dan tuliskan ke apps/api/.env.

✅ Cek: DATABASE_URL dan NEXTAUTH_SECRET terisi.

**Langkah 3** — ketik ke Claude:

> Jalankan prisma migrate status, jelaskan hasilnya, lalu jalankan pnpm db:migrate dan pnpm db:seed. Tunjukkan password akun admin yang dicetak seed.

✅ Cek: migrate status: "Database schema is up to date".

**Langkah 4** — ketik ke Claude:

> Jalankan pnpm dev:api dan pnpm dev:web di dua terminal, lalu beri tahu alamat yang harus saya buka.

✅ Cek: http://localhost:4000 menampilkan halaman login; Anda bisa masuk.

Claude bisa keliru: baca perintah yang akan dijalankannya, jalankan aplikasinya, dan cek sendiri hasilnya.

