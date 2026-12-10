// Membangun slides/materi-pemula-simadanialap.pptx — jalankan: npm install && npm run build
const pptxgen = require('pptxgenjs')
const path = require('path')

const THEME = {
  name: 'Belajar Simadani',
  headFontFace: 'Cambria',
  bodyFontFace: 'Calibri',
  colors: {
    dk1: '1B2A2F', lt1: 'FFFFFF', dk2: '0F4C5C', lt2: 'EEF4F5',
    accent1: '0F4C5C', accent2: 'E09F3E', accent3: '2A9D8F', accent4: '9E2A2B', accent5: '5C7A84', accent6: 'D7E6E9',
    hlink: '0F6C80', folHlink: '5C7A84',
  },
}

const pres = new pptxgen()
pres.layout = 'LAYOUT_WIDE' // 13.33 x 7.5
pres.title = 'Belajar Simadani Alap — dari nol'
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace }
const C = pres.SchemeColor
const W = 13.33
const CODE = 'Courier New'

pres.defineSlideMaster({
  title: 'JUDUL',
  background: { color: C.text2 },
  objects: [
    { placeholder: { options: { name: 'title', type: 'title', x: 0.8, y: 2.2, w: 11.7, h: 1.6, fontSize: 44, bold: true, color: C.background1, valign: 'bottom', align: 'left' }, text: '' } },
    { placeholder: { options: { name: 'body', type: 'body', x: 0.8, y: 3.95, w: 11.7, h: 1.2, fontSize: 20, color: C.accent6, valign: 'top' }, text: '' } },
  ],
})
pres.defineSlideMaster({
  title: 'BAGIAN',
  background: { color: C.text2 },
  objects: [
    { placeholder: { options: { name: 'title', type: 'title', x: 2.6, y: 2.6, w: 10, h: 1.3, fontSize: 40, bold: true, color: C.background1, valign: 'middle', align: 'left' }, text: '' } },
    { placeholder: { options: { name: 'body', type: 'body', x: 2.6, y: 3.9, w: 10, h: 1, fontSize: 18, color: C.accent6, valign: 'top' }, text: '' } },
  ],
})
pres.defineSlideMaster({
  title: 'ISI',
  background: { color: C.background1 },
  objects: [
    { placeholder: { options: { name: 'title', type: 'title', x: 0.6, y: 0.35, w: 12.1, h: 0.9, fontSize: 32, bold: true, color: C.text2, valign: 'middle' }, text: '' } },
  ],
  slideNumber: { x: 12.3, y: 6.95, w: 0.6, h: 0.35, fontSize: 10, color: C.accent5 },
})

// ---------- helpers ----------
const T = (s, text, o) => s.addText(text, { isTextBox: true, fontSize: 16, color: C.text1, valign: 'top', ...o })
const circle = (s, x, y, d, label, fill = C.accent2) => {
  s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: fill }, line: { color: fill } })
  T(s, String(label), { x, y, w: d, h: d, fontSize: d > 0.7 ? 22 : 16, bold: true, color: C.background1, align: 'center', valign: 'middle', margin: 0 })
}
const card = (s, x, y, w, h, fill = C.background2) =>
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.12, fill: { color: fill }, line: { color: fill } })
const code = (s, x, y, w, h, text, fs = 14) => {
  card(s, x, y, w, h, C.text1)
  T(s, text, { x: x + 0.2, y: y + 0.15, w: w - 0.4, h: h - 0.3, fontFace: CODE, fontSize: fs, color: C.background1 })
}
const arrow = (s, x, y, w) => s.addShape(pres.shapes.RIGHT_ARROW, { x, y, w, h: 0.4, fill: { color: C.accent2 }, line: { color: C.accent2 } })

let sec = ''
const section = (title, sub, n) => {
  sec = title
  pres.addSection({ title })
  const s = pres.addSlide({ masterName: 'BAGIAN', sectionTitle: sec })
  circle(s, 0.9, 2.75, 1.3, n)
  s.addText(title, { placeholder: 'title' })
  s.addText(sub, { placeholder: 'body' })
  return s
}
const slide = (title) => {
  const s = pres.addSlide({ masterName: 'ISI', sectionTitle: sec })
  s.addText(title, { placeholder: 'title' })
  return s
}
// kartu bernomor: items = [[judul, isi], ...] dalam grid
const grid = (s, items, cols, { y = 1.5, h = 2.4, numFill = C.accent2 } = {}) => {
  const gap = 0.3, x0 = 0.6, w = (12.1 - gap * (cols - 1)) / cols
  items.forEach(([head, body], i) => {
    const x = x0 + (i % cols) * (w + gap), yy = y + Math.floor(i / cols) * (h + gap)
    card(s, x, yy, w, h)
    circle(s, x + 0.25, yy + 0.25, 0.6, i + 1, numFill)
    T(s, head, { x: x + 1.0, y: yy + 0.25, w: w - 1.2, h: 0.6, fontSize: 18, bold: true, color: C.text2, valign: 'middle', margin: 0 })
    T(s, body, { x: x + 0.25, y: yy + 1.0, w: w - 0.5, h: h - 1.15, fontSize: 14, margin: 0 })
  })
}
// alur langkah horizontal
const flow = (s, steps, y = 2.2, h = 2.6) => {
  const n = steps.length, aw = 0.45, gap = 0.12, w = (12.1 - (n - 1) * (aw + 2 * gap)) / n
  steps.forEach(([head, body], i) => {
    const x = 0.6 + i * (w + aw + 2 * gap)
    card(s, x, y, w, h)
    circle(s, x + w / 2 - 0.3, y + 0.25, 0.6, i + 1)
    T(s, head, { x: x + 0.15, y: y + 1.0, w: w - 0.3, h: 0.5, fontSize: 16, bold: true, color: C.text2, align: 'center', margin: 0 })
    T(s, body, { x: x + 0.15, y: y + 1.5, w: w - 0.3, h: h - 1.6, fontSize: 13, align: 'center', margin: 0 })
    if (i < n - 1) arrow(s, x + w + gap, y + h / 2 - 0.2, aw)
  })
}
const note = (s, text, y = 6.35) => {
  card(s, 0.6, y, 12.1, 0.6, C.accent6)
  T(s, text, { x: 0.85, y, w: 11.6, h: 0.6, fontSize: 15, color: C.text2, valign: 'middle', margin: 0 })
}

const ask = (title, intro, ps) => {
  const s = slide(title)
  T(s, intro, { x: 0.6, y: 1.3, w: 12.1, h: 0.45, fontSize: 15, italic: true, color: C.accent5, margin: 0 })
  const h = Math.min(1.1, (4.45 - (ps.length - 1) * 0.15) / ps.length)
  ps.forEach((p, i) => {
    const y = 1.85 + i * (h + 0.15)
    card(s, 0.6, y, 12.1, h)
    circle(s, 0.8, y + (h - 0.6) / 2, 0.6, i + 1, C.accent3)
    T(s, p, { x: 1.65, y, w: 10.8, h, fontSize: 14, valign: 'middle', margin: 0 })
  })
  note(s, 'Ketik setiap langkah ke panel Claude, baca perintah yang akan dijalankan, lalu jalankan & cek sendiri hasilnya.', 6.5)
}

// ---------- 1. Judul ----------
pres.addSection({ title: 'Pembuka' }); sec = 'Pembuka'
{
  const s = pres.addSlide({ masterName: 'JUDUL', sectionTitle: sec })
  s.addText('Belajar Simadani Alap dari Nol', { placeholder: 'title' })
  s.addText('Dari laptop kosong sampai ikut mengembangkan aplikasi surat-menyurat Pemkab Empat Lawang — bersama Claude', { placeholder: 'body' })
  T(s, 'github.com/depatidigital/belajar-simadanialap', { x: 0.8, y: 6.4, w: 8, h: 0.5, fontSize: 16, color: C.accent2, margin: 0 })
  s.addNotes('Materi untuk peserta yang belum pernah menulis kode. Semua langkah ada di repo; slide ini ringkasannya.')
}
{
  const s = slide('Peta belajar: kecil dulu, baru Simadani')
  flow(s, [
    ['Persiapan', 'VS Code, Node.js, Git, Claude'],
    ['Konsep', 'Frontend, backend, database, HTTP'],
    ['API', 'Server pertama dengan Fastify'],
    ['Web', 'Halaman pertama dengan Vite + React'],
    ['Database', 'Prisma & migration'],
    ['Simadani', 'Arsitektur, jalankan, latihan'],
  ], 2.0, 3.0)
  note(s, 'Aplikasi latihan (halo-web + halo-api) punya bentuk yang sama dengan Simadani Alap — hanya jauh lebih kecil.')
}

// ---------- Persiapan ----------
section('Persiapan laptop', 'Alat kerja seorang pengembang', 1)
{
  const s = slide('Enam hal yang dipasang')
  grid(s, [
    ['VS Code', 'Tempat menulis kode.\ncode.visualstudio.com'],
    ['Node.js (LTS)', 'Mesin yang menjalankan JavaScript.\nnodejs.org'],
    ['Git', 'Mencatat riwayat kode.\ngit-scm.com'],
    ['Akun GitHub / GitLab', 'Menyimpan kode online & kerja tim. Aktifkan 2FA.'],
    ['Claude Code', 'Asisten AI di VS Code: menjelaskan & menulis kode bersama Anda.'],
    ['pnpm', 'Pengelola paket yang dipakai Simadani.\ncorepack enable'],
  ], 3, { h: 2.2 })
  s.addNotes('Cek berhasil: node -v, npm -v, git --version, pnpm -v.')
}
{
  const s = slide('Satu proyek = satu folder')
  card(s, 0.6, 1.5, 5.9, 4.6)
  T(s, 'Selalu buka FOLDER, bukan file', { x: 0.9, y: 1.7, w: 5.3, h: 0.5, fontSize: 20, bold: true, color: C.text2, margin: 0 })
  T(s, [
    { text: 'File → Open Folder… → pilih folder proyek', options: { bullet: true, breakLine: true } },
    { text: 'atau di terminal, dalam folder itu: code .', options: { bullet: true, breakLine: true } },
    { text: '"Trust the authors?" → Yes, untuk proyek tim', options: { bullet: true, breakLine: true } },
    { text: 'Cek nama folder di panel Explorer sebelum mulai', options: { bullet: true } },
  ], { x: 0.9, y: 2.4, w: 5.3, h: 3.5, fontSize: 16, paraSpaceAfter: 10, margin: 0 })
  card(s, 6.8, 1.5, 5.9, 4.6, C.text2)
  T(s, 'Kenapa penting?', { x: 7.1, y: 1.7, w: 5.3, h: 0.5, fontSize: 20, bold: true, color: C.accent2, margin: 0 })
  T(s, 'Terminal, pencarian, Git, ekstensi, dan Claude bekerja berdasarkan folder yang terbuka.\n\nBuka satu file saja → Claude tidak melihat file lain, terminal di folder yang salah.', { x: 7.1, y: 2.4, w: 5.3, h: 3.5, fontSize: 16, color: C.background1, margin: 0 })
}
{
  const s = slide('Claude Code di VS Code')
  flow(s, [
    ['Install', 'Extensions (Ctrl+Shift+X) → cari "Claude Code" → Install'],
    ['Login', 'Masuk dengan akun Claude saat diminta'],
    ['Buka folder', 'File → Open Folder… proyek Anda'],
    ['Mulai', 'Klik ikon Claude, tulis tujuan Anda'],
  ], 1.5, 2.3)
  card(s, 0.6, 4.1, 12.1, 2.1, C.accent6)
  T(s, 'Claude tidak muncul?', { x: 0.9, y: 4.25, w: 11.5, h: 0.45, fontSize: 18, bold: true, color: C.accent4, margin: 0 })
  T(s, [
    { text: 'Ekstensi bisa aktif hanya untuk workspace (folder) tertentu, bukan global.', options: { bullet: true, breakLine: true } },
    { text: 'Extensions → Claude Code → Enable, atau ⚙ → Enable (Workspace) untuk folder ini.', options: { bullet: true, breakLine: true } },
    { text: 'Lalu Ctrl+Shift+P → Developer: Reload Window. Ulangi tiap membuka folder proyek baru.', options: { bullet: true } },
  ], { x: 0.9, y: 4.75, w: 11.5, h: 1.4, fontSize: 15, paraSpaceAfter: 4, margin: 0 })
}
{
  const s = slide('Terminal: mengetik perintah ke komputer')
  const rows = [['pwd', 'Saya di folder mana?'], ['ls', 'Isi folder ini apa?'], ['cd nama', 'Masuk ke folder'], ['cd ..', 'Naik satu folder'], ['mkdir nama', 'Buat folder'], ['code .', 'Buka folder ini di VS Code'], ['Ctrl + C', 'Hentikan program yang berjalan']]
  s.addTable(rows.map(([a, b]) => [{ text: a, options: { fontFace: CODE, bold: true, color: C.text2 } }, { text: b }]), {
    x: 0.6, y: 1.5, w: 6.4, colW: [2.2, 4.2], fontSize: 16, color: C.text1, rowH: 0.6, border: { type: 'solid', pt: 1, color: 'D7E6E9' }, fill: { color: 'FFFFFF' },
  })
  code(s, 7.4, 1.5, 5.3, 4.2, '$ node -v\nv24.12.0\n$ npm -v\n11.6.2\n$ git --version\ngit version 2.x\n$ pnpm -v\n10.33.0', 18)
  T(s, 'Di VS Code: Terminal → New Terminal, pilih Git Bash', { x: 7.4, y: 5.85, w: 5.3, h: 0.5, fontSize: 14, color: C.accent5, margin: 0 })
}

ask("Kerjakan dengan Claude: persiapan", "Buka folder \"belajar\" di VS Code (File → Open Folder), buka panel Claude.", ["Cek apakah Node.js, npm, Git, dan pnpm sudah terpasang dengan menjalankan perintah versinya. Jelaskan hasilnya; bila ada yang belum, beri tahu cara memasangnya.","Atur nama dan email Git saya: \"<Nama Anda>\", \"<email Anda>\". Tunjukkan perintahnya lalu jalankan.","Buat file latihan.js yang menampilkan \"Halo, <nama saya>!\" lalu jalankan dengan node. Jelaskan setiap barisnya."])

// ---------- Konsep ----------
section('Konsep dasar', 'Peta sebelum menulis kode', 2)
{
  const s = slide('Tiga bagian sebuah aplikasi')
  const box = (x, head, sub, folder) => {
    card(s, x, 1.8, 3.4, 2.8, C.text2)
    T(s, head, { x: x + 0.2, y: 2.0, w: 3.0, h: 0.6, fontSize: 22, bold: true, color: C.background1, align: 'center', margin: 0 })
    T(s, sub, { x: x + 0.2, y: 2.7, w: 3.0, h: 1.2, fontSize: 15, color: C.accent6, align: 'center', margin: 0 })
    T(s, folder, { x: x + 0.2, y: 3.9, w: 3.0, h: 0.5, fontSize: 14, fontFace: CODE, color: C.accent2, align: 'center', margin: 0 })
  }
  box(0.6, 'Frontend', 'Yang dilihat & diklik\nReact + Vite', 'apps/web')
  arrow(s, 4.15, 3.0, 0.75)
  box(5.0, 'Backend (API)', 'Aturan, keamanan, data\nFastify + Node.js', 'apps/api')
  arrow(s, 8.55, 3.0, 0.75)
  box(9.35, 'Database', 'Menyimpan data permanen\nPostgreSQL + Prisma', 'tabel-tabel')
  T(s, 'HTTP (JSON)', { x: 3.9, y: 3.45, w: 1.3, h: 0.4, fontSize: 12, color: C.accent5, align: 'center', margin: 0 })
  T(s, 'SQL', { x: 8.3, y: 3.45, w: 1.3, h: 0.4, fontSize: 12, color: C.accent5, align: 'center', margin: 0 })
  note(s, 'Aturan emas: frontend tidak boleh dipercaya. Pemeriksaan hak akses selalu di backend.', 5.2)
}
{
  const s = slide('JavaScript, TypeScript, dan Node.js')
  grid(s, [
    ['JavaScript', 'Bahasa yang dimengerti semua browser.'],
    ['TypeScript', 'JavaScript + tipe data. Kesalahan ketahuan sebelum program jalan. Simadani memakai ini (.ts, .tsx).'],
    ['Node.js', 'Menjalankan JavaScript di luar browser: di laptop & server.'],
    ['npm / pnpm', 'Mengunduh paket siap pakai. package.json = daftar paket; node_modules = hasil unduhan.'],
  ], 2, { h: 1.7 })
  code(s, 0.6, 5.5, 12.1, 0.9, "function halo(nama: string): string { return 'Halo ' + nama }   // TypeScript", 16)
}
{
  const s = slide('HTTP: browser bertanya, server menjawab')
  const rows = [['GET', '/api/catatan', 'Berikan daftar catatan'], ['POST', '/api/catatan', 'Simpan catatan baru'], ['PUT', '/api/catatan/5', 'Ubah catatan nomor 5'], ['DELETE', '/api/catatan/5', 'Hapus catatan nomor 5']]
  s.addTable([['Method', 'Path', 'Artinya'].map((t) => ({ text: t, options: { bold: true, color: 'FFFFFF', fill: { color: '0F4C5C' } } })),
    ...rows.map(([a, b, c]) => [{ text: a, options: { bold: true, color: C.accent4 } }, { text: b, options: { fontFace: CODE } }, { text: c }])], {
    x: 0.6, y: 1.5, w: 7.2, colW: [1.4, 2.6, 3.2], fontSize: 15, color: C.text1, rowH: 0.55, border: { type: 'solid', pt: 1, color: 'D7E6E9' },
  })
  const codes = [['200', 'Berhasil', C.accent3], ['400', 'Data salah', C.accent2], ['401', 'Belum login', C.accent2], ['403', 'Tidak berhak', C.accent4], ['404', 'Tidak ada', C.accent5], ['500', 'Server error', C.accent4]]
  codes.forEach(([n, t, f], i) => {
    const y = 1.5 + i * 0.75
    circle(s, 8.3, y, 0.62, '', f)
    T(s, n, { x: 8.3, y, w: 0.62, h: 0.62, fontSize: 13, bold: true, color: C.background1, align: 'center', valign: 'middle', margin: 0 })
    T(s, t, { x: 9.1, y, w: 3.5, h: 0.62, fontSize: 16, valign: 'middle', margin: 0 })
  })
  code(s, 0.6, 4.6, 7.2, 1.2, '{ "id": 5, "isi": "Rapat jam 9" }    ← JSON', 16)
}
{
  const s = slide('Framework yang dipakai Simadani Alap')
  grid(s, [
    ['React', 'Menyusun halaman dari komponen'],
    ['Vite', 'Menjalankan web saat dikembangkan & membungkus untuk produksi'],
    ['Tailwind CSS', 'Gaya tampilan lewat kelas: p-4 text-sm'],
    ['Fastify', 'Server API: menerima request, menjalankan fungsi'],
    ['Prisma', 'Akses database dengan kode + mengelola migration'],
    ['PostgreSQL', 'Database tempat semua tabel'],
  ], 3, { h: 2.2 })
}

ask("Kerjakan dengan Claude: konsep", "Masih di folder \"belajar\" — pahami konsep sambil mencoba langsung.", ["Jelaskan perbedaan frontend, backend, dan database memakai contoh aplikasi surat-menyurat kantor, untuk orang yang belum pernah ngoding.","Buat konsep.ts berisi fungsi halo(nama: string) lalu panggil dengan halo(123). Tunjukkan tanda merah di VS Code dan jelaskan kenapa.","Jalankan npm init -y di folder ini, lalu jelaskan setiap bagian package.json yang terbentuk."])

// ---------- Praktik ----------
section('Praktik: API + Web', 'Membuat aplikasi kecil sampai jalan', 3)
{
  const s = slide('API pertama dengan Fastify')
  code(s, 0.6, 1.5, 7.3, 4.0, "import Fastify from 'fastify'\n\nconst app = Fastify({ logger: true })\n\napp.get('/api/halo', async () => {\n  return { pesan: 'Halo dari Fastify!' }\n})\n\napp.listen({ port: 4001 })", 16)
  card(s, 8.2, 1.5, 4.5, 4.0)
  T(s, 'Jalankan', { x: 8.45, y: 1.7, w: 4, h: 0.45, fontSize: 18, bold: true, color: C.text2, margin: 0 })
  T(s, [
    { text: 'npm init -y', options: { fontFace: CODE, breakLine: true } },
    { text: 'npm install fastify', options: { fontFace: CODE, breakLine: true } },
    { text: 'npm run dev', options: { fontFace: CODE, breakLine: true } },
    { text: ' ', options: { breakLine: true } },
    { text: 'Buka: localhost:4001/api/halo', options: { bold: true } },
  ], { x: 8.45, y: 2.3, w: 4, h: 3, fontSize: 15, margin: 0 })
  note(s, 'Simadani: satu file per alamat — apps/api/src/routes/login/route.ts  →  POST /api/login', 5.8)
}
{
  const s = slide('Web pertama dengan Vite + React')
  code(s, 0.6, 1.5, 7.3, 4.3, "export default function App() {\n  const [halo, setHalo] = useState('memuat…')\n\n  useEffect(() => {\n    fetch('/api/halo')\n      .then((r) => r.json())\n      .then((d) => setHalo(d.pesan))\n  }, [])\n\n  return <h1>{halo}</h1>\n}", 15)
  grid2(s)
  function grid2(s) {
    const items = [['Komponen', 'Fungsi yang mengembalikan tampilan'], ['useState', 'Data yang mengubah tampilan'], ['useEffect', 'Jalankan saat halaman dibuka'], ['fetch', 'Kirim request ke API']]
    items.forEach(([h, b], i) => {
      const y = 1.5 + i * 1.1
      card(s, 8.2, y, 4.5, 0.95)
      T(s, h, { x: 8.4, y: y + 0.1, w: 4.1, h: 0.35, fontSize: 16, bold: true, color: C.text2, margin: 0 })
      T(s, b, { x: 8.4, y: y + 0.48, w: 4.1, h: 0.4, fontSize: 14, margin: 0 })
    })
  }
  note(s, 'npm create vite@latest halo-web -- --template react   →   npm install   →   npm run dev', 6.1)
}
{
  const s = slide('Menyambungkan web dan API: proxy')
  const box = (x, head, sub) => {
    card(s, x, 2.0, 3.3, 1.8, C.text2)
    T(s, head, { x: x + 0.2, y: 2.15, w: 2.9, h: 0.6, fontSize: 20, bold: true, color: C.background1, align: 'center', margin: 0 })
    T(s, sub, { x: x + 0.2, y: 2.8, w: 2.9, h: 0.8, fontSize: 15, color: C.accent6, align: 'center', margin: 0 })
  }
  box(0.6, 'Browser', 'fetch("/api/halo")')
  arrow(s, 4.1, 2.7, 0.8)
  box(5.0, 'Vite :4000', 'meneruskan /api/*')
  arrow(s, 8.5, 2.7, 0.8)
  box(9.4, 'Fastify :4001', 'menjawab JSON')
  code(s, 0.6, 4.3, 12.1, 1.3, "// vite.config.js\nserver: { port: 4000, proxy: { '/api': 'http://localhost:4001' } }", 16)
  note(s, 'Jalankan di dua terminal: npm run dev di halo-api dan di halo-web. Simadani memakai pengaturan yang sama.', 5.95)
}

ask("Kerjakan dengan Claude: API + web", "Buka folder halo-api dulu, lalu folder halo-web (sejajar) untuk langkah 3–4.", ["Buatkan aplikasi API Fastify di folder ini: \"type\": \"module\", script dev dengan node --watch, server.js dengan GET /api/halo → JSON { pesan, waktu } di port 4001. Install, jalankan, jelaskan tiap baris.","Tambahkan POST /api/sapa yang menerima { nama } dan membalas \"Halo, <nama>!\". Tolak 400 bila nama kosong. Tunjukkan cara mengetesnya dengan curl.","Buatkan aplikasi React dengan Vite di folder ini: port 4000, proxy /api ke localhost:4001. Tampilkan pesan dari /api/halo; jelaskan useState, useEffect, fetch.","Tambahkan form nama + tombol \"Sapa\" yang memanggil POST /api/sapa dan menampilkan balasannya; tampilkan error merah bila nama kosong."])

// ---------- Database ----------
section('Database & migration', 'Data yang tersimpan permanen', 4)
{
  const s = slide('Skema Prisma: rencana bentuk tabel')
  code(s, 0.6, 1.5, 6.2, 3.0, 'model Catatan {\n  id     Int      @id\n                  @default(autoincrement())\n  isi    String\n  dibuat DateTime @default(now())\n}', 15)
  s.addTable([['id', 'isi', 'dibuat'].map((t) => ({ text: t, options: { bold: true, color: 'FFFFFF', fill: { color: '0F4C5C' } } })), ['1', 'Rapat jam 9', '10-12 08:00'], ['2', 'Kirim surat ke Dinas', '10-12 09:30']], {
    x: 7.2, y: 1.5, w: 5.5, colW: [0.7, 2.9, 1.9], fontSize: 15, color: C.text1, rowH: 0.6, border: { type: 'solid', pt: 1, color: 'D7E6E9' },
  })
  T(s, 'Tabel = seperti sheet Excel. Kolom punya tipe: angka, teks, tanggal.', { x: 7.2, y: 3.6, w: 5.5, h: 0.9, fontSize: 15, color: C.accent5, margin: 0 })
  note(s, 'File skema hanya RENCANA. Database baru berubah setelah migration dijalankan.', 5.0)
}
{
  const s = slide('Apa itu migration?')
  T(s, 'Daftar pekerjaan renovasi yang dicatat berurutan — semua laptop dan server mengerjakan daftar yang sama.', { x: 0.6, y: 1.4, w: 12.1, h: 0.7, fontSize: 18, italic: true, color: C.accent5, margin: 0 })
  flow(s, [
    ['Ubah skema', 'Edit schema.prisma\n(tambah kolom/tabel)'],
    ['Buat migration', 'prisma migrate dev --name xxx\n→ file migration.sql'],
    ['Baca SQL-nya', 'Waspadai DROP / DELETE'],
    ['Commit ke Git', 'folder prisma/migrations ikut disimpan'],
    ['Jalankan di server', 'prisma migrate deploy'],
  ], 2.4, 2.8)
  note(s, 'Database mencatat migration yang sudah jalan di tabel _prisma_migrations, jadi tiap migration hanya dijalankan sekali.', 5.6)
}
{
  const s = slide('Tiga perintah migration')
  const cols = [
    ['migrate dev', 'Di LAPTOP, setelah mengubah schema.prisma', 'Membuat file migration baru DAN menjalankannya', C.accent3],
    ['migrate deploy', 'Di SERVER, atau laptop setelah git pull', 'Hanya menjalankan migration yang belum jalan. Simadani: pnpm db:migrate', C.text2],
    ['migrate status', 'Kapan saja', 'Menampilkan migration yang sudah / belum jalan', C.accent5],
  ]
  cols.forEach(([cmd, when, what, f], i) => {
    const x = 0.6 + i * 4.13
    card(s, x, 1.5, 3.85, 4.4)
    card(s, x, 1.5, 3.85, 1.0, f)
    T(s, 'prisma ' + cmd, { x: x + 0.15, y: 1.5, w: 3.55, h: 1.0, fontSize: 18, bold: true, fontFace: CODE, color: C.background1, align: 'center', valign: 'middle', margin: 0 })
    T(s, 'Kapan', { x: x + 0.3, y: 2.75, w: 3.3, h: 0.35, fontSize: 13, bold: true, color: C.accent2, margin: 0 })
    T(s, when, { x: x + 0.3, y: 3.1, w: 3.3, h: 0.9, fontSize: 15, margin: 0 })
    T(s, 'Apa yang terjadi', { x: x + 0.3, y: 4.05, w: 3.3, h: 0.35, fontSize: 13, bold: true, color: C.accent2, margin: 0 })
    T(s, what, { x: x + 0.3, y: 4.4, w: 3.3, h: 1.4, fontSize: 15, margin: 0 })
  })
  note(s, 'Gejala lupa migrate: "The column X does not exist in the current database" → jalankan pnpm db:migrate', 6.2)
}
{
  const s = slide('Aturan keselamatan database')
  grid(s, [
    ['Backup dulu', 'pg_dump -Fc -f backup.dump -d "$DATABASE_URL" sebelum migrate di data penting'],
    ['Baca migration.sql', 'DROP TABLE, DROP COLUMN, DELETE = data hilang permanen'],
    ['Jangan di produksi', 'prisma db push dan migrate reset — reset menghapus SELURUH data'],
    ['Jangan edit yang lama', 'Migration yang sudah jalan di server lain tidak diubah; buat yang baru'],
    ['Shadow DB', 'Jangan pakai database sungguhan sebagai --shadow-database-url'],
    ['Setelah git pull', 'Ada folder baru di prisma/migrations? → pnpm db:migrate'],
  ], 3, { h: 2.25, numFill: C.accent4 })
}

ask("Kerjakan dengan Claude: database", "Buka folder halo-api, lalu halo-web untuk langkah 3.", ["Tambahkan Prisma dengan SQLite. Buat model Catatan (id, isi, dibuat) dan migration pertama \"buat_tabel_catatan\". Jelaskan isi migration.sql.","Tambahkan GET /api/catatan (terbaru dulu) dan POST /api/catatan (tolak 400 bila isi kosong) memakai Prisma Client.","Di halo-web, buat form menulis catatan dan daftar catatan di bawahnya.","Tambahkan kolom \"penting\" (boolean, default false) dengan migration baru \"catatan_penting\". Jelaskan efeknya pada data lama, lalu tampilkan ⭐ di web.","Jalankan prisma migrate status dan jelaskan. Apa beda migrate dev, migrate deploy, dan db push? Mana yang aman di produksi?"])

// ---------- Git ----------
section('Git', 'Menyimpan riwayat dan bekerja bersama', 5)
{
  const s = slide('Alur kerja harian dengan Git')
  flow(s, [
    ['pull', 'git checkout main\ngit pull'],
    ['branch', 'git checkout -b fitur/nama'],
    ['ubah & cek', 'kode, jalankan, coba di browser'],
    ['commit', 'git add -A\ngit commit -m "feat: …"'],
    ['push', 'git push -u origin fitur/nama'],
    ['Merge Request', 'diperiksa rekan, lalu digabung'],
  ], 1.6, 2.7)
  card(s, 0.6, 4.6, 12.1, 1.6, C.accent6)
  T(s, 'Jangan pernah masuk Git', { x: 0.9, y: 4.75, w: 11.5, h: 0.45, fontSize: 18, bold: true, color: C.accent4, margin: 0 })
  T(s, 'node_modules/   ·   file .env (password & kunci)   ·   database & backup (*.db, *.dump)   ·   Bocor password? Beri tahu tim — password harus diganti.', { x: 0.9, y: 5.25, w: 11.5, h: 0.85, fontSize: 15, margin: 0 })
}

ask("Kerjakan dengan Claude: Git", "Buka folder \"belajar\" (berisi halo-api dan halo-web).", ["Jadikan folder ini repository Git. Buat .gitignore untuk node_modules, *.db, dan .env, lalu buat commit pertama dengan pesan yang baik.","Buat branch fitur/hapus-catatan. Tambahkan tombol hapus per catatan (DELETE /api/catatan/:id, 404 bila tidak ada). Commit dengan format \"feat: …\".","Hubungkan folder ini ke repo GitHub saya <alamat repo> sebagai origin, lalu push branch main dan fitur/hapus-catatan."])

// ---------- Simadani ----------
section('Simadani Alap', 'Aplikasi sungguhan dengan pola yang sama', 6)
{
  const s = slide('Latihan Anda = Simadani versi mini')
  const rows = [['halo-web (Vite + React)', 'apps/web (Vite + React + TypeScript + Tailwind)'], ['halo-api (Fastify)', 'apps/api (Fastify + TypeScript, tsx)'], ['SQLite + Prisma', 'PostgreSQL + Prisma'], ['proxy /api → 4001', 'sama persis'], ['dua folder terpisah', 'satu monorepo (pnpm workspace)']]
  s.addTable([['Latihan', 'Simadani Alap'].map((t) => ({ text: t, options: { bold: true, color: 'FFFFFF', fill: { color: '0F4C5C' } } })), ...rows], {
    x: 0.6, y: 1.5, w: 12.1, colW: [4.6, 7.5], fontSize: 17, color: C.text1, rowH: 0.65, border: { type: 'solid', pt: 1, color: 'D7E6E9' },
  })
  note(s, 'Produksi: satu proses Fastify melayani /api/* sekaligus file web hasil build di port 4000.', 5.7)
}
{
  const s = slide('Struktur folder')
  code(s, 0.6, 1.5, 7.0, 5.1, 'simadanialap/\n├─ package.json     pnpm dev:api / dev:web\n├─ apps/api/\n│  ├─ src/server.ts  memulai Fastify\n│  ├─ src/routes/    1 folder = 1 alamat API\n│  ├─ src/lib/       aturan bisnis\n│  ├─ prisma/        schema + migrations\n│  └─ .env           rahasia (tidak di Git)\n└─ apps/web/src/\n   ├─ main.tsx       daftar halaman\n   ├─ pages/         1 folder = 1 halaman\n   ├─ components/    komponen bersama\n   └─ hooks/, lib/', 14)
  card(s, 7.9, 1.5, 4.8, 5.1)
  T(s, 'Mau menambah…', { x: 8.15, y: 1.7, w: 4.3, h: 0.45, fontSize: 18, bold: true, color: C.text2, margin: 0 })
  T(s, [
    { text: 'Halaman → ', options: { bold: true } }, { text: 'apps/web/src/pages/<url>/page.tsx', options: { fontFace: CODE, breakLine: true } },
    { text: ' ', options: { breakLine: true } },
    { text: 'Endpoint API → ', options: { bold: true } }, { text: 'apps/api/src/routes/<url>/route.ts', options: { fontFace: CODE, breakLine: true } },
    { text: ' ', options: { breakLine: true } },
    { text: 'Logika bersama → ', options: { bold: true } }, { text: 'apps/api/src/lib/', options: { fontFace: CODE, breakLine: true } },
    { text: ' ', options: { breakLine: true } },
    { text: 'Tabel/kolom → ', options: { bold: true } }, { text: 'schema.prisma + migration', options: { fontFace: CODE } },
  ], { x: 8.15, y: 2.3, w: 4.3, h: 4.1, fontSize: 14, margin: 0 })
}
{
  const s = slide('Perjalanan satu klik: membuka Surat Masuk')
  flow(s, [
    ['Halaman', 'pages/admin/inbox/page.tsx tampil'],
    ['fetch', "fetch('/api/mail/letters')"],
    ['Fastify', 'server.ts mencari route.ts yang cocok'],
    ['Cek login', 'currentUser() → 401 / 403'],
    ['lib + Prisma', 'aturan bisnis, baca database'],
    ['JSON', 'halaman menampilkan daftar surat'],
  ], 1.7, 3.0)
  note(s, 'Login: /login → POST /api/login (cek password bcrypt) → cookie "session" → 2FA bila aktif.', 5.2)
}
{
  const s = slide('Menjalankan Simadani di laptop')
  code(s, 0.6, 1.5, 7.3, 4.6, 'git clone https://github.com/\n  depatidigital/simadanialap.git\ncd simadanialap\ncorepack enable\npnpm install\n\ncp apps/api/.env.example apps/api/.env\n#  isi DATABASE_URL & NEXTAUTH_SECRET\n\npnpm db:migrate     # buat semua tabel\npnpm db:seed        # data awal\n\npnpm dev:api        # terminal 1 → :4001\npnpm dev:web        # terminal 2 → :4000', 15)
  const probs = [['column does not exist', 'pnpm db:migrate'], ["Can't reach database", 'PostgreSQL mati / DATABASE_URL salah'], ['EADDRINUSE :4001', 'API lama masih jalan'], ['Halaman putih', 'F12 → Console & Network']]
  T(s, 'Masalah umum', { x: 8.2, y: 1.5, w: 4.5, h: 0.45, fontSize: 18, bold: true, color: C.text2, margin: 0 })
  probs.forEach(([p, f], i) => {
    const y = 2.05 + i * 1.02
    card(s, 8.2, y, 4.5, 0.88)
    T(s, p, { x: 8.4, y: y + 0.08, w: 4.1, h: 0.35, fontSize: 14, bold: true, fontFace: CODE, color: C.accent4, margin: 0 })
    T(s, f, { x: 8.4, y: y + 0.45, w: 4.1, h: 0.38, fontSize: 14, margin: 0 })
  })
}

ask("Kerjakan dengan Claude: Simadani Alap", "Clone repo, buka folder simadanialap. Langkah 1–2 hanya membaca; 3–4 menyiapkan dan menjalankan.", ["Baca README.md dan CLAUDE.md, jelaskan arsitektur Simadani Alap untuk pemula dalam 10 poin, dan bandingkan dengan halo-web + halo-api saya.","Telusuri apa yang terjadi saat membuka Surat Masuk: halaman, request API, route, cek login, sampai query database. Sebutkan setiap file.","Siapkan repo ini sampai jalan: corepack enable, pnpm install, salin .env.example ke .env. Jangan isi nilai rahasia; tanyakan ke saya.","Jalankan prisma migrate status, lalu pnpm db:migrate dan pnpm db:seed. Setelah itu jalankan pnpm dev:api dan pnpm dev:web di dua terminal."])

// ---------- Claude ----------
section('Belajar bersama Claude', 'Cara memberi perintah yang baik', 7)
{
  const s = slide('Cara bertanya yang baik')
  const ps = [
    ['Persiapan', 'Cek apakah Node.js, npm, Git, dan pnpm sudah terpasang, lalu jelaskan hasilnya.'],
    ['API', 'Buat route GET /api/halo dengan Fastify. Jelaskan setiap baris, lalu tunjukkan cara mengetesnya.'],
    ['Migration', 'Sebelum migrate deploy, baca migration yang belum jalan dan beri tahu apakah ada yang menghapus data. Jangan jalankan apa pun.'],
    ['Simadani', 'Telusuri apa yang terjadi saat membuka Surat Masuk, dari halaman sampai query database. Sebutkan file-filenya.'],
  ]
  ps.forEach(([h, p], i) => {
    const x = 0.6 + (i % 2) * 6.2, y = 1.5 + Math.floor(i / 2) * 2.15
    card(s, x, y, 5.9, 1.9)
    T(s, h, { x: x + 0.25, y: y + 0.15, w: 5.4, h: 0.4, fontSize: 15, bold: true, color: C.accent2, margin: 0 })
    T(s, '"' + p + '"', { x: x + 0.25, y: y + 0.6, w: 5.4, h: 1.2, fontSize: 15, italic: true, margin: 0 })
  })
  note(s, 'Jelaskan tujuan · minta penjelasan · jalankan & cek sendiri · jangan tempel password, .env, atau data pribadi warga.', 5.95)
}

// ---------- Penutup ----------
pres.addSection({ title: 'Penutup' }); sec = 'Penutup'
{
  const s = pres.addSlide({ masterName: 'JUDUL', sectionTitle: sec })
  s.addText('Langkah berikutnya', { placeholder: 'title' })
  s.addText('Kerjakan modul 1–9 berurutan, lengkap dengan bagian "Coba sendiri" dan latihan bertahap di modul 9.', { placeholder: 'body' })
  T(s, 'github.com/depatidigital/belajar-simadanialap', { x: 0.8, y: 6.4, w: 8, h: 0.5, fontSize: 16, color: C.accent2, margin: 0 })
}

const out = path.join(__dirname, 'materi-pemula-simadanialap.pptx')
pres.writeFile({ fileName: out }).then(async () => {
  let applyTheme
  try { ({ applyTheme } = require(process.env.PPTX_SKILL ? path.join(process.env.PPTX_SKILL, 'scripts/apply_theme.js') : './apply_theme.js')) } catch { }
  if (applyTheme) await applyTheme(out, THEME)
  console.log('ditulis:', out)
})
