# Modul 5 — Database, Prisma & migration

Tujuan: catatan yang ditulis di web tersimpan permanen di database, dan Anda paham **migration**:
apa itu, kenapa perlu, dan cara menjalankannya dengan aman.

## 1. Database itu apa?

Database = lemari arsip yang rapi. Isinya **tabel**, mirip sheet Excel:

| id | isi | dibuat |
|----|-----|--------|
| 1 | Rapat jam 9 | 2026-12-10 08:00 |
| 2 | Kirim surat ke Dinas | 2026-12-10 09:30 |

- Setiap tabel punya **kolom** (id, isi, dibuat) dengan **tipe** (angka, teks, tanggal).
- Setiap baris = satu data. `id` = nomor unik baris.

Simadani Alap memakai **PostgreSQL**, dengan puluhan tabel: `User`, `Organization`, `Letter`, dst.
Di contoh ini kita memakai **SQLite** (database satu file, tanpa instalasi) supaya mudah.

## 2. Prisma dan file skema

**Prisma** membuat kita bisa bekerja dengan database lewat JavaScript, dan menyimpan bentuk tabel di
satu file: `prisma/schema.prisma`.

```bash
cd halo-api
npm install @prisma/client
npm install -D prisma
```

Buat `prisma/schema.prisma`:

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "sqlite"
  url      = "file:./dev.db"
}

model Catatan {
  id     Int      @id @default(autoincrement())
  isi    String
  dibuat DateTime @default(now())
}
```

`model Catatan` = tabel `Catatan`. `@id` = kolom kunci, `@default(now())` = otomatis diisi waktu sekarang.

## 3. Migration: apa itu?

File skema hanya **rencana**. Database yang sebenarnya belum berubah. Untuk mengubahnya, kita
membuat **migration**: file berisi perintah SQL yang mengubah database **selangkah demi selangkah**.

Bayangkan renovasi rumah. Skema = gambar rumah yang diinginkan. Migration = daftar pekerjaan yang
dicatat berurutan: *"1. bangun kamar"*, *"2. tambah jendela di kamar"*, *"3. bongkar gudang"*.
Setiap tukang (setiap laptop, setiap server) mengerjakan daftar yang sama, sehingga semua rumah
akhirnya sama persis.

Kenapa tidak langsung ubah database saja?

- **Tim**: laptop Anda, laptop rekan, dan server produksi masing-masing punya database. Migration
  memastikan semuanya mengalami perubahan yang sama, dengan urutan yang sama.
- **Riwayat**: setiap perubahan tercatat di Git — siapa, kapan, dan apa.
- **Data aman**: perubahan ditulis sebagai langkah yang bisa dibaca dan diperiksa *sebelum* dijalankan.

## 4. Membuat migration pertama

```bash
npx prisma migrate dev --name buat_tabel_catatan
```

Prisma akan:

1. Membandingkan skema dengan database.
2. Membuat folder `prisma/migrations/20261210020251_buat_tabel_catatan/migration.sql` berisi SQL:

   ```sql
   CREATE TABLE "Catatan" (
       "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
       "isi" TEXT NOT NULL,
       "dibuat" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
   );
   ```
3. Menjalankan SQL itu ke database, dan mencatat di tabel khusus `_prisma_migrations` bahwa
   migration ini sudah dijalankan.
4. Membuat ulang *Prisma Client* (kode untuk `db.catatan.findMany()` dan kawan-kawan).

Folder `prisma/migrations/` **disimpan di Git**. Itulah "daftar pekerjaan renovasi" bersama.

## 5. Memakai database di API

```js
import { PrismaClient } from '@prisma/client'
const db = new PrismaClient()

app.get('/api/catatan', async () => db.catatan.findMany({ orderBy: { dibuat: 'desc' } }))

app.post('/api/catatan', async (request, reply) => {
  const isi = String(request.body?.isi || '').trim()
  if (!isi) return reply.code(400).send({ error: 'Isi catatan wajib diisi' })
  return db.catatan.create({ data: { isi } })
})
```

Lihat versi lengkap web + API di [`contoh/`](../contoh). Jalankan keduanya, tulis catatan, matikan
server, nyalakan lagi — catatannya masih ada. Itulah fungsi database.

Untuk melihat isi tabel tanpa kode: `npx prisma studio` (membuka tampilan seperti Excel di browser).

## 6. Mengubah tabel: migration kedua

Misalnya catatan perlu kolom `penting` (ya/tidak). Ubah skema:

```prisma
model Catatan {
  id      Int      @id @default(autoincrement())
  isi     String
  penting Boolean  @default(false)
  dibuat  DateTime @default(now())
}
```

Lalu:

```bash
npx prisma migrate dev --name catatan_penting
```

Folder migration baru muncul, berisi kira-kira `ALTER TABLE "Catatan" ADD COLUMN "penting" ...`.
Data lama **tetap ada**; semuanya mendapat `penting = false`.

## 7. Tiga perintah migration yang perlu dihafal

| Perintah | Kapan dipakai | Apa yang terjadi |
|----------|---------------|------------------|
| `prisma migrate dev --name xxx` | Di **laptop**, setelah Anda mengubah `schema.prisma` | Membuat file migration baru **dan** menjalankannya ke database laptop |
| `prisma migrate deploy` | Di **server produksi**, atau di laptop setelah `git pull` | Hanya **menjalankan** migration yang belum pernah dijalankan. Tidak membuat file baru |
| `prisma migrate status` | Kapan saja | Menampilkan migration mana yang sudah/belum dijalankan |

Di Simadani Alap: `pnpm db:migrate` = `prisma migrate deploy` (dijalankan dari folder `apps/api`).
Server Simadani juga menjalankan migration otomatis setiap kali API dinyalakan.

## 8. Aturan keselamatan (penting!)

1. **Backup dulu** sebelum menjalankan migration di database yang berisi data penting:

   ```bash
   pg_dump -Fc -f backup-sebelum-migrate.dump -d "$DATABASE_URL"
   # memulihkan bila perlu:
   pg_restore --clean --if-exists -d "$DATABASE_URL" backup-sebelum-migrate.dump
   ```
2. **Baca file `migration.sql`** sebelum menjalankannya. Waspadai kata `DROP TABLE`, `DROP COLUMN`,
   `DELETE` — itu menghapus data **permanen**.
3. **Jangan pernah** `prisma db push` atau `prisma migrate reset` di server produksi. `db push`
   mengubah database tanpa mencatat migration (riwayat jadi kacau); `migrate reset` **menghapus
   seluruh data**.
4. **Jangan mengedit migration yang sudah dijalankan** di server lain. Buat migration baru untuk
   memperbaikinya.
5. **Jangan pakai database sungguhan sebagai "shadow database"** (`--shadow-database-url`). Prisma
   menghapus dan membuat ulang database itu.
6. Setelah `git pull`, bila ada folder baru di `prisma/migrations/`, jalankan `pnpm db:migrate`.
   Gejala lupa migrate: error seperti *"The column `X` does not exist in the current database"*.

## Langkah dengan Claude

Buka folder `halo-api`. Hasil akhir bisa dibandingkan dengan [`contoh/halo-api`](../contoh/halo-api).

**Langkah 1** — ketik ke Claude:

> Tambahkan Prisma dengan SQLite ke proyek ini. Buat model Catatan (id, isi, dibuat) di prisma/schema.prisma, lalu buat migration pertama bernama buat_tabel_catatan. Tunjukkan dan jelaskan isi file migration.sql yang terbentuk.

✅ Cek: Folder prisma/migrations/…_buat_tabel_catatan ada.

**Langkah 2** — ketik ke Claude:

> Tambahkan route GET /api/catatan (daftar, terbaru dulu) dan POST /api/catatan (simpan, tolak 400 bila isi kosong) memakai Prisma Client.

✅ Cek: POST lalu GET menampilkan catatan yang disimpan.

**Langkah 3** — ketik ke Claude:

> Di halo-web, buat halaman catatan: form untuk menulis catatan dan daftar catatan di bawahnya.

✅ Cek: Catatan tetap ada setelah server dimatikan dan dinyalakan lagi.

**Langkah 4** — ketik ke Claude:

> Tambahkan kolom "penting" (boolean, default false) ke Catatan dengan migration baru bernama catatan_penting. Sebelum dijalankan, jelaskan apa yang terjadi pada data lama. Lalu tampilkan ⭐ untuk catatan penting di web.

✅ Cek: Migration kedua ada; data lama tetap ada.

**Langkah 5** — ketik ke Claude:

> Jalankan prisma migrate status dan jelaskan hasilnya. Lalu jelaskan beda migrate dev, migrate deploy, dan db push, serta mana yang aman untuk server produksi.

✅ Cek: Anda bisa menjelaskan kapan memakai migrate deploy.

Claude bisa keliru: baca perintah yang akan dijalankannya, jalankan aplikasinya, dan cek sendiri hasilnya.

## Coba sendiri

1. Tambahkan kolom `penting` seperti bagian 6. Jalankan migration-nya.
2. Ubah API agar `POST /api/catatan` menerima `penting`, dan web menampilkan ⭐ untuk catatan penting.
3. Jalankan `npx prisma migrate status`. Lalu buka `prisma/migrations/` dan baca kedua file SQL-nya.
