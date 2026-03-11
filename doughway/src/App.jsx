import { useState, useEffect } from 'react'
import { CartProvider } from './components/CartContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import QuickBrowse from './components/QuickBrowse'
import Specials from './components/Specials'
import Bestsellers from './components/Bestsellers'
import Craft from './components/Craft'
import Instagram from './components/Instagram'
import Footer from './components/Footer'

// Scroll reveal hook
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('visible'), i * 80)
          obs.unobserve(entry.target)
        }
      })
    }, { threshold: 0.1 })
    els.forEach(el => obs.observe(el))
    return () => obs.disconnect()
  })
}



export default function App() {
  const [activeCategory, setActiveCategory] = useState('All Items')
  useReveal()

  return (
    <CartProvider>
      <Navbar />
      <Hero />
      
      <QuickBrowse activeCategory={activeCategory} onSelect={setActiveCategory} />
      <Specials activeCategory={activeCategory} />
      <Bestsellers />
      <Craft />
      <Instagram />
      <Footer />
    </CartProvider>
  )
}
