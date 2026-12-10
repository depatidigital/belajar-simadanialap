# Modul 9 — Latihan bertahap

Kerjakan berurutan. Setiap latihan: buat branch, kerjakan, jalankan, commit, buat Merge Request.

## Tingkat 1 — di proyek latihan (`halo-api` + `halo-web`)

1. **Hapus catatan.** Tambahkan route `DELETE /api/catatan/:id` (Fastify: `request.params.id`) dan
   tombol 🗑 di setiap baris. Tolak dengan 404 bila id tidak ada.
2. **Kolom baru dengan migration.** Tambahkan kolom `kategori` (teks, boleh kosong). Buat migration,
   baca file SQL-nya, tampilkan kategori di web.
3. **Validasi.** Tolak catatan lebih dari 200 karakter, baik di web (pesan merah) **maupun** di API
   (status 400). Kenapa keduanya? Karena web bisa dilewati.
4. **Pencarian.** `GET /api/catatan?cari=rapat` hanya mengembalikan catatan yang mengandung kata itu
   (Prisma: `where: { isi: { contains: cari } }`).

## Tingkat 2 — membaca Simadani Alap (tanpa mengubah)

5. Buka `apps/api/src/routes/login/route.ts`. Tuliskan dengan kata-kata sendiri apa yang terjadi
   dari menerima email+password sampai mengembalikan token.
6. Cari di mana halaman `/admin/employees` berada. Halaman itu memanggil API apa saja? (Petunjuk:
   tab Network di DevTools.)
7. Di `apps/api/prisma/schema.prisma`, temukan `model OrganizationMember`. Apa arti
   `@@unique([userId, organizationId])`?
8. Buka satu folder di `apps/api/prisma/migrations/`. Migration itu mengubah apa?

## Tingkat 3 — perubahan kecil di Simadani Alap (didampingi)

9. Ubah satu teks tampilan (misalnya judul halaman) → jalankan → cek → commit → Merge Request.
10. Tambahkan route baca-saja yang mengembalikan jumlah pegawai di organisasi pengguna yang login.
    Wajib: `currentUser()` dan tolak 401 bila belum login.
11. Tambahkan kolom opsional pada satu tabel dengan migration baru, tampilkan di satu halaman.

## Contoh prompt untuk Claude

Buka **folder proyek** yang tepat di VS Code dulu, lalu tanyakan ke Claude:

> Saya mengerjakan latihan nomor 1 (hapus catatan). Jangan langsung menuliskan jawabannya; beri petunjuk bertahap dulu, lalu periksa kode saya.

> Periksa perubahan saya sebelum Merge Request menggunakan daftar periksa di modul 9.

> Buat route GET yang mengembalikan jumlah pegawai di organisasi pengguna yang login, dengan currentUser() dan penolakan 401. Jelaskan tiap langkah, lalu tunjukkan cara mengetesnya.

## Daftar periksa sebelum Merge Request

- [ ] Aplikasi jalan, fitur dicoba di browser, termasuk kasus gagal (data kosong, tidak berhak)
- [ ] `pnpm typecheck` tidak menambah error baru
- [ ] Bila ada migration: SQL sudah dibaca, tidak ada `DROP` yang tidak disengaja
- [ ] Tidak ada password/kunci/`.env` yang ikut ter-commit
- [ ] Pesan commit jelas: `feat: ...` / `fix: ...`
