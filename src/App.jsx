import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import Home from './pages/Home/Home'
import About from './pages/About/About'
import Products from './pages/Products/Products'
import ProductCategory from './pages/ProductCategory/ProductCategory'
import Brands from './pages/Brands/Brands'
import WhyGoldline from './pages/WhyGoldline/WhyGoldline'
import Contact from './pages/Contact/Contact'
import NotFound from './pages/NotFound/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="products" element={<Products />} />
        <Route path="products/:slug" element={<ProductCategory />} />
        <Route path="brands" element={<Brands />} />
        <Route path="why-goldline" element={<WhyGoldline />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
