import { useState, useEffect } from 'react';

export default function CinematicOpening({ onComplete }) {
  const [flapOpened, setFlapOpened] = useState(false);
  const [cardSlidOut, setCardSlidOut] = useState(false);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  const handleOpen = () => {
    // 1. Open the envelope flap
    setFlapOpened(true);

    // 2. Slide the inner invitation card out of the envelope pocket
    setTimeout(() => {
      setCardSlidOut(true);
    }, 800);

    // 3. Fade out the entire envelope screen overlay
    setTimeout(() => {
      setIsFadingOut(true);
    }, 2800);

    // 4. Remove component from DOM & enable body scrolling
    setTimeout(() => {
      setIsVisible(false);
      if (onComplete) onComplete();
    }, 3800);
  };

  if (!isVisible) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100vh',
        backgroundColor: 'var(--bg-primary)', // Matches website backdrop exactly
        color: 'var(--text-primary)',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        opacity: isFadingOut ? 0 : 1,
        transition: 'opacity 1s cubic-bezier(0.16, 1, 0.3, 1)',
        overflow: 'hidden',
        perspective: '1200px'
      }}
    >
      {/* Floating Gold Dust Particles */}
      <div className="gold-dust-container">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="gold-particle"
            style={{
              position: 'absolute',
              width: `${Math.random() * 4 + 2}px`,
              height: `${Math.random() * 4 + 2}px`,
              background: 'var(--accent-gold)', // Golden dust
              borderRadius: '50%',
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.4 + 0.2,
              animation: `floatUp ${Math.random() * 6 + 6}s linear infinite`,
              animationDelay: `${Math.random() * -5}s`
            }}
          />
        ))}
      </div>

      {/* Hanging Marigold Garlands Decor at the Top */}
      <div className="garland-container">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="garland-string" style={{ height: `${20 + (i % 3) * 10}px` }}>
            <div className="marigold-flower marigold-orange" />
            <div className="marigold-flower marigold-yellow" />
            {i % 2 === 0 && <div className="marigold-flower marigold-orange" />}
            <div className="marigold-green" />
          </div>
        ))}
      </div>

      {/* Title Header */}
      <div
        style={{
          marginBottom: '2.5rem',
          textAlign: 'center',
          opacity: flapOpened ? 0 : 1,
          transform: flapOpened ? 'translateY(-20px)' : 'translateY(0)',
          transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
          zIndex: 20
        }}
      >
        <span
          style={{
            fontSize: '0.7rem',
            letterSpacing: '5px',
            textTransform: 'uppercase',
            color: 'var(--accent-gold)',
            fontWeight: 600,
            display: 'block',
            marginBottom: '0.5rem'
          }}
        >
          Shubh Vivah
        </span>
        <h1
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '1.8rem',
            letterSpacing: '2px',
            color: 'var(--text-primary)'
          }}
        >
          PAVAN & AKSHITHA
        </h1>
      </div>

      {/* Interactive 3D Envelope */}
      <div
        className="envelope-wrapper"
        style={{
          position: 'relative',
          width: 'min(90vw, 420px)',
          height: '270px',
          zIndex: 10
        }}
      >
        {/* Envelope Back Base */}
        <div
          className="envelope-back"
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            background: 'linear-gradient(135deg, var(--bg-royal-light) 0%, var(--bg-royal) 100%)',
            border: '2px solid var(--accent-gold)',
            borderRadius: '6px',
            boxShadow: '0 20px 50px rgba(74, 7, 30, 0.4)',
            zIndex: 1
          }}
        >
          {/* Inner Invitation Card */}
          <div
            className={`invitation-card ${cardSlidOut ? 'slid-out' : ''}`}
            style={{
              position: 'absolute',
              width: '94%',
              height: '92%',
              top: '4%',
              left: '3%',
              background: 'var(--bg-primary)',
              border: '2px solid var(--accent-gold)',
              borderRadius: '4px',
              padding: '1.8rem 1.5rem',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              boxSizing: 'border-box',
              boxShadow: 'inset 0 0 20px rgba(74, 7, 30, 0.05)',
              transform: cardSlidOut ? 'translateY(-65%) scale(1.1) rotate(-1deg)' : 'translateY(0) scale(0.98)',
              zIndex: cardSlidOut ? 5 : 2,
              opacity: 1,
              transition: 'transform 1.4s cubic-bezier(0.16, 1, 0.3, 1), z-index 0s step-end'
            }}
          >
            {/* Small card mandala */}
            <svg viewBox="0 0 100 100" style={{ width: '40px', height: '40px', opacity: 0.8, marginBottom: '0.5rem' }}>
              <circle cx="50" cy="50" r="30" fill="none" stroke="var(--accent-gold-dark)" strokeWidth="0.8" />
              <circle cx="50" cy="50" r="22" fill="none" stroke="var(--accent-gold-dark)" strokeWidth="0.5" strokeDasharray="1,1" />
              {[...Array(12)].map((_, idx) => {
                const angle = (idx * 360) / 12;
                return (
                  <circle
                    key={idx}
                    cx={50 + 22 * Math.cos((angle * Math.PI) / 180)}
                    cy={50 + 22 * Math.sin((angle * Math.PI) / 180)}
                    r="1.5"
                    fill="var(--accent-gold-dark)"
                  />
                );
              })}
            </svg>

            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.55rem',
                letterSpacing: '3px',
                textTransform: 'uppercase',
                color: 'var(--text-secondary)'
              }}
            >
              The Royal Wedding of
            </span>
            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.3rem, 5.5vw, 1.8rem)',
                color: 'var(--text-primary)',
                margin: '0.4rem 0'
              }}
            >
              Pavan & Akshitha
            </h2>
            <div style={{ width: '30px', height: '1px', backgroundColor: 'var(--accent-gold)', margin: '0.5rem 0' }} />
            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.7rem',
                color: 'var(--text-secondary)',
                letterSpacing: '1px',
                lineHeight: 1.4
              }}
            >
              Chekuri Convention Hall, Adoni <br />
              June 25, 2026
            </p>
          </div>

          {/* Top Flap (3D folding triangle) */}
          <div
            className={`envelope-top-flap ${flapOpened ? 'opened' : ''}`}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '50%',
              transformOrigin: 'top center',
              transform: flapOpened ? 'rotateX(180deg)' : 'rotateX(0deg)',
              transition: 'transform 1.2s ease-in-out',
              zIndex: flapOpened ? 2 : 4, // Tuck behind card when opened
              pointerEvents: 'none'
            }}
          >
            {/* SVG drawing triangle flap with gold borders */}
            <svg viewBox="0 0 100 50" preserveAspectRatio="none" style={{ width: '100%', height: '100%', display: 'block' }}>
              <polygon points="0,0 100,0 50,50" fill="var(--bg-royal-light)" stroke="var(--accent-gold)" strokeWidth="0.8" />
              <polygon points="4,1 96,1 50,45" fill="none" stroke="rgba(250, 240, 210, 0.4)" strokeWidth="0.5" strokeDasharray="2,2" />
            </svg>
          </div>

          {/* Left Side Pocket Flap */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              clipPath: 'polygon(0% 0%, 50% 50%, 0% 100%)',
              background: 'var(--bg-royal)',
              borderRight: '1px solid rgba(212, 175, 55, 0.25)',
              zIndex: 3,
              pointerEvents: 'none'
            }}
          />

          {/* Right Side Pocket Flap */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              clipPath: 'polygon(100% 0%, 50% 50%, 100% 100%)',
              background: 'var(--bg-royal)',
              borderLeft: '1px solid rgba(212, 175, 55, 0.25)',
              zIndex: 3,
              pointerEvents: 'none'
            }}
          />

          {/* Bottom Pocket Flap */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              clipPath: 'polygon(0% 100%, 50% 46%, 100% 100%)',
              background: 'var(--bg-royal-light)',
              borderTop: '1px solid rgba(212, 175, 55, 0.4)',
              zIndex: 3,
              pointerEvents: 'none'
            }}
          />

          {/* Gold Wax Seal (Floating Button) */}
          <div
            onClick={handleOpen}
            style={{
              position: 'absolute',
              top: '46%',
              left: '50%',
              transform: flapOpened ? 'translate(-50%, -150%) scale(0)' : 'translate(-50%, -50%) scale(1)',
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, #FAF0D2 0%, var(--accent-gold) 60%, var(--accent-gold-dark) 100%)',
              border: '2px double #4A071E',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              zIndex: 10,
              boxShadow: '0 6px 18px rgba(0,0,0,0.5)',
              opacity: flapOpened ? 0 : 1,
              transition: 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.6s ease',
              animation: 'pulseGlow 2.5s infinite alternate'
            }}
            className="wax-seal"
          >
            {/* Monogram Seal character */}
            <span
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '0.8rem',
                color: '#2D0412',
                fontWeight: 'bold',
                letterSpacing: '1px',
                textShadow: '0 1px 0 rgba(255,255,255,0.4)'
              }}
            >
              ॐ
            </span>
          </div>
        </div>
      </div>

      <div
        style={{
          marginTop: '3.5rem',
          opacity: flapOpened ? 0 : 0.7,
          transform: flapOpened ? 'translateY(15px)' : 'translateY(0)',
          transition: 'all 0.8s',
          fontSize: '0.7rem',
          textTransform: 'uppercase',
          letterSpacing: '3px',
          color: 'var(--text-secondary)'
        }}
      >
        Tap the golden seal to open
      </div>

      <style>{`
        @keyframes floatUp {
          0% {
            transform: translateY(100vh) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.5;
          }
          90% {
            opacity: 0.5;
          }
          100% {
            transform: translateY(-20vh) rotate(360deg);
            opacity: 0;
          }
        }
        @keyframes pulseGlow {
          0% {
            box-shadow: 0 4px 12px rgba(212, 175, 55, 0.3);
          }
          100% {
            box-shadow: 0 4px 28px rgba(212, 175, 55, 0.75), 0 0 10px rgba(250, 240, 210, 0.3);
            transform: translate(-50%, -50%) scale(1.06);
          }
        }
      `}</style>
    </div>
  );
}
