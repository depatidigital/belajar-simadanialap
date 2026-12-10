# Modul 1 — Persiapan laptop

Tujuan: laptop siap dipakai mengembangkan aplikasi. Kita memasang 4 hal dan membuat 1 akun.

| Alat | Fungsinya | Analogi |
|------|-----------|---------|
| **VS Code** | Tempat menulis dan membuka kode | Microsoft Word, tapi untuk kode |
| **Node.js** | Mesin yang menjalankan kode JavaScript di laptop/server | Mesin mobil |
| **Git** | Mencatat setiap perubahan kode, bisa kembali ke versi lama | "Riwayat versi" di Google Docs |
| **Akun GitHub / GitLab** | Tempat menyimpan kode secara online dan bekerja bersama tim | Google Drive untuk kode |
| **PostgreSQL** (nanti, modul 8) | Database: tempat menyimpan data aplikasi | Lemari arsip |

> Panduan ini memakai **Windows**. Untuk macOS/Linux langkahnya mirip; unduh versi untuk sistem Anda.

## 1. Pasang VS Code

1. Buka <https://code.visualstudio.com> → klik **Download for Windows**.
2. Jalankan file installer. Saat ada pilihan, centang:
   - ✅ *Add "Open with Code" action to Windows Explorer file context menu*
   - ✅ *Add to PATH*
3. Buka VS Code. Pasang ekstensi yang membantu (ikon kotak-kotak di kiri → cari → **Install**):
   - **Indonesian Language Pack** (opsional, menu jadi bahasa Indonesia)
   - **ESLint** — memberi tanda bila ada kode yang keliru
   - **Prisma** — mewarnai file skema database
   - **Tailwind CSS IntelliSense** — membantu menulis kelas tampilan (dipakai Simadani)

## 2. Pasang Node.js

1. Buka <https://nodejs.org> → unduh versi **LTS** (angka genap, misalnya 22 atau 24).
2. Jalankan installer, klik *Next* sampai selesai (biarkan pilihan bawaan).
3. Cek berhasil: buka **terminal** (lihat bagian 4) lalu ketik:

   ```bash
   node -v     # contoh hasil: v24.12.0
   npm -v      # contoh hasil: 11.6.2
   ```

   `npm` ikut terpasang bersama Node.js. Itu "toko aplikasi" untuk paket kode (dijelaskan di modul 2).

## 3. Pasang Git

1. Buka <https://git-scm.com/download/win> → unduh **64-bit Git for Windows Setup**.
2. Jalankan installer. Pilihan bawaan sudah baik. Pada layar *Choosing the default editor*, pilih
   **Use Visual Studio Code as Git's default editor**.
3. Cek: `git --version`
4. Perkenalkan diri ke Git (sekali saja, ganti dengan nama & email Anda):

   ```bash
   git config --global user.name "Nama Anda"
   git config --global user.email "email@anda.com"
   ```

## 4. Mengenal terminal

Terminal adalah jendela tempat kita **mengetik perintah** ke komputer. Di VS Code: menu
**Terminal → New Terminal** (atau `Ctrl + ` `). Pilih **Git Bash** di tombol ˅ sebelah tanda + agar
perintahnya sama dengan materi ini.

Perintah dasar yang sering dipakai:

| Perintah | Arti |
|----------|------|
| `pwd` | Saya sedang di folder mana? |
| `ls` | Isi folder ini apa saja? |
| `cd nama-folder` | Masuk ke folder |
| `cd ..` | Naik satu folder |
| `mkdir nama` | Buat folder baru |
| `code .` | Buka folder ini di VS Code |
| `Ctrl + C` | Hentikan program yang sedang berjalan |
| ↑ (panah atas) | Ulangi perintah sebelumnya |

## 5. Buat akun GitHub (dan GitLab)

- **GitHub**: <https://github.com/signup> — tempat repo materi ini berada.
- **GitLab**: <https://gitlab.com/users/sign_up> — tempat pengembangan tim Simadani Alap (repo privat; minta
  admin tim menambahkan akun Anda). Versi publik untuk belajar ada di GitHub.
- Aktifkan **verifikasi dua langkah (2FA)** di pengaturan akun. Kode pemerintah harus dijaga.

## 6. Proyek = satu folder (penting!)

Di VS Code, **satu proyek adalah satu folder**. Selalu buka **foldernya**, bukan file satuan:

- Menu **File → Open Folder…** → pilih folder proyek (misalnya `halo-api` atau `simadanialap`) → *Select Folder*.
- Atau dari terminal, di dalam folder itu: `code .`
- Bila VS Code bertanya *"Do you trust the authors of the files in this folder?"* → pilih **Yes, I trust** untuk proyek tim Anda sendiri.

Kenapa penting? Terminal, pencarian, Git, ekstensi, **dan Claude** bekerja berdasarkan folder yang
terbuka. Kalau Anda hanya membuka satu file, Claude tidak bisa melihat file lain di proyek, dan
terminal berada di folder yang salah. Cek nama folder di panel **Explorer** (kiri atas) sebelum mulai.

## 7. Pasang Claude Code di VS Code

Materi ini dikerjakan bersama **Claude**, asisten AI yang bisa membaca proyek, menjelaskan kode,
menjalankan perintah, dan menulis kode bersama Anda.

1. Buka panel **Extensions** (`Ctrl + Shift + X`), cari **Claude Code** (penerbit: Anthropic) → **Install**.
2. Masuk (login) dengan akun Claude Anda saat diminta.
3. Buka **folder proyek** (lihat bagian 6), lalu buka Claude dari ikon Claude di sisi kiri/kanan atau
   lewat `Ctrl + Shift + P` → ketik *Claude*.

**Claude tidak muncul?** Ekstensi bisa dalam keadaan aktif hanya untuk *workspace* (folder) tertentu,
tidak global. Di panel Extensions, klik **Claude Code**:

- Bila tombolnya **Enable** → klik untuk mengaktifkan di semua folder.
- Bila tertulis **Disabled (Workspace)** → klik ikon roda gigi ⚙ → **Enable (Workspace)** untuk folder ini.
- Setelah itu jalankan `Ctrl + Shift + P` → **Developer: Reload Window**.

Ulangi pemeriksaan ini setiap membuka folder proyek baru.

**Cara bekerja dengan Claude yang baik:**

- Jelaskan **tujuan**, bukan hanya perintah: "Saya ingin catatan bisa dihapus" lebih baik daripada "tulis kode delete".
- Minta **penjelasan** untuk setiap kode yang dibuatnya: "jelaskan baris per baris seperti ke pemula".
- **Jalankan dan cek sendiri** hasilnya. Claude bisa keliru; Anda yang bertanggung jawab atas kode.
- Jangan tempelkan password, isi `.env`, atau data pribadi warga ke dalam percakapan.

## 8. Pasang pnpm (dipakai Simadani Alap)

`pnpm` mirip `npm`, tetapi lebih hemat ruang dan cepat. Node.js sudah membawa alat bernama
*corepack* untuk memasangnya:

```bash
corepack enable
pnpm -v
```

Bila `corepack` ditolak (izin), jalankan: `npm install -g pnpm`.

## Langkah dengan Claude

Buka folder `belajar` di VS Code (File → Open Folder), buka panel Claude, lalu kerjakan langkah berikut berurutan.

**Langkah 1** — ketik ke Claude:

> Cek apakah Node.js, npm, Git, dan pnpm sudah terpasang di laptop ini dengan menjalankan perintah versinya. Jelaskan hasilnya untuk pemula. Bila ada yang belum terpasang, beri tahu langkah memasangnya di Windows.

✅ Cek: Keempat perintah menampilkan nomor versi.

**Langkah 2** — ketik ke Claude:

> Atur nama dan email Git saya: nama "<Nama Anda>", email "<email Anda>". Tunjukkan perintahnya lalu jalankan.

✅ Cek: `git config --global user.name` menampilkan nama Anda.

**Langkah 3** — ketik ke Claude:

> Buat file latihan.js di folder ini yang menampilkan "Halo, <nama saya>!" di terminal, lalu jalankan dengan node. Jelaskan setiap barisnya.

✅ Cek: Terminal menampilkan sapaan Anda.

Claude bisa keliru: baca perintah yang akan dijalankannya, jalankan aplikasinya, dan cek sendiri hasilnya.

## Coba sendiri

1. Buat folder `belajar` di Documents, buka di VS Code (`code .`), buka terminal di sana.
2. Jalankan `node -v`, `npm -v`, `git --version`, `pnpm -v` — keempatnya harus memberi nomor versi.
3. Ketik `node` lalu Enter. Anda masuk "ruang coba" JavaScript. Ketik `1 + 2` lalu Enter → `3`.
   Ketik `.exit` untuk keluar.

✅ Selesai bila keempat perintah di nomor 2 menampilkan versi.
