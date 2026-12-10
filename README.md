# Belajar Simadani Alap — dari nol sampai bisa ikut mengembangkan

Materi ini untuk **pemula yang belum pernah menulis kode sama sekali**. Kita mulai dari menyiapkan
laptop, membuat aplikasi kecil sendiri (web + API + database) sampai berjalan, lalu baru masuk ke
aplikasi **Simadani Alap** (aplikasi surat-menyurat Pemerintah Kabupaten Empat Lawang).

Ikuti berurutan. Materi ini dikerjakan **bersama Claude** (ekstensi Claude Code di VS Code, lihat modul 1). Setiap modul punya bagian **"Langkah dengan Claude"**: prompt yang Anda ketik ke Claude untuk membangun aplikasinya langkah demi langkah, beserta cara mengecek hasilnya. Bagian **"Coba sendiri"** dikerjakan tanpa bantuan, untuk menguji pemahaman.

| # | Modul | Isi | Waktu kira-kira |
|---|-------|-----|-----------------|
| 1 | [Persiapan laptop](modul/01-persiapan.md) | VS Code, Node.js, Git, akun GitHub, terminal | 1–2 jam |
| 2 | [Konsep dasar](modul/02-konsep-dasar.md) | Apa itu program, JavaScript/TypeScript, Node.js, npm, frontend–backend–database, HTTP & JSON | 1 jam |
| 3 | [API pertama dengan Fastify](modul/03-api-fastify.md) | Membuat server API dan menjalankannya | 1 jam |
| 4 | [Web pertama dengan Vite + React](modul/04-web-vite-react.md) | Membuat halaman web yang mengambil data dari API | 1–2 jam |
| 5 | [Database, Prisma & migration](modul/05-database-migration.md) | Tabel, skema, **apa itu migration dan cara menjalankannya** | 2 jam |
| 6 | [Git: menyimpan & berbagi kode](modul/06-git.md) | commit, branch, push, merge request | 1 jam |
| 7 | [Arsitektur Simadani Alap](modul/07-arsitektur-simadanialap.md) | Monorepo, alur request, struktur folder, login, fitur utama | 2 jam |
| 8 | [Menjalankan Simadani Alap di laptop](modul/08-menjalankan-simadanialap.md) | Clone, `.env`, database, migrate, jalankan | 1–2 jam |
| 9 | [Latihan](modul/09-latihan.md) | Tugas bertahap dari mudah ke sulit | — |
| — | [Glosarium](glosarium.md) | Arti istilah-istilah teknis | — |

**Kode Simadani Alap (publik):** <https://github.com/depatidigital/simadanialap>

**Slide presentasi:** [PDF](slides/materi-pemula-simadanialap.pdf) · [`slides/materi-pemula-simadanialap.pptx`](slides/materi-pemula-simadanialap.pptx)

**Contoh kode yang sudah jadi:** folder [`contoh/`](contoh/) — `halo-api` (Fastify + Prisma) dan
`halo-web` (Vite + React). Bila langkah Anda macet, bandingkan dengan contoh ini.

## Gambaran besar

```
  Browser (Chrome)                 Laptop / Server
 ┌──────────────┐   HTTP   ┌────────────────────┐   SQL   ┌────────────┐
 │  Web (React) │ ───────▶ │  API (Fastify)     │ ──────▶ │  Database  │
 │  tampilan    │ ◀─────── │  aturan & data     │ ◀────── │ PostgreSQL │
 └──────────────┘   JSON   └────────────────────┘         └────────────┘
   apps/web                   apps/api                    tabel-tabel
```

Aplikasi kecil di modul 3–5 punya bentuk yang **persis sama** dengan Simadani Alap, hanya jauh lebih
kecil. Kalau Anda paham `halo-web` + `halo-api`, Anda sudah paham kerangka Simadani Alap.

## Butuh bantuan?

- Baca pesan error dengan teliti — biasanya sudah menyebut penyebabnya.
- Salin pesan error ke mesin pencari atau asisten AI, sertakan perintah yang Anda jalankan.
- Tanyakan ke tim dengan menyertakan: apa yang dijalankan, apa yang diharapkan, dan pesan error lengkap.
