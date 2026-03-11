import { useState } from 'react'
import { CATEGORIES } from '../data/products'

export default function QuickBrowse({ activeCategory, onSelect }) {
  return (
    <section style={{
      background: 'var(--white)',
      borderTop: '1px solid rgba(44,26,14,0.08)',
      borderBottom: '1px solid rgba(44,26,14,0.08)',
      padding: '0 48px'
    }}>
      <div style={{ display: 'flex', alignItems: 'stretch', overflowX: 'auto', scrollbarWidth: 'none' }}>
        {/* Label */}
        <div style={{
          flexShrink: 0, display: 'flex', alignItems: 'center',
          paddingRight: 28, borderRight: '1px solid rgba(44,26,14,0.1)',
          marginRight: 0
        }}>
          <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#8B6A4A', whiteSpace: 'nowrap' }}>
            Quick Browse
          </span>
        </div>

        {/* Category tabs */}
        {CATEGORIES.map(cat => {
          const isActive = activeCategory === cat.label
          return (
            <button
              key={cat.label}
              onClick={() => onSelect(cat.label)}
              style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center',
                justifyContent: 'center', gap: 5, padding: '18px 26px',
                background: isActive ? 'var(--cream-light)' : 'transparent',
                border: 'none', borderRight: '1px solid rgba(44,26,14,0.08)',
                borderBottom: isActive ? '3px solid var(--gold)' : '3px solid transparent',
                cursor: 'pointer', whiteSpace: 'nowrap', transition: 'all 0.2s'
              }}
              onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = 'var(--cream-light)' }}
              onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = 'transparent' }}
            >
              <span style={{ fontSize: 26, lineHeight: 1, transition: 'transform 0.2s' }}>{cat.emoji}</span>
              <span style={{
                fontSize: 11, fontWeight: 600, letterSpacing: '0.06em',
                textTransform: 'uppercase',
                color: isActive ? 'var(--gold)' : 'var(--brown-dark)'
              }}>{cat.label}</span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
