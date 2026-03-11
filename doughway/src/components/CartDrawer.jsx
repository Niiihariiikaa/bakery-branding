import { useCart } from './CartContext'

export default function CartDrawer({ open, onClose }) {
  const { items, remove, updateQty, total } = useCart()

  return (
    <>
      {/* Backdrop */}
      <div onClick={onClose} style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)',
        zIndex: 200, opacity: open ? 1 : 0, pointerEvents: open ? 'all' : 'none',
        transition: 'opacity 0.3s'
      }} />

      {/* Drawer */}
      <div style={{
        position: 'fixed', top: 0, right: 0, bottom: 0,
        width: 400, background: 'var(--cream-light)',
        zIndex: 201, display: 'flex', flexDirection: 'column',
        transform: open ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.35s cubic-bezier(0.4,0,0.2,1)',
        boxShadow: '-8px 0 40px rgba(0,0,0,0.2)'
      }}>
        {/* Header */}
        <div style={{
          padding: '20px 24px', borderBottom: '1px solid rgba(44,26,14,0.1)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          background: 'var(--brown-dark)'
        }}>
          <span style={{ fontFamily: 'Fraunces, serif', fontWeight: 700, fontSize: 20, color: 'var(--cream)' }}>Your Order</span>
          <button onClick={onClose} style={{
            background: 'none', border: 'none', cursor: 'pointer',
            color: 'var(--cream)', fontSize: 22, lineHeight: 1
          }}>×</button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px 24px' }}>
          {items.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 0', color: '#8B6A4A' }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>🧺</div>
              <div style={{ fontFamily: 'Fraunces, serif', fontSize: 20 }}>Your cart is empty</div>
              <div style={{ fontSize: 13, marginTop: 6 }}>Add some fresh bakes!</div>
            </div>
          ) : items.map(item => (
            <div key={item.id} style={{
              display: 'flex', alignItems: 'center', gap: 16,
              padding: '16px 0', borderBottom: '1px solid rgba(44,26,14,0.08)'
            }}>
              <div style={{
                width: 60, height: 60, background: 'var(--cream)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 28, flexShrink: 0
              }}>{item.emoji}</div>

              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: 'Fraunces, serif', fontWeight: 600, fontSize: 16, color: 'var(--brown-dark)' }}>{item.name}</div>
                <div style={{ fontSize: 13, color: 'var(--gold)', fontWeight: 600 }}>${(item.price * item.qty).toFixed(2)}</div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <button onClick={() => updateQty(item.id, item.qty - 1)} style={{
                  width: 28, height: 28, border: '1.5px solid var(--brown-dark)',
                  background: 'none', cursor: 'pointer', fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>−</button>
                <span style={{ fontWeight: 600, fontSize: 14, minWidth: 20, textAlign: 'center' }}>{item.qty}</span>
                <button onClick={() => updateQty(item.id, item.qty + 1)} style={{
                  width: 28, height: 28, border: 'none',
                  background: 'var(--brown-dark)', color: 'var(--cream)',
                  cursor: 'pointer', fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>+</button>
              </div>

              <button onClick={() => remove(item.id)} style={{
                background: 'none', border: 'none', cursor: 'pointer',
                color: '#C0392B', fontSize: 16, padding: '4px'
              }}>🗑</button>
            </div>
          ))}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div style={{ padding: '20px 24px', borderTop: '1px solid rgba(44,26,14,0.1)', background: 'var(--cream)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
              <span style={{ fontFamily: 'Fraunces, serif', fontWeight: 700, fontSize: 18 }}>Total</span>
              <span style={{ fontFamily: 'Fraunces, serif', fontWeight: 700, fontSize: 20, color: 'var(--gold)' }}>${total.toFixed(2)}</span>
            </div>
            <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
              Checkout →
            </button>
          </div>
        )}
      </div>
    </>
  )
}
