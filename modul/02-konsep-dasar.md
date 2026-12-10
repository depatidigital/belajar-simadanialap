# Modul 2 — Konsep dasar

Sebelum menulis kode, pahami dulu "peta"-nya. Tidak perlu hafal; kembali ke halaman ini bila bingung.

## Program itu apa?

Program adalah **daftar perintah** yang dijalankan komputer secara berurutan, persis seperti resep
masakan. Bahasa pemrograman adalah bahasa untuk menulis resep itu supaya dimengerti komputer.

## JavaScript dan TypeScript

- **JavaScript (JS)** — bahasa yang dimengerti semua browser. Awalnya hanya untuk halaman web.
- **TypeScript (TS)** — JavaScript + **tipe data**. Kita menulis "variabel ini angka", "ini teks",
  dan editor langsung memberi tanda merah bila keliru *sebelum* program dijalankan.

```ts
// JavaScript
function halo(nama) { return 'Halo ' + nama }

// TypeScript: nama wajib teks, hasilnya teks
function halo(nama: string): string { return 'Halo ' + nama }
```

Simadani Alap ditulis dengan **TypeScript** (file `.ts` dan `.tsx`). Contoh di modul 3–5 memakai
JavaScript biasa supaya lebih ringan; bentuknya sama.

## Node.js

Browser bisa menjalankan JavaScript. **Node.js** membuat JavaScript bisa berjalan **di luar browser**:
di laptop dan di server. Dengan Node.js kita bisa membuat server API, membaca file, terhubung ke
database, dan sebagainya. Jadi satu bahasa (JavaScript/TypeScript) dipakai untuk web *dan* server.

## npm, pnpm, dan paket

Kita tidak menulis semuanya sendiri. Ribuan orang sudah membuat **paket** (library) siap pakai,
misalnya Fastify (server), React (tampilan), Prisma (database). `npm`/`pnpm` mengunduh paket itu.

- `package.json` — daftar paket yang dipakai proyek + perintah-perintah (`scripts`).
- `node_modules/` — folder hasil unduhan paket. Besar, **tidak** disimpan di Git; dibuat ulang dengan
  `npm install` / `pnpm install`.
- `npm run dev` — menjalankan perintah bernama `dev` dari `package.json`.

## Frontend, backend, database

| Bagian | Tugas | Di Simadani Alap |
|--------|-------|------------------|
| **Frontend** (web) | Apa yang dilihat & diklik pengguna | `apps/web` — React + Vite |
| **Backend** (API) | Aturan, keamanan, mengolah data | `apps/api` — Fastify + Node.js |
| **Database** | Menyimpan data secara permanen | PostgreSQL, diakses lewat Prisma |

Aturan penting: **frontend tidak boleh dipercaya**. Pengguna bisa mengubah apa saja di browsernya.
Semua pemeriksaan hak akses (misalnya "hanya admin boleh menghapus") harus ada di **backend**.

## HTTP, API, dan JSON

Browser dan server berbicara memakai **HTTP**: browser mengirim **request**, server membalas **response**.

```
GET  /api/catatan          → "berikan daftar catatan"
POST /api/catatan          → "simpan catatan baru" (datanya dikirim di body)
PUT  /api/catatan/5        → "ubah catatan nomor 5"
DELETE /api/catatan/5      → "hapus catatan nomor 5"
```

Kata pertama disebut **method**. Bagian `/api/...` disebut **path** atau **route**. Kumpulan route
yang disediakan server disebut **API**. Datanya biasanya berbentuk **JSON**:

```json
{ "id": 5, "isi": "Rapat jam 9", "dibuat": "2026-12-10T02:00:00Z" }
```

Server juga mengirim **kode status**: `200` berhasil, `400` data salah, `401` belum login,
`403` tidak berhak, `404` tidak ditemukan, `500` server error.

## Framework yang dipakai

| Nama | Jenis | Fungsi |
|------|-------|--------|
| **React** | Library tampilan | Menyusun halaman dari "komponen" (potongan tampilan yang bisa dipakai ulang) |
| **Vite** | Alat pengembangan web | Menjalankan web saat dikembangkan (reload otomatis) dan membungkusnya untuk produksi |
| **React Router** | Navigasi | Menentukan halaman mana yang tampil untuk alamat `/admin/inbox`, dst. |
| **Tailwind CSS** | Gaya tampilan | Memberi warna/jarak lewat kelas seperti `p-4 text-blue-600` |
| **Fastify** | Framework server | Menerima request HTTP dan menjalankan fungsi yang sesuai |
| **Prisma** | ORM database | Menulis query database dengan JavaScript; mengelola **migration** |
| **PostgreSQL** | Database | Menyimpan tabel-tabel data |

## Langkah dengan Claude

Masih di folder `belajar`. Tujuannya memahami konsep sambil mencoba langsung.

**Langkah 1** — ketik ke Claude:

> Jelaskan perbedaan frontend, backend, dan database memakai contoh aplikasi surat-menyurat kantor, untuk orang yang belum pernah ngoding.

✅ Cek: Anda bisa menjelaskan ulang ketiganya dengan kata-kata sendiri.

**Langkah 2** — ketik ke Claude:

> Buat file konsep.ts berisi fungsi halo(nama: string) lalu panggil dengan angka, misalnya halo(123). Tunjukkan tanda merah yang muncul di VS Code dan jelaskan kenapa TypeScript menolaknya.

✅ Cek: Anda melihat tanda merah di editor.

**Langkah 3** — ketik ke Claude:

> Jalankan npm init -y di folder ini, lalu jelaskan setiap bagian package.json yang terbentuk.

✅ Cek: File package.json ada dan Anda paham isinya.

Claude bisa keliru: baca perintah yang akan dijalankannya, jalankan aplikasinya, dan cek sendiri hasilnya.

## Coba sendiri

Buat file `latihan.js` di folder `belajar`, isi:

```js
const nama = 'Budi'
const umur = 30
console.log(`Halo ${nama}, tahun depan umur Anda ${umur + 1}`)
```

Jalankan di terminal: `node latihan.js`. Ubah nama dan umurnya, jalankan lagi.
