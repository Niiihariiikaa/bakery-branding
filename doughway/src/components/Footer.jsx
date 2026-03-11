import { useState } from 'react'

export default function Footer() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await fetch('/api/contact', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      const data = await res.json()
      setStatus(data.message || 'Message sent!')
      setForm({ name: '', email: '', message: '' })
    } catch {
      setStatus('Something went wrong. Please try again.')
    }
  }

  return (
    <footer style={{ background: 'var(--brown-dark)', padding: '80px 48px 48px' }}>
      {/* Logo + CTA */}
      <div style={{ textAlign: 'center', marginBottom: 60 }}>
        <div style={{ fontFamily: 'Gliker Expanded, serif', fontWeight: 900, fontSize: 52, color: 'var(--cream)', letterSpacing: '0.05em', marginBottom: 24 }}>
          DOUGHWAY
        </div>
        <a href="#specials" className="btn-outline-light">Shop Now →</a>
      </div>

      {/* Nav */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 48, borderTop: '1px solid rgba(255,255,255,0.1)', borderBottom: '1px solid rgba(255,255,255,0.1)', padding: '24px 0', marginBottom: 60 }}>
        {['Our Craft','The Daily Batch','Contact Us'].map(link => (
          <a key={link} href="#" style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(245,237,214,0.7)', textDecoration: 'none' }}
            onMouseEnter={e => e.target.style.color = 'var(--cream)'}
            onMouseLeave={e => e.target.style.color = 'rgba(245,237,214,0.7)'}
          >{link}</a>
        ))}
      </div>

      {/* Bottom grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60 }}>
        {/* Visit */}
        <div id="contact">
          <h3 style={{ fontFamily: 'Fraunces, serif', fontWeight: 700, fontSize: 100, color: 'var(--cream)', marginBottom: 20 }}>
            Visit us
          </h3>
          <div style={{ fontSize: 13, color: 'rgba(245,237,214,0.7)', lineHeight: 2 }}>
            Green Park, Punjabi Bagh, Hauz Khas, GK-1<br />
            <br />
            <strong style={{ color: 'var(--cream)', fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Hours</strong><br />
            Monday – Friday: 7:00 AM – 8:00 PM<br />
            Saturday – Sunday: 8:00 AM – 4:00 PM<br />
            <br />
            <strong style={{ color: 'var(--cream)', fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Contact</strong><br />
            hello@doughway.com<br />
            +91 98765 43210
          </div>
        </div>

        {/* Contact form */}
        <div>
          <h3 style={{ fontFamily: 'Fraunces, serif', fontWeight: 500, fontSize: 28, color: 'var(--cream)', marginBottom: 20 }}>
            Get in touch
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[['Name','name','text'],['Email','email','email']].map(([label, field, type]) => (
              <input key={field} type={type} placeholder={label} value={form[field]}
                onChange={e => setForm(p => ({ ...p, [field]: e.target.value }))}
                style={{
                  background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.15)',
                  color: 'var(--cream)', fontFamily: 'Inter, sans-serif', fontSize: 13,
                  padding: '12px 16px', outline: 'none', width: '100%'
                }}
              />
            ))}
            <textarea placeholder="Message" value={form.message} rows={4}
              onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
              style={{
                background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.15)',
                color: 'var(--cream)', fontFamily: 'Inter, sans-serif', fontSize: 13,
                padding: '12px 16px', outline: 'none', width: '100%', resize: 'vertical'
              }}
            />
            <button onClick={handleSubmit} className="btn-primary" style={{ justifyContent: 'center' }}>
              Send Message →
            </button>
            {status && <div style={{ fontSize: 13, color: 'var(--gold)', marginTop: 4 }}>{status}</div>}
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div style={{ marginTop: 48, textAlign: 'center', fontSize: 11, color: 'rgba(245,237,214,0.3)', letterSpacing: '0.05em' }}>
        © 2026 Doughway Bakery. All Rights Reserved.
      </div>
    </footer>
  )
}
