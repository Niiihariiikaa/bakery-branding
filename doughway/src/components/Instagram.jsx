export default function Instagram() {
  return (
    <section
      className="reveal"
      style={{
        background: 'var(--brown-dark)',
        padding: '80px 48px'
      }}
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          marginBottom: 40
        }}
      >
        {/* Title */}
        <h2
          className="section-title"
          style={{
            fontSize: 'clamp(130px, 5vw, 60px)',
            color: 'var(--cream)',
            fontWeight: 500
          }}
        >
          The Doughway{' '}
          <span
            style={{
              color: 'var(--brown-warm)',
              fontStyle: 'italic'
            }}
          >
            Look
          </span>
        </h2>

        {/* Instagram Link */}
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 12,
            fontWeight: 600,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'var(--brown-warm)',
            textDecoration: 'none',
            borderBottom: '1px solid var(--brown-warm)',
            paddingBottom: 6
          }}
        >
          Follow on Instagram
        </a>
      </div>

      {/* Image Grid */}
      <img
        src="/images/Group%2017.png"
        alt="The Doughway Look"
        style={{
          width: '80%',
          display: 'flex',
          justifyContent: 'center',
          marginLeft: '10%',
        }}
      />
    </section>
  )
}