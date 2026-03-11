import { useCart } from './CartContext'
import { PRODUCTS } from '../data/products'

const BEST = PRODUCTS.filter(p => p.badge === '50% OFF')

function StarburstBadge() {
  return (
    <svg viewBox="0 0 120 120" width="140" height="140" style={{ display: 'block' }}>
      <defs>
        <filter id="noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" result="noise" />
          <feColorMatrix type="saturate" values="0" in="noise" result="grayNoise" />
          <feBlend in="SourceGraphic" in2="grayNoise" mode="multiply" result="blended" />
          <feComposite in="blended" in2="SourceGraphic" operator="in" />
        </filter>
      </defs>
      <polygon
        points={Array.from({ length: 24 }, (_, i) => {
          const angle = (i * Math.PI) / 12
          const r = i % 2 === 0 ? 58 : 46
          return `${60 + r * Math.cos(angle)},${60 + r * Math.sin(angle)}`
        }).join(' ')}
        fill="#C4722A"
        filter="url(#noise)"
      />
      <text x="60" y="50" textAnchor="middle" fontFamily="'Fraunces', serif" fontWeight="900" fontSize="28" fill="#FDF5E6">50%</text>
      <text x="60" y="76" textAnchor="middle" fontFamily="'Fraunces', serif" fontWeight="900" fontSize="26" fill="#FDF5E6">OFF</text>
    </svg>
  )
}

export default function Bestsellers() {
  const { add } = useCart()
  const [center, left, right] = BEST

  const cardStyle = {
    background: '#F5ECD7',
    borderRadius: 18,
    overflow: 'hidden',
    cursor: 'pointer',
    boxShadow: '0 8px 40px rgba(0,0,0,0.45)',
    display: 'flex',
    flexDirection: 'column',
    /* spring-like easing: slow start, slight overshoot, settle */
    transition: 'transform 0.45s cubic-bezier(0.34, 1.4, 0.64, 1), box-shadow 0.35s ease',
  }

  return (
    <>
      {/* ── Translucent section divider ── */}
      <div style={{ background: 'var(--brown-dark)', display: 'flex', justifyContent: 'center', paddingTop: 1 }}>
        <div style={{
          width: '36%',
          height: 1,
          background: 'linear-gradient(to right, transparent, rgba(253,245,230,0.2) 40%, rgba(253,245,230,0.2) 60%, transparent)',
        }} />
      </div>

      <section style={{
        background: 'var(--brown-dark)',
        padding: '80px 48px 96px',
        position: 'relative',
        overflow: 'hidden',
      }}>

        {/* ── Header ── */}
        <div style={{ marginBottom: 14 }}>
          <p style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 700,
            fontSize: 12,
            letterSpacing: '0.18em',
            color: '#C4722A',
            textTransform: 'uppercase',
            marginBottom: 6,
          }}>
            Try Our All Time
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
            <h2 style={{
              fontFamily: 'Fraunces, serif',
              fontStyle: 'italic',
              fontWeight: 900,
              fontSize: 'clamp(148px, 6vw, 120px)',
              color: '#C4722A',
              margin: 0,
              lineHeight: 1,
            }}>
              Bestsellers
            </h2>

            <svg width="90" height="20" viewBox="0 0 80 18">
              <line x1="0" y1="9" x2="68" y2="9" stroke="#FDF5E6" strokeWidth="1.5" />
              <polyline points="60,2 74,9 60,16" stroke="#FDF5E6" strokeWidth="1.5" fill="none" />
            </svg>
          </div>
        </div>

        {/* ── Subtext ── */}
        <p style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: 13,
          color: 'rgba(253,245,230,0.42)',
          maxWidth: 400,
          lineHeight: 1.8,
          marginBottom: 64,
          letterSpacing: '0.01em',
        }}>
          Our most-loved bakes, perfected over years of early mornings and warm ovens.
          Crafted fresh daily — now at half the price.
        </p>

        {/* ── Fanned Cards ── */}
        <div style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: 520,
        }}>

          {/* LEFT */}
          {left && (
            <div
              onClick={() => add(left)}
              style={{
                ...cardStyle,
                width: 340,
                transform: 'rotate(-6deg) translateX(90px)',
                zIndex: 1,
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'rotate(-6deg) translateX(90px) scale(1.05)'
                e.currentTarget.style.boxShadow = '0 22px 56px rgba(0,0,0,0.55)'
                e.currentTarget.style.zIndex = 10
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'rotate(-6deg) translateX(90px)'
                e.currentTarget.style.boxShadow = '0 8px 40px rgba(0,0,0,0.45)'
                e.currentTarget.style.zIndex = 1
              }}
            >
              <div style={{ height: 380, overflow: 'hidden' }}>
                <img
                  src={left.image} alt={left.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.55s ease' }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.07)'}
                  onMouseLeave={e => e.currentTarget.style.transform = ''}
                />
              </div>
              <div style={{ padding: '16px 18px 20px' }}>
                <div style={{ fontFamily: 'Fraunces, serif', fontWeight: 700, fontSize: 18, color: '#2A0E00', marginBottom: 4 }}>{left.name}</div>
                <div style={{ color: '#C4722A', fontWeight: 600, fontSize: 14 }}>
                  ${left.price.toFixed(2)} <s style={{ opacity: 0.38, fontSize: 13 }}>${(left.price * 2).toFixed(2)}</s>
                </div>
              </div>
            </div>
          )}

          {/* CENTER */}
          {center && (
            <div style={{ position: 'relative', zIndex: 3 }}>
              <div style={{ position: 'absolute', top: -70, left: '50%', transform: 'translateX(-50%)' }}>
                <StarburstBadge />
              </div>

              <div
                onClick={() => add(center)}
                style={{
                  ...cardStyle,
                  width: 320,
                  borderRadius: 22,
                  boxShadow: '0 16px 60px rgba(0,0,0,0.6)',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'scale(1.05) translateY(-8px)'
                  e.currentTarget.style.boxShadow = '0 30px 72px rgba(0,0,0,0.65)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = ''
                  e.currentTarget.style.boxShadow = '0 16px 60px rgba(0,0,0,0.6)'
                }}
              >
                <div style={{ height: 440, overflow: 'hidden' }}>
                  <img
                    src={center.image} alt={center.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.55s ease' }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.07)'}
                    onMouseLeave={e => e.currentTarget.style.transform = ''}
                  />
                </div>
                <div style={{ padding: '16px 18px 20px' }}>
                  <div style={{ fontFamily: 'Fraunces, serif', fontWeight: 700, fontSize: 18, color: '#2A0E00', marginBottom: 4 }}>{center.name}</div>
                  <div style={{ color: '#C4722A', fontWeight: 600, fontSize: 14 }}>
                    ${center.price.toFixed(2)} <s style={{ opacity: 0.38, fontSize: 13 }}>${(center.price * 2).toFixed(2)}</s>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* RIGHT */}
          {right && (
            <div
              onClick={() => add(right)}
              style={{
                ...cardStyle,
                width: 340,
                transform: 'rotate(6deg) translateX(-90px)',
                zIndex: 1,
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'rotate(6deg) translateX(-90px) scale(1.05)'
                e.currentTarget.style.boxShadow = '0 22px 56px rgba(0,0,0,0.55)'
                e.currentTarget.style.zIndex = 10
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'rotate(6deg) translateX(-90px)'
                e.currentTarget.style.boxShadow = '0 8px 40px rgba(0,0,0,0.45)'
                e.currentTarget.style.zIndex = 1
              }}
            >
              <div style={{ height: 380, overflow: 'hidden' }}>
                <img
                  src={right.image} alt={right.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.55s ease' }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.07)'}
                  onMouseLeave={e => e.currentTarget.style.transform = ''}
                />
              </div>
              <div style={{ padding: '16px 18px 20px' }}>
                <div style={{ fontFamily: 'Fraunces, serif', fontWeight: 700, fontSize: 18, color: '#2A0E00', marginBottom: 4 }}>{right.name}</div>
                <div style={{ color: '#C4722A', fontWeight: 600, fontSize: 14 }}>
                  ${right.price.toFixed(2)} <s style={{ opacity: 0.38, fontSize: 13 }}>${(right.price * 2).toFixed(2)}</s>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ── Bottom tagline ── */}
        <p style={{
          textAlign: 'center',
          fontFamily: 'Inter, sans-serif',
          fontSize: 11,
          letterSpacing: '0.16em',
          color: 'rgba(253,245,230,0.22)',
          textTransform: 'uppercase',
          marginTop: 60,
          marginBottom: 0,
        }}>
          Limited time &nbsp;·&nbsp; While stocks last &nbsp;·&nbsp; Baked fresh every morning
        </p>
      </section>
    </>
  )
}