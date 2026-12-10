# Modul 4 — Web pertama dengan Vite + React

Tujuan: halaman web yang menampilkan pesan dari API modul 3. Hasil akhir:
[`contoh/halo-web`](../contoh/halo-web).

## 1. Buat proyek dengan Vite

Di folder `belajar` (sejajar dengan `halo-api`, **bukan** di dalamnya):

```bash
npm create vite@latest halo-web -- --template react
cd halo-web
npm install
npm run dev
```

Buka alamat yang tampil (biasanya <http://localhost:5173>). Anda melihat halaman contoh Vite.
Coba ubah teks di `src/App.jsx`, simpan — browser langsung berubah tanpa reload. Itu kerja Vite.

## 2. Kenali isi proyek

```
halo-web/
├── index.html        ← halaman kosong dengan <div id="root">
├── package.json
├── vite.config.js    ← pengaturan Vite
└── src/
    ├── main.jsx      ← titik awal: memasang <App /> ke #root
    └── App.jsx       ← komponen utama (yang kita ubah)
```

File `.jsx` = JavaScript yang boleh berisi tag mirip HTML. Di Simadani ekstensinya `.tsx`
(TypeScript + JSX).

## 3. Sambungkan ke API (proxy)

Web berjalan di satu port, API di port lain. Agar browser cukup memanggil `/api/...`, Vite kita
minta **meneruskan** semua request `/api` ke server Fastify. Ganti isi `vite.config.js`:

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 4000,
    proxy: { '/api': 'http://localhost:4001' },
  },
})
```

Simadani Alap memakai pengaturan yang sama (web 4000 → API 4001).

## 4. Ambil data dari API

Ganti `src/App.jsx`:

```jsx
import { useEffect, useState } from 'react'

export default function App() {
  const [halo, setHalo] = useState('memuat…')

  useEffect(() => {
    fetch('/api/halo')
      .then((r) => r.json())
      .then((data) => setHalo(data.pesan))
  }, [])

  return (
    <main>
      <h1>Halo Web</h1>
      <p>Pesan dari API: <b>{halo}</b></p>
    </main>
  )
}
```

- **Komponen** = fungsi yang mengembalikan tampilan (`App`).
- **`useState`** = data yang bila berubah membuat tampilan ikut berubah.
- **`useEffect(..., [])`** = jalankan sekali saat komponen pertama tampil.
- **`fetch`** = mengirim request HTTP dari browser.

Jalankan **dua terminal**:

```bash
# terminal 1
cd halo-api && npm run dev
# terminal 2
cd halo-web && npm run dev
```

Buka <http://localhost:4000>. Pesan "Halo dari Fastify!" tampil. 🎉 Anda baru saja membuat aplikasi
dengan pola yang sama seperti Simadani Alap.

## 5. Membuka DevTools

Tekan `F12` di Chrome:
- Tab **Console** — pesan error JavaScript.
- Tab **Network** — setiap request ke API, statusnya, dan isi jawabannya. Sangat berguna ketika
  "tombol tidak berfungsi": lihat request-nya mendapat status berapa dan pesan apa.

## Hubungannya dengan Simadani Alap

- Setiap halaman punya satu file di `apps/web/src/pages/`, dan foldernya = alamatnya:
  `pages/admin/inbox/page.tsx` → `/admin/inbox`. Daftar ini dirangkai di `apps/web/src/main.tsx`.
- Komponen yang dipakai banyak halaman ada di `apps/web/src/components/` (`components/ui/` untuk
  tombol, input, dialog standar).
- Gaya tampilan memakai **Tailwind**: `className="rounded-xl bg-white p-4 text-sm"`.

## Contoh prompt untuk Claude

Buka **folder proyek** yang tepat di VS Code dulu, lalu tanyakan ke Claude:

> Buat proyek Vite + React di folder halo-web, atur proxy /api ke http://localhost:4001, dan tampilkan pesan dari GET /api/halo. Jelaskan useState dan useEffect seperti ke pemula.

> Tambahkan tombol "Muat ulang" yang memanggil API lagi. Jelaskan apa yang terjadi saat tombol diklik.

> Halaman saya putih kosong. Bantu saya membaca error di DevTools (F12) tab Console: [tempel pesan error di sini]

> Di repo simadanialap, halaman /admin/inbox ada di file mana, dan komponen apa saja yang dipakainya?

## Coba sendiri

1. Tampilkan juga `waktu` dari API di bawah pesannya.
2. Tambahkan tombol "Muat ulang" yang memanggil `/api/halo` lagi saat diklik
   (`<button onClick={...}>`).
