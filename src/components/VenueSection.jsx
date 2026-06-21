export default function VenueSection() {
  return (
    <section
      id="venue"
      className="section-padding"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        borderTop: '1px solid rgba(197, 168, 128, 0.1)',
        borderBottom: '1px solid rgba(197, 168, 128, 0.1)',
        overflow: 'hidden',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        padding: '6rem 2rem'
      }}
    >
      <div className="container reveal" style={{ maxWidth: '600px' }}>
        <span className="uppercase-track" style={{ letterSpacing: '0.3em', fontSize: '0.8rem', color: 'var(--accent-gold-dark)' }}>The Destination</span>
        <h2
          style={{
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            color: 'var(--text-primary)',
            marginTop: '1.5rem',
            marginBottom: '1rem',
            fontFamily: 'var(--font-serif)',
            fontWeight: 300,
            lineHeight: 1.2
          }}
        >
          Chekuri Convention Hall
        </h2>
        <span
          className="serif-italic"
          style={{
            fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
            color: 'var(--accent-gold)',
            display: 'block',
            letterSpacing: '0.05em'
          }}
        >
          Adoni, Andhra Pradesh
        </span>
        <div
          style={{
            width: '50px',
            height: '1px',
            backgroundColor: 'var(--accent-gold)',
            margin: '2rem auto 2.5rem'
          }}
        />
        <a
          href="https://maps.google.com/?q=Chekuri+Convention+Hall+Adoni"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-block',
            fontSize: '0.75rem',
            textTransform: 'uppercase',
            letterSpacing: '0.2em',
            color: 'var(--accent-gold-dark)',
            fontWeight: 500,
            border: '1px solid var(--accent-gold-dark)',
            padding: '0.8rem 2rem',
            textDecoration: 'none',
            transition: 'all 0.3s ease-in-out'
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = 'var(--accent-gold-dark)';
            e.target.style.color = 'var(--bg-primary)';
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = 'transparent';
            e.target.style.color = 'var(--accent-gold-dark)';
          }}
        >
          View Map Location
        </a>
      </div>
    </section>
  );
}
