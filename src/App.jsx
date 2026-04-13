import { Routes, Route } from 'react-router-dom'
import KoloChem from './KoloChem'
import Hakkimizda from './pages/Hakkimizda'
import Katalog from './pages/Katalog'
import Iletisim from './pages/Iletisim'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<KoloChem />} />
      <Route path="/hakkimizda" element={<Hakkimizda />} />
      <Route path="/katalog" element={<Katalog />} />
      <Route path="/iletisim" element={<Iletisim />} />
    </Routes>
  )
}
