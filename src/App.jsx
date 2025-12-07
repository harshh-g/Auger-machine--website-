import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import ProductPage from './pages/ProductPage';
import About from './pages/About'
import Blog from './pages/Blog'
import Contact from './pages/Contact'
import './App.css'

const App = () => {
  return (
    <div className="min-h-screen flex flex-col bg-linear-to-b
 from-slate-50 to-white text-slate-900">
<Header />


<main className="flex-1">
<Routes>
<Route path="/" element={<Home />} />
 <Route path="/product" element={<ProductPage />} />
  <Route path="/product/:category" element={<ProductPage />} />
  <Route path="/product/:category/:sub" element={<ProductPage />} />
<Route path="/about" element={<About />} />
<Route path="/blog" element={<Blog />} />
<Route path="/blog/:slug" element={<Blog />} />
<Route path="/contact" element={<Contact />} />
</Routes>
</main>


<Footer />
</div>
  )
}

export default App