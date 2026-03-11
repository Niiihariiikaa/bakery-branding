import { useState } from 'react'
import { useCart } from './CartContext'
import { PRODUCTS } from '../data/products'

function ProductCard({ product }) {
  const { add } = useCart()
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    add(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  return (
    <div
      style={{
        flex: '0 0 200px',
        background: 'white',
        padding: 20,
        cursor: 'pointer',
        position: 'relative',
        transition: 'transform 0.3s, box-shadow 0.3s'
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-6px)'
        e.currentTarget.style.boxShadow = '0 20px 40px rgba(44,26,14,0.12)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = ''
        e.currentTarget.style.boxShadow = ''
      }}
    >
      {product.badge && (
        <div
          style={{
            position: 'absolute',
            top: 12,
            left: 12,
            background:
              product.badge === 'NEW'
                ? 'var(--brown-warm)'
                : 'var(--gold)',
            color: 'white',
            fontSize: 9,
            fontWeight: 700,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            padding: '3px 8px'
          }}
        >
          {product.badge}
        </div>
      )}

      <div
        style={{
          width: '100%',
          aspectRatio: '1',
          background: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 16,
          overflow: 'hidden'
        }}
      >
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: '80%',
            height: '80%',
            objectFit: 'contain'
          }}
        />
      </div>

      <div
        style={{
          fontFamily: 'Fraunces, serif',
          fontWeight: 600,
          fontSize: 18,
          color: 'var(--brown-dark)',
          marginBottom: 4
        }}
      >
        {product.name}
      </div>

      <div
        style={{
          fontSize: 11,
          color: '#7A6050',
          marginBottom: 12,
          lineHeight: 1.4
        }}
      >
        {product.desc}
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        <span
          style={{
            fontFamily: 'Fraunces, serif',
            fontWeight: 700,
            fontSize: 20,
            color: 'var(--brown-warm)'
          }}
        >
          ${product.price.toFixed(2)}
        </span>

        <button
          onClick={handleAdd}
          style={{
            width: 32,
            height: 32,
            background: added ? 'var(--gold)' : 'var(--brown-dark)',
            color: 'var(--cream)',
            border: 'none',
            fontSize: 18,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'background 0.2s'
          }}
        >
          {added ? '✓' : '+'}
        </button>
      </div>
    </div>
  )
}

export default function Specials({ activeCategory }) {
  const filtered =
    activeCategory === 'All Items'
      ? PRODUCTS
      : PRODUCTS.filter(p => p.category === activeCategory)

  return (
    <section
      id="specials"
      style={{
        background: 'var(--brown-dark)',
        padding: '80px 48px'
      }}
    >
      <div className="reveal">
        <p className="eyebrow" style={{ color: 'var(--cream)' }}>
          Fresh Outta Oven
        </p>

        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            marginBottom: 40,
            flexWrap: 'wrap',
            gap: 16
          }}
        >
          <h2
            className="section-title"
            style={{ color: 'var(--cream)',
              fontSize: 'clamp(148px, 6vw, 120px)',

             }}
          >
            Today's special
          </h2>
        </div>
      </div>

      <div
        className="reveal"
        style={{
          display: 'flex',
          gap: 20,
          overflowX: 'auto',
          paddingBottom: 12,
          scrollbarWidth: 'none'
        }}
      >
        {filtered.map(p => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      <div
        className="reveal"
        style={{ textAlign: 'center', marginTop: 40 }}
      >
        <a href="#" className="btn-outline">
          View Full Menu &nbsp;→
        </a>
      </div>
    </section>
  )
}