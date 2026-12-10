// Titik awal aplikasi web: memasang komponen <App /> ke <div id="root"> di index.html
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(<App />)
