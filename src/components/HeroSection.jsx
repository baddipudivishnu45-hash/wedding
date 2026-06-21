import heroImg from '../assets/couple.JPG';

const MandalaBg = () => (
  <svg
    viewBox="0 0 100 100"
    className="mandala-decoration"
    style={{
      top: '15%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      width: 'clamp(300px, 50vw, 550px)',
      height: 'clamp(300px, 50vw, 550px)',
      opacity: 0.08
    }}
  >
    <circle cx="50" cy="50" r="45" fill="none" stroke="var(--accent-gold)" strokeWidth="0.4" />
    <circle cx="50" cy="50" r="38" fill="none" stroke="var(--accent-gold)" strokeWidth="0.3" strokeDasharray="1,1" />
    <circle cx="50" cy="50" r="28" fill="none" stroke="var(--accent-gold)" strokeWidth="0.4" />
    <circle cx="50" cy="50" r="18" fill="none" stroke="var(--accent-gold)" strokeWidth="0.3" strokeDasharray="2,1" />
    <circle cx="50" cy="50" r="8" fill="none" stroke="var(--accent-gold)" strokeWidth="0.4" />
    {[...Array(36)].map((_, i) => {
      const angle = (i * 360) / 36;
      return (
        <line
          key={i}
          x1="50"
          y1="50"
          x2={50 + 38 * Math.cos((angle * Math.PI) / 180)}
          y2={50 + 38 * Math.sin((angle * Math.PI) / 180)}
          stroke="var(--accent-gold)"
          strokeWidth="0.2"
          opacity="0.5"
        />
      );
    })}
    {[...Array(16)].map((_, i) => {
      const angle = (i * 360) / 16;
      return (
        <circle
          key={i}
          cx={50 + 28 * Math.cos((angle * Math.PI) / 180)}
          cy={50 + 28 * Math.sin((angle * Math.PI) / 180)}
          r="2"
          fill="none"
          stroke="var(--accent-gold)"
          strokeWidth="0.3"
        />
      );
    })}
  </svg>
);

export default function HeroSection() {
  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
        backgroundColor: 'var(--bg-primary)',
        padding: '8rem 2rem 2rem'
      }}
    >
      {/* Swaying Marigold Garlands Decor at the Top of Hero */}
      <div className="garland-container">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="garland-string" style={{ height: `${20 + (i % 3) * 8}px` }}>
            <div className="marigold-flower marigold-orange" />
            <div className="marigold-flower marigold-yellow" />
            <div className="marigold-green" />
          </div>
        ))}
      </div>

      {/* Rotating Mandala Decor in Background */}
      <MandalaBg />

      {/* Editorial Content Layout */}
      <div
        className="container"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          zIndex: 2,
          position: 'relative'
        }}
      >
        {/* Monogram */}
        <span
          className="uppercase-track reveal"
          style={{
            marginBottom: '1.5rem',
            opacity: 0,
            transform: 'translateY(20px)',
            animation: 'fadeInUp 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.2s forwards',
            color: 'var(--accent-gold-dark)',
            fontWeight: 600,
            fontSize: '0.85rem'
          }}
        >
          Shubh Vivah • June 25, 2026 • Chekuri Convention Hall, Adoni
        </span>

        {/* Large Names */}
        <h1
          style={{
            fontSize: 'clamp(3rem, 8vw, 6.5rem)',
            fontWeight: 300,
            lineHeight: 1.1,
            color: 'var(--text-primary)',
            marginBottom: '2rem',
            opacity: 0,
            transform: 'translateY(35px)',
            animation: 'fadeInUp 1.4s cubic-bezier(0.16, 1, 0.3, 1) 0.4s forwards'
          }}
        >
          Pavan <span className="script-font" style={{ fontSize: 'clamp(2.5rem, 8vw, 6rem)', color: 'var(--accent-gold)' }}>&</span> Akshitha
        </h1>

        {/* Short luxury poetry hook */}
        <p
          className="serif-italic"
          style={{
            fontSize: 'clamp(1.1rem, 2vw, 1.6rem)',
            color: 'var(--text-secondary)',
            maxWidth: '650px',
            marginBottom: '4rem',
            opacity: 0,
            transform: 'translateY(20px)',
            animation: 'fadeInUp 1.4s cubic-bezier(0.16, 1, 0.3, 1) 0.6s forwards'
          }}
        >
          “Two souls with but a single thought, two hearts that beat as one. Celebrating the beginning of our forever.”
        </p>

        {/* Central Landscape Portrait (generated couple image) */}
        <div className="hero-image-container">
          <div
            style={{
              width: '100%',
              height: '100%',
              overflow: 'hidden',
              position: 'relative'
            }}
          >
            <img
              src={heroImg}
              alt="Pavan and Akshitha"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center 35%',
                opacity: 0.95,
                transform: 'scale(1.05)',
                animation: 'zoomOutSlow 2.5s cubic-bezier(0.16, 1, 0.3, 1) 0.8s forwards'
              }}
            />
            {/* Overlay Gradient for high premium editorial style */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: 'linear-gradient(to bottom, transparent 70%, rgba(255, 253, 248, 0.4))',
                pointerEvents: 'none'
              }}
            />
          </div>
        </div>

        {/* Micro-animated scroll indicator */}
        <div
          style={{
            marginTop: '2.5rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.75rem',
            opacity: 0,
            animation: 'fadeIn 1s ease-in 2s forwards'
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.65rem',
              textTransform: 'uppercase',
              letterSpacing: '0.3em',
              color: 'var(--text-secondary)'
            }}
          >
            Scroll to begin
          </span>
          <div
            style={{
              width: '1px',
              height: '50px',
              backgroundColor: 'var(--accent-gold)',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            <div
              style={{
                width: '100%',
                height: '50%',
                backgroundColor: 'var(--text-primary)',
                position: 'absolute',
                top: 0,
                left: 0,
                animation: 'scrollIndicator 2s cubic-bezier(0.16, 1, 0.3, 1) infinite'
              }}
            />
          </div>
        </div>
      </div>

      {/* Embedded keyframe animations specifically for the hero section */}
      <style>{`
        .hero-image-container {
          width: 100%;
          max-width: 750px;
          height: clamp(500px, 75vh, 680px);
          overflow: hidden;
          position: relative;
          border: 2px solid var(--accent-gold);
          padding: 8px;
          background-color: var(--bg-secondary);
          opacity: 0;
          transform: scale(0.97);
          animation: scaleUpReveal 1.8s cubic-bezier(0.16, 1, 0.3, 1) 0.8s forwards;
        }
        @media (max-width: 768px) {
          .hero-image-container {
            height: clamp(350px, 55vh, 480px) !important;
            padding: 5px;
          }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes scaleUpReveal {
          from {
            opacity: 0;
            transform: scale(0.97);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        @keyframes zoomOutSlow {
          from {
            transform: scale(1.08);
          }
          to {
            transform: scale(1.01);
          }
        }
        @keyframes scrollIndicator {
          0% {
            transform: translateY(-100%);
          }
          50%, 100% {
            transform: translateY(200%);
          }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </section>
  );
}
