import { useState, useEffect } from 'react';
import CinematicOpening from './components/CinematicOpening';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import EventDetails from './components/EventDetails';
import VenueSection from './components/VenueSection';
import { useIntersectionObserver } from './hooks/useIntersectionObserver';
import './App.css';

function App() {
  const [introCompleted, setIntroCompleted] = useState(false);

  // Hook to handle scroll reveal animations
  useIntersectionObserver('.reveal', { triggerOnce: true });
  useIntersectionObserver('.reveal-slide-up', { triggerOnce: true });
  useIntersectionObserver('.reveal-fade', { triggerOnce: true });
  useIntersectionObserver('.reveal-scale', { triggerOnce: true });

  // Fallback to complete intro automatically if skipped or re-visited
  useEffect(() => {
    // Check if user has already visited in this session
    const visited = sessionStorage.getItem('wedding_visited');
    if (visited) {
      setIntroCompleted(true);
    }
  }, []);

  const handleIntroComplete = () => {
    setIntroCompleted(true);
    sessionStorage.setItem('wedding_visited', 'true');
    // Reinforce the scroll animation triggers on elements
    setTimeout(() => {
      window.dispatchEvent(new Event('scroll'));
    }, 100);
  };

  return (
    <>
      {/* Immersive Cinematic Opening */}
      {!introCompleted && (
        <CinematicOpening onComplete={handleIntroComplete} />
      )}

      {/* Main Layout Container (Fades in when intro completes) */}
      <div
        style={{
          opacity: introCompleted ? 1 : 0,
          transition: 'opacity 1.5s ease-in-out',
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        {/* Header */}
        <Navbar />

        {/* Story Flow */}
        <main>
          <HeroSection />
          <EventDetails />
          <VenueSection />
        </main>

        {/* Footer */}
        <footer
          style={{
            backgroundColor: 'var(--bg-primary)',
            padding: '6rem 2rem 4rem',
            borderTop: '1px solid rgba(197, 168, 128, 0.15)',
            textAlign: 'center'
          }}
        >
          <div className="container">
            {/* Monogram */}
            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '2.5rem',
                letterSpacing: '0.1em',
                fontWeight: 300,
                color: 'var(--text-primary)',
                marginBottom: '1rem'
              }}
            >
              A <span style={{ color: 'var(--accent-gold)' }}>&</span> A
            </div>
            
            <p
              className="uppercase-track"
              style={{
                fontSize: '0.7rem',
                letterSpacing: '0.3em',
                marginBottom: '2rem'
              }}
            >
              Adoni, India • June 25, 2026
            </p>

            <div
              style={{
                width: '30px',
                height: '1px',
                backgroundColor: 'var(--accent-gold)',
                margin: '0 auto 2rem'
              }}
            />

            <p
              style={{
                fontSize: '0.75rem',
                color: 'var(--text-secondary)',
                letterSpacing: '0.05em'
              }}
            >
              Designed with love. Crafted for Pavan & Akshitha.
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}

export default App;
