# Modul 7 — Arsitektur Simadani Alap

Simadani Alap (*Sistem Administrasi Terintegrasi Aman dan Lengkap*) adalah aplikasi surat-menyurat
resmi Pemerintah Kabupaten Empat Lawang: membuat surat, persetujuan berjenjang, tanda tangan
elektronik (TTE), disposisi, arsip, data pegawai & organisasi, dan absensi. Aplikasi ini juga menjadi
**pintu login** untuk aplikasi lain (eHadir, Webmail).

## 1. Bentuknya sama dengan latihan Anda

| Latihan | Simadani Alap |
|---------|---------------|
| `halo-web` (Vite + React) | `apps/web` (Vite + React + TypeScript + Tailwind) |
| `halo-api` (Fastify) | `apps/api` (Fastify + TypeScript, dijalankan dengan `tsx`) |
| SQLite + Prisma | PostgreSQL + Prisma |
| proxy `/api` → 4001 | sama persis |

Karena web dan API ada di satu repo, repo ini disebut **monorepo** (dikelola dengan *pnpm workspace*).
Di produksi, **satu** proses Fastify melayani `/api/*` sekaligus file web hasil build, di port 4000.

## 2. Struktur folder

```
simadanialap/
├── package.json            perintah gabungan: pnpm dev:api, dev:web, build, db:migrate
├── pnpm-workspace.yaml     daftar paket: apps/*
├── apps/
│   ├── api/                BACKEND
│   │   ├── src/
│   │   │   ├── server.ts   memulai Fastify, mendaftarkan semua route
│   │   │   ├── boot.ts     tugas saat start (migrasi otomatis, penjadwal)
│   │   │   ├── routes/     satu folder = satu alamat API (route.ts)
│   │   │   └── lib/        aturan bisnis yang dipakai banyak route
│   │   ├── prisma/
│   │   │   ├── schema.prisma   bentuk semua tabel
│   │   │   ├── migrations/     riwayat perubahan database
│   │   │   └── seed.ts         data awal
│   │   ├── scripts/        skrip sekali jalan (pemeriksaan, perbaikan data)
│   │   └── .env            rahasia & pengaturan (TIDAK di Git; salin dari .env.example)
│   └── web/                FRONTEND
│       └── src/
│           ├── main.tsx        titik awal; membangun daftar halaman dari pages/
│           ├── auth-guard.tsx  mengarahkan ke /login bila belum masuk
│           ├── pages/          satu folder = satu alamat halaman (page.tsx)
│           ├── components/     komponen bersama (ui/ = tombol, input, dialog standar)
│           ├── hooks/          logika tampilan yang dipakai ulang (useNotifications, …)
│           └── lib/            utilitas web (sesi login, akun di perangkat, …)
├── README.md               "Peta kode" — baca ini dulu
└── CLAUDE.md               catatan arsitektur yang lebih rinci
```

## 3. Perjalanan satu klik

Contoh: pengguna membuka **Surat Masuk**.

```
1. Browser membuka /admin/inbox
      apps/web/src/pages/admin/inbox/page.tsx tampil
2. Halaman memanggil  fetch('/api/mail/letters?...')
3. Fastify (apps/api/src/server.ts) mencari file route yang cocok
      apps/api/src/routes/mail/letters/route.ts → fungsi GET
4. Route memeriksa siapa yang login:  const me = await currentUser()
      belum login → 401;  tidak berhak → 403
5. Route memanggil aturan di lib/ dan membaca database lewat Prisma
6. Hasil dikirim sebagai JSON → halaman menampilkan daftar surat
```

Ingat aturan modul 2: **pemeriksaan hak akses selalu di langkah 4 (API)**. `auth-guard.tsx` di web
hanya untuk kenyamanan (mengarahkan halaman), bukan pengaman.

## 4. Login dan sesi

```
/login (form) ──POST /api/login {email, password}──▶ cek password (bcrypt) ──▶ token
   │
   ├─ aplikasi ini:  POST /api/auth/login {token} ──▶ cookie "session" (httpOnly)
   └─ eHadir/Webmail: /login?redirect_uri=<alamat app> ──▶ <alamat app>?token=...
                      (hanya alamat yang terdaftar di ALLOWED_ORIGINS)
```

- Password disimpan sebagai **hash bcrypt**, tidak pernah teks asli.
- Setelah login: verifikasi dua langkah (2FA, Google Authenticator) bila diaktifkan.
- Di kode API: `currentUser()` (`lib/session.ts`). Di kode web: `useSession()` (`lib/session-client.tsx`).

## 5. Data utama (tabel)

| Tabel | Isi |
|-------|-----|
| `User` | Akun login: email dinas, password (hash), peran global |
| `Organization` | OPD dan bidang; hubungan induk & koordinasi (Dinas → Asisten → Setda → Bupati) |
| `OrganizationMember` | Keanggotaan orang di organisasi: **peran** (User/Admin OPD) dan **jabatan** di organisasi itu |
| `Employee` | Data kepegawaian: NIP, pangkat/golongan, jenis pegawai |
| `ConceptLetter` | Konsep surat yang sedang disusun dan disetujui |
| `Letter` | Surat resmi yang beredar (masuk/keluar), nomor, status |
| `Attendance` | Absensi (lokasi, foto, perangkat) |
| `AuditLog` | Catatan kejadian penting untuk keamanan |

**Kepala** sebuah unit ditentukan dari **jabatan**, bukan dari peran: orang yang jabatannya sama dengan
"Jabatan Pimpinan" organisasi itu (boleh dengan awalan Plt./Plh./Pj.).

## 6. Fitur besar dan letak kodenya

| Fitur | Web | API / lib |
|-------|-----|-----------|
| Membuat surat | `components/CreateLetterModal.tsx`, `pages/admin/compose/` | `routes/mail/letters/concept/`, `lib/letter-html.ts` |
| Aturan tata naskah (Permendagri 1/2023) | `components/letters/TataNaskahFields.tsx` | `lib/tata-naskah.ts` (satu sumber aturan) |
| Persetujuan & paraf | `pages/approval/[token]/` | `lib/approval-service.ts` |
| Tanda tangan elektronik (BSrE) | dialog TTE di halaman approval | `lib/tte.ts` |
| PDF surat | — | `lib/pdf-generator.ts` (Puppeteer) |
| Notifikasi (aplikasi, WhatsApp, email, push) | `hooks/useNotifications.ts` | `lib/notifications.ts` |
| Pegawai & organisasi | `pages/admin/employees/`, `pages/admin/organizations/` | `routes/admin/...` |
| Absensi (eHadir) | aplikasi eHadir terpisah | `routes/ehadir/`, `routes/attendance/` |

## 7. Kebiasaan di kode ini

- TypeScript di semua file. Alias `@/` = folder `src/` milik aplikasi itu sendiri.
- Satu aturan = satu tempat (misalnya tata naskah hanya di `lib/tata-naskah.ts`). Jangan menyalin aturan.
- Perubahan database selalu lewat **migration** (modul 5).
- Rahasia hanya di `.env`. Kode tidak boleh berisi password/kunci.
- Setelah mengubah kode: `pnpm typecheck`, jalankan, coba di browser, baru commit.

## Langkah dengan Claude

Buka folder **`simadanialap`** (hasil clone, modul 8). Langkah ini hanya membaca; jangan ubah apa pun.

**Langkah 1** — ketik ke Claude:

> Baca README.md dan CLAUDE.md di repo ini, lalu jelaskan arsitektur Simadani Alap untuk pemula dalam 10 poin. Bandingkan dengan proyek halo-web + halo-api saya.

✅ Cek: Anda bisa menunjuk mana web, API, dan skema database.

**Langkah 2** — ketik ke Claude:

> Telusuri apa yang terjadi saat pengguna membuka Surat Masuk: halaman web, request API, file route, pemeriksaan login, sampai query database. Sebutkan setiap file yang dilewati.

✅ Cek: Anda punya daftar file dari halaman sampai database.

**Langkah 3** — ketik ke Claude:

> Jelaskan bagaimana login bekerja di aplikasi ini (form login, /api/login, cookie session, 2FA). Tunjukkan file-filenya.

✅ Cek: Anda bisa menggambar alur login.

**Langkah 4** — ketik ke Claude:

> Bagaimana aplikasi menentukan siapa Kepala sebuah organisasi? Tunjukkan kodenya dan jelaskan.

✅ Cek: Anda paham hubungan jabatan dan "Jabatan Pimpinan".

Claude bisa keliru: baca perintah yang akan dijalankannya, jalankan aplikasinya, dan cek sendiri hasilnya.

