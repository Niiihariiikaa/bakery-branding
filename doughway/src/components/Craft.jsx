export default function Craft() {
  const points = [
    {
      label: 'The 24-Hour Secret',
      desc: 'Long cold fermentation develops complex flavor, better texture, and easier digestion — no shortcuts.',
      svg: (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <circle cx="18" cy="18" r="13" stroke="#7B3F1A" strokeWidth="1.4" />
          <line x1="18" y1="8" x2="18" y2="18" stroke="#7B3F1A" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="18" y1="18" x2="24" y2="22" stroke="#7B3F1A" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="18" cy="18" r="1.5" fill="#7B3F1A" />
        </svg>
      ),
    },
    {
      label: 'Small Batches, Big Smiles',
      desc: 'We bake in small runs so every item is hand-crafted and sold within hours. If it\'s gone, it\'s gone.',
      svg: (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <path d="M9 26 C9 20 10 16 18 14 C26 16 27 20 27 26" stroke="#7B3F1A" strokeWidth="1.4" strokeLinecap="round" fill="none" />
          <rect x="7" y="25" width="22" height="3" rx="1.5" stroke="#7B3F1A" strokeWidth="1.4" />
          <path d="M14 14 C14 10 22 10 22 14" stroke="#7B3F1A" strokeWidth="1.4" strokeLinecap="round" fill="none" />
        </svg>
      ),
    },
    {
      label: 'Natural Roots',
      desc: 'Premium sourced ingredients, zero additives, no artificial anything. Just flour, water, salt, and time.',
      svg: (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <path d="M18 28 L18 16" stroke="#7B3F1A" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M18 20 C18 20 12 18 10 12 C14 12 17 15 18 16" stroke="#7B3F1A" strokeWidth="1.4" strokeLinecap="round" fill="none" />
          <path d="M18 16 C18 16 22 12 28 13 C26 19 19 19 18 20" stroke="#7B3F1A" strokeWidth="1.4" strokeLinecap="round" fill="none" />
        </svg>
      ),
    },
  ]

  return (
    <section style={{
      background: '#F2EAD8',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      minHeight: 560,
      overflow: 'hidden',
      position: 'relative',
    }}>

      {/* ── LEFT: Text content ── */}
      <div style={{
        padding: '72px 52px 72px 60px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        position: 'relative',
        zIndex: 2,
      }}>

        {/* Eyebrow */}
        <p style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 700,
          fontSize: 11,
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: '#7B3F1A',
          marginBottom: 14,
        }}>The Craft</p>

        {/* Heading */}
        <h2 style={{
          fontFamily: 'Fraunces, serif',
          fontWeight: 900,
          fontSize: 'clamp(88px, 9vw, 72px)',
          color: '#2A0E00',
          lineHeight: 1.08,
          marginBottom: 44,
          letterSpacing: '-0.01em',
        }}>
          Made Slow,<br />
          <em style={{ fontStyle: 'italic' }}>Served Fresh!</em>
        </h2>

        {/* Points */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 30 }}>
          {points.map(p => (
            <div key={p.label} style={{ display: 'flex', gap: 18, alignItems: 'flex-start' }}>
              {/* Icon box */}
              <div style={{
                width: 52,
                height: 52,
                border: '1px solid rgba(123,63,26,0.22)',
                borderRadius: 10,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                background: 'rgba(123,63,26,0.05)',
              }}>
                {p.svg}
              </div>

              <div>
                <div style={{
                  fontFamily: 'Fraunces, serif',
                  fontWeight: 700,
                  fontSize: 16,
                  color: '#2A0E00',
                  marginBottom: 5,
                }}>{p.label}</div>
                <div style={{
                  fontSize: 13,
                  color: 'rgba(42,14,0,0.55)',
                  lineHeight: 1.7,
                  maxWidth: 310,
                }}>{p.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── RIGHT: Image collage ── */}
      <div style={{
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Main full-bleed image */}
        <img
          src="/images/image 63.svg"
          alt="Freshly baked goods"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
          }}
        />

        {/* Soft left-side fade so it blends into the cream bg */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to right, #F2EAD8 0%, rgba(242,234,216,0.1) 0%, transparent 10%)',
          zIndex: 1,
        }} />

        
      </div>
    </section>
  )
}