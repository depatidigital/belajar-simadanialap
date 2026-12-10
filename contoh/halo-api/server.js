// Server API sederhana dengan Fastify.
// Jalankan: npm run dev  →  buka http://localhost:4001/api/halo
import Fastify from 'fastify'
import { PrismaClient } from '@prisma/client'

const app = Fastify({ logger: true }) // logger: setiap request dicatat di terminal
const db = new PrismaClient() // penghubung ke database (lihat prisma/schema.prisma)

// 1. Route paling sederhana: GET /api/halo → mengembalikan JSON
app.get('/api/halo', async () => {
  return { pesan: 'Halo dari Fastify!', waktu: new Date().toISOString() }
})

// 2. Membaca data dari database: GET /api/catatan
app.get('/api/catatan', async () => {
  return db.catatan.findMany({ orderBy: { dibuat: 'desc' } })
})

// 3. Menyimpan data ke database: POST /api/catatan  body: { "isi": "..." }
app.post('/api/catatan', async (request, reply) => {
  const isi = String(request.body?.isi || '').trim()
  if (!isi) return reply.code(400).send({ error: 'Isi catatan wajib diisi' }) // validasi: jangan percaya input
  return db.catatan.create({ data: { isi } })
})

app.listen({ port: 4001 }).catch((err) => {
  app.log.error(err)
  process.exit(1)
})
