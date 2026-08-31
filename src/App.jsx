import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import HomePage from './conponent/hero'
import WomanApparel from './pages/WomanApparel'
import Jewellry from './pages/jewellry'
import Accessories from './pages/accessories'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/womens-apparel" element={<WomanApparel />} />
        <Route path="/apparel" element={<WomanApparel />} />
        <Route path="/jewellry" element={<Jewellry />} />
        <Route path="/access" element={<Accessories />} />
      </Routes>
    </Router>
  )
}

export default App
