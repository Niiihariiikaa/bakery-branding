import { useState, useEffect } from 'react'
import { useCart } from './CartContext'
import CartDrawer from './CartDrawer'

export default function Navbar() {
  const { count } = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: 'var(--brown-dark)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 48px', height: 60,
        boxShadow: scrolled ? '0 4px 24px rgba(0,0,0,0.3)' : 'none',
        transition: 'box-shadow 0.3s'
      }}>
        <div style={{ fontFamily: 'Gliker Expanded, serif', fontWeight: 500, fontSize: 20, color: 'var(--cream)', letterSpacing: '0.08em' }}>
          DOUGHWAY
        </div>

        <ul style={{ display: 'flex', gap: 32, listStyle: 'none' }}>
          {['Home','Shop','Our Story','Catering','Contact'].map(link => (
            <li key={link}>
              <a href={link === 'Home' ? '#' : `#${link.toLowerCase().replace(' ','-')}`}
                style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, fontWeight: 500, color: 'var(--cream)', textDecoration: 'none', letterSpacing: '0.05em', opacity: 0.85 }}
                onMouseEnter={e => e.target.style.opacity = 1}
                onMouseLeave={e => e.target.style.opacity = 0.85}
              >{link}</a>
            </li>
          ))}
        </ul>

        <button onClick={() => setCartOpen(true)} style={{
          background: 'var(--gold)', color: 'white',
          fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600,
          letterSpacing: '0.08em', textTransform: 'uppercase',
          padding: '8px 20px', border: 'none', cursor: 'pointer',
          display: 'flex', alignItems: 'center', gap: 8,
          transition: 'background 0.2s'
        }}>
          🛒 Cart {count > 0 && <span className="cart-badge">{count}</span>}
        </button>
      </nav>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  )
}
