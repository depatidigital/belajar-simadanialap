// Satu halaman: menyapa API, menampilkan dan menambah catatan.
// useState = data yang bisa berubah di layar; useEffect = jalankan sesuatu saat halaman dibuka.
import { useEffect, useState } from 'react'

export default function App() {
  const [halo, setHalo] = useState('memuat…')
  const [catatan, setCatatan] = useState([])
  const [isi, setIsi] = useState('')

  const muatCatatan = () => fetch('/api/catatan').then((r) => r.json()).then(setCatatan)

  useEffect(() => {
    fetch('/api/halo').then((r) => r.json()).then((data) => setHalo(data.pesan))
    muatCatatan()
  }, [])

  const simpan = async (e) => {
    e.preventDefault() // cegah browser memuat ulang halaman
    await fetch('/api/catatan', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ isi }),
    })
    setIsi('')
    muatCatatan()
  }

  return (
    <main style={{ fontFamily: 'sans-serif', maxWidth: 480, margin: '40px auto' }}>
      <h1>Halo Web</h1>
      <p>Pesan dari API: <b>{halo}</b></p>

      <form onSubmit={simpan}>
        <input value={isi} onChange={(e) => setIsi(e.target.value)} placeholder="Tulis catatan…" />
        <button type="submit">Simpan</button>
      </form>

      <ul>
        {catatan.map((c) => <li key={c.id}>{c.isi}</li>)}
      </ul>
    </main>
  )
}
