# Modul 6 — Git: menyimpan & berbagi kode

Git mencatat **riwayat** kode. Setiap titik simpan disebut **commit**. Kita bisa melihat siapa
mengubah apa, kembali ke versi lama, dan bekerja bersama tanpa saling menimpa.

## Istilah

| Istilah | Arti |
|---------|------|
| **Repository (repo)** | Folder proyek yang riwayatnya dicatat Git |
| **Commit** | Titik simpan: sekumpulan perubahan + pesan penjelasan |
| **Branch** | "Jalur kerja" terpisah. `main` = versi utama; fitur baru dikerjakan di branch sendiri |
| **Remote** | Salinan repo di internet (GitHub/GitLab), biasanya bernama `origin` |
| **Clone** | Mengunduh repo dari remote untuk pertama kali |
| **Pull** | Mengambil perubahan terbaru dari remote |
| **Push** | Mengirim commit Anda ke remote |
| **Merge Request / Pull Request** | Permintaan agar branch Anda digabung ke `main`, setelah diperiksa rekan |

## Alur kerja harian

```bash
git clone <alamat-repo>          # sekali saja di awal
cd nama-repo

git checkout main
git pull                         # ambil versi terbaru
git checkout -b fitur/tombol-balas   # buat branch baru untuk pekerjaan Anda

# ... ubah kode, jalankan, cek ...

git status                       # file apa saja yang berubah?
git diff                         # perubahan baris per baris
git add nama-file                # pilih file yang mau disimpan (atau: git add -A untuk semua)
git commit -m "feat: tombol Balas di kotak masuk"
git push -u origin fitur/tombol-balas
```

Lalu buka GitLab/GitHub → buat **Merge Request** dari branch Anda ke `main`. Rekan memeriksa,
memberi komentar, Anda perbaiki, lalu digabung.

## Pesan commit yang baik

Format yang dipakai: `jenis: ringkasan singkat`

- `feat:` fitur baru — `feat: notifikasi membuka surat langsung`
- `fix:` perbaikan bug — `fix: reset password gagal tersimpan`
- `docs:` dokumentasi, `refactor:` merapikan kode tanpa mengubah perilaku, `chore:` urusan kecil

Jelaskan **kenapa**, bukan hanya apa.

## Yang tidak boleh masuk Git

- `node_modules/` — dibuat ulang dengan `pnpm install`.
- File `.env` — berisi **password dan kunci rahasia**. Yang disimpan hanya `.env.example` (tanpa nilai asli).
- File database (`*.db`), dump backup (`*.dump`), log.

Semuanya diatur di file `.gitignore`. **Bila tidak sengaja meng-commit password, segera beri tahu tim**
— password itu harus diganti, menghapus commit saja tidak cukup.

## Di VS Code

Ikon cabang (Source Control) di kiri menampilkan file yang berubah. Klik `+` untuk *add*, tulis
pesan, klik ✓ *Commit*, lalu *Sync/Push*. Di pojok kiri bawah terlihat nama branch aktif.

## Langkah dengan Claude

Buka folder `belajar` (berisi `halo-api` dan `halo-web`).

**Langkah 1** — ketik ke Claude:

> Jadikan folder ini repository Git. Buat .gitignore yang mengecualikan node_modules, file database (*.db), dan .env. Lalu buat commit pertama dengan pesan yang baik.

✅ Cek: git log menampilkan satu commit; node_modules tidak ikut.

**Langkah 2** — ketik ke Claude:

> Buat branch fitur/hapus-catatan. Di branch itu tambahkan tombol hapus di setiap catatan (DELETE /api/catatan/:id, 404 bila tidak ada). Commit dengan pesan format "feat: …".

✅ Cek: Tombol hapus bekerja; commit ada di branch baru.

**Langkah 3** — ketik ke Claude:

> Saya sudah membuat repo kosong di GitHub: <alamat repo>. Hubungkan folder ini sebagai origin lalu push branch main dan fitur/hapus-catatan.

✅ Cek: Kedua branch terlihat di GitHub.

Claude bisa keliru: baca perintah yang akan dijalankannya, jalankan aplikasinya, dan cek sendiri hasilnya.

## Coba sendiri

1. Di folder `belajar`, jalankan `git init`, buat commit pertama untuk `halo-api` dan `halo-web`.
2. Buat repo kosong di GitHub Anda, ikuti petunjuk "push an existing repository".
3. Buat branch `latihan/kolom-penting`, kerjakan latihan modul 5 di sana, commit, push.
