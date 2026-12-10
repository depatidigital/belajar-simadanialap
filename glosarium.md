# Glosarium

| Istilah | Arti singkat |
|---------|--------------|
| **API** | Kumpulan "pintu" di server yang bisa dipanggil aplikasi lain, misalnya `GET /api/catatan` |
| **Backend** | Bagian di server: aturan, keamanan, data (`apps/api`) |
| **bcrypt** | Cara menyimpan password sebagai sidik acak; password asli tidak bisa dibaca kembali |
| **Branch** | Jalur kerja terpisah di Git |
| **Build** | Mengubah kode pengembangan menjadi file siap pakai di produksi |
| **Commit** | Titik simpan di Git, berisi perubahan + pesan |
| **Komponen (React)** | Potongan tampilan yang bisa dipakai ulang, ditulis sebagai fungsi |
| **Connection string** | Alamat lengkap database: `postgresql://user:pass@host:port/nama` |
| **Cookie** | Data kecil yang disimpan browser dan dikirim ke server di setiap request (dipakai untuk sesi login) |
| **Database** | Tempat menyimpan data permanen dalam tabel |
| **Deploy** | Memasang versi baru aplikasi ke server produksi |
| **DevTools** | Alat pengembang di browser (F12): Console, Network, dll. |
| **`.env`** | File pengaturan & rahasia (password database, kunci). Tidak disimpan di Git |
| **Endpoint / Route** | Satu alamat API tertentu, misalnya `POST /api/login` |
| **Framework** | Kerangka siap pakai yang menentukan cara menyusun aplikasi (Fastify, React) |
| **Frontend** | Bagian yang tampil di browser (`apps/web`) |
| **Hash** | Hasil pengacakan satu arah (lihat bcrypt) |
| **HTTP** | Bahasa percakapan browser ↔ server (request dan response) |
| **JSON** | Format data teks: `{ "nama": "Budi", "umur": 30 }` |
| **localhost** | "Komputer ini sendiri" |
| **Migration** | File berisi langkah perubahan struktur database, dijalankan berurutan di semua tempat |
| **Monorepo** | Satu repo berisi beberapa aplikasi (web + API) |
| **Node.js** | Mesin untuk menjalankan JavaScript di luar browser |
| **npm / pnpm** | Pengelola paket: mengunduh library dan menjalankan perintah proyek |
| **ORM** | Penghubung kode ↔ database tanpa menulis SQL langsung (Prisma) |
| **Paket / library** | Kode siap pakai buatan orang lain |
| **Port** | Nomor "pintu" sebuah server di komputer (4000, 4001, 5432) |
| **Prisma** | ORM yang dipakai; juga pengelola migration |
| **Production (produksi)** | Server sungguhan yang dipakai pengguna |
| **Proxy** | Perantara yang meneruskan request (Vite meneruskan `/api` ke Fastify) |
| **Repository (repo)** | Folder proyek beserta riwayat Git-nya |
| **Request / Response** | Permintaan dari browser / jawaban dari server |
| **Schema (Prisma)** | File yang mendefinisikan semua tabel dan kolom |
| **Seed** | Mengisi database dengan data awal |
| **Sesi (session)** | Tanda bahwa pengguna sudah login, disimpan di cookie |
| **SQL** | Bahasa perintah database (`SELECT`, `CREATE TABLE`, `ALTER TABLE`) |
| **Status code** | Kode hasil request: 200 OK, 400 data salah, 401 belum login, 403 tidak berhak, 404 tidak ada, 500 error server |
| **Terminal** | Jendela untuk mengetik perintah |
| **TTE** | Tanda Tangan Elektronik (di Simadani melalui BSrE) |
| **TypeScript** | JavaScript dengan tipe data, dicek sebelum dijalankan |
| **2FA** | Verifikasi dua langkah: password + kode dari aplikasi di ponsel |
