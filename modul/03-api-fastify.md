# Modul 3 — API pertama dengan Fastify

Tujuan: membuat server yang menjawab `GET /api/halo` dengan JSON. Hasil akhirnya ada di
[`contoh/halo-api`](../contoh/halo-api) (versi lengkap dengan database dari modul 5).

## 1. Buat proyek

```bash
mkdir halo-api
cd halo-api
npm init -y              # membuat package.json
npm install fastify      # mengunduh paket Fastify ke node_modules/
code .
```

Buka `package.json`, tambahkan dua hal:

```json
{
  "type": "module",
  "scripts": {
    "dev": "node --watch server.js"
  }
}
```

- `"type": "module"` — supaya bisa memakai `import` (gaya modern, sama dengan Simadani).
- `--watch` — server otomatis dimulai ulang setiap file disimpan.

## 2. Tulis server

Buat file `server.js`:

```js
import Fastify from 'fastify'

const app = Fastify({ logger: true })   // logger: setiap request tercatat di terminal

app.get('/api/halo', async () => {
  return { pesan: 'Halo dari Fastify!', waktu: new Date().toISOString() }
})

app.listen({ port: 4001 })
```

Baca baris demi baris:

1. `import Fastify` — mengambil paket Fastify.
2. `Fastify(...)` — membuat aplikasi server.
3. `app.get('/api/halo', fungsi)` — "bila ada request **GET** ke **/api/halo**, jalankan fungsi ini".
   Apa pun yang dikembalikan fungsi (`return`) dikirim sebagai JSON.
4. `app.listen({ port: 4001 })` — server mulai "mendengarkan" di port 4001.

> **Port** itu seperti nomor pintu. Satu komputer bisa menjalankan banyak server, masing-masing di
> pintu berbeda. Di Simadani: web di 4000, API di 4001.

## 3. Jalankan

```bash
npm run dev
```

Buka browser ke <http://localhost:4001/api/halo>. Anda akan melihat:

```json
{"pesan":"Halo dari Fastify!","waktu":"2026-12-10T02:02:56.923Z"}
```

`localhost` artinya "komputer ini sendiri". Hentikan server dengan `Ctrl + C`.

## 4. Menerima data (POST) dan memvalidasi

```js
app.post('/api/sapa', async (request, reply) => {
  const nama = String(request.body?.nama || '').trim()
  if (!nama) return reply.code(400).send({ error: 'Nama wajib diisi' })
  return { pesan: `Halo, ${nama}!` }
})
```

Coba dari terminal kedua (biarkan server tetap jalan):

```bash
curl -X POST -H "content-type: application/json" -d '{"nama":"Siti"}' http://localhost:4001/api/sapa
curl -X POST -H "content-type: application/json" -d '{}' http://localhost:4001/api/sapa
```

Yang kedua mendapat kode **400** dan pesan error. Inilah kebiasaan penting: **selalu periksa data
yang masuk** sebelum dipakai.

## Hubungannya dengan Simadani Alap

Simadani tidak menulis `app.get(...)` satu per satu. Setiap alamat API punya **satu file** di
`apps/api/src/routes/`, dan nama foldernya = alamatnya:

```
apps/api/src/routes/login/route.ts        →  POST /api/login
apps/api/src/routes/admin/employees/route.ts  →  GET/POST /api/admin/employees
apps/api/src/routes/admin/employees/[id]/route.ts →  /api/admin/employees/123  ([id] = bagian yang berubah)
```

Isi file route mengekspor fungsi dengan nama method-nya:

```ts
export async function GET(request: Request) {
  const me = await currentUser()                   // siapa yang login?
  if (!me) return fail('Unauthorized', 401)        // belum login → tolak
  return ok(await prisma.position.findMany())      // ambil data dari database
}
```

`apps/api/src/server.ts` membaca semua file itu saat start dan mendaftarkannya ke Fastify.

## Contoh prompt untuk Claude

Buka **folder proyek** yang tepat di VS Code dulu, lalu tanyakan ke Claude:

> Buat proyek Fastify sederhana di folder ini dengan route GET /api/halo yang mengembalikan JSON. Jelaskan setiap baris, lalu jalankan dan tunjukkan cara mengetesnya.

> Tambahkan route POST /api/tambah yang menjumlahkan a dan b. Tolak dengan status 400 bila bukan angka. Jelaskan kenapa validasi perlu dilakukan di server.

> Server saya error "EADDRINUSE: address already in use :::4001". Apa artinya dan bagaimana mengatasinya di Windows?

> Di repo simadanialap, jelaskan bagaimana file apps/api/src/routes/login/route.ts menjadi alamat POST /api/login.

## Coba sendiri

1. Tambahkan route `GET /api/jam` yang mengembalikan `{ jam: <jam sekarang> }`.
2. Tambahkan route `POST /api/tambah` yang menerima `{ "a": 2, "b": 3 }` dan mengembalikan
   `{ "hasil": 5 }`. Tolak dengan 400 bila `a` atau `b` bukan angka.
