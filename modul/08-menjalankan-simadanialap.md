# Modul 8 — Menjalankan Simadani Alap di laptop

Kode Simadani Alap ada di **repo privat GitLab**. Minta admin tim menambahkan akun GitLab Anda dan
memberikan file `.env` untuk pengembangan (berisi alamat database dan kunci; **jangan dibagikan**).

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
git clone <alamat-repo-simadanialap-dari-tim>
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

Buka <http://localhost:4000> dan login dengan akun dari seed (tanyakan ke tim).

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

## Contoh prompt untuk Claude

Buka **folder proyek** yang tepat di VS Code dulu, lalu tanyakan ke Claude:

> Saya baru clone repo simadanialap. Pandu langkah demi langkah sampai aplikasi jalan di laptop: install, .env, database, migrate, seed, dev. Jalankan perintahnya satu per satu dan jelaskan hasilnya.

> Cek status migration database lokal saya (prisma migrate status) dan jelaskan hasilnya. Jangan menjalankan migration dulu.

> pnpm dev:api error berikut: [tempel error]. Cari penyebabnya.

> Buat backup database lokal dengan pg_dump sebelum saya menjalankan pnpm db:migrate.

