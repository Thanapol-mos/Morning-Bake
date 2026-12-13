import { Routes, Route } from 'react-router-dom'


import About from '../pages/About'
import NotFound from '../pages/NotFound'
import Home from '../pages/Home'
import Products from '../pages/Products'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/about" element={<About />} />

      <Route path="*" element={<NotFound />} />

      <Route path="/products" element={<Products />} />
    </Routes>
  )
}

export default App