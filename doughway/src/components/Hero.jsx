import heroImg from '/images/herro.svg'
import group from '/images/Group 16.svg'

export default function Hero() {
  return (
    <section
      style={{
        marginTop: 60,
        position: 'relative',
        minHeight: '92vh',
        overflow: 'hidden',
        padding: 10,
        background:'#F2EAD8',
      }}
    >
      {/* Hero Image */}
      <img
        src={heroImg}
        alt="Doughway Hero"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center top',
          borderRadius: 40,
          boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
        }}
      />

      {/* Group image BELOW hero */}
      <img
        src={group}
        alt="Decorative"
        style={{
          width: '100%',
          marginTop: 20
        }}
      />

      {/* Subtle overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(to right, rgba(251,246,236,0.15) 0%, transparent 55%)',
          zIndex: 1
        }}
      />
    </section>
  )
}