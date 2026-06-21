import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [prevScrollPos, setPrevScrollPos] = useState(0);
  const [visible, setVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.scrollY;
      
      // Keep navbar visible at the very top
      if (currentScrollPos < 50) {
        setVisible(true);
        setPrevScrollPos(currentScrollPos);
        return;
      }
      
      // Hide on scroll down, show on scroll up
      setVisible(prevScrollPos > currentScrollPos);
      setPrevScrollPos(currentScrollPos);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [prevScrollPos]);

  const navLinks = [
    { label: 'Details', href: '#details' },
    { label: 'Venue', href: '#venue' }
  ];

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav
        style={{
          position: 'fixed',
          top: visible ? 0 : '-100px',
          left: 0,
          width: '100%',
          zIndex: 1000,
          transition: 'top 0.4s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.3s',
          backgroundColor: prevScrollPos > 50 ? 'rgba(252, 250, 246, 0.85)' : 'transparent',
          backdropFilter: prevScrollPos > 50 ? 'blur(10px)' : 'none',
          WebkitBackdropFilter: prevScrollPos > 50 ? 'blur(10px)' : 'none',
          borderBottom: prevScrollPos > 50 ? '1px solid rgba(197, 168, 128, 0.1)' : '1px solid transparent'
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            height: '5rem',
            transition: 'all 0.3s'
          }}
        >
          {/* Logo / Monogram */}
          <a
            href="#"
            onClick={(e) => handleLinkClick(e, '#')}
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.6rem',
              letterSpacing: '0.1em',
              fontWeight: 300,
              color: 'var(--text-primary)'
            }}
          >
            A <span style={{ color: 'var(--accent-gold)', fontSize: '1.2rem', verticalAlign: 'middle' }}>&</span> A
          </a>

          {/* Desktop Navigation */}
          <div
            style={{
              display: 'flex',
              gap: '3rem',
              alignItems: 'center'
            }}
            className="desktop-menu"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.75rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.25em',
                  color: 'var(--text-secondary)',
                  transition: 'color 0.3s',
                  position: 'relative'
                }}
                className="nav-link-hover"
                onMouseEnter={(e) => e.target.style.color = 'var(--accent-gold-dark)'}
                onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Hamburger for mobile */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              display: 'none',
              color: 'var(--text-primary)'
            }}
            className="mobile-menu-toggle"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          right: mobileMenuOpen ? 0 : '-100%',
          width: '100%',
          height: '100vh',
          backgroundColor: 'var(--bg-primary)',
          zIndex: 999,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '2.5rem',
          transition: 'right 0.6s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
      >
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            onClick={(e) => handleLinkClick(e, link.href)}
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '2rem',
              letterSpacing: '0.1em',
              fontWeight: 300,
              color: 'var(--text-primary)'
            }}
          >
            {link.label}
          </a>
        ))}
      </div>

      {/* Styles for responsive display in CSS rules since we need media queries */}
      <style>{`
        @media (max-width: 768px) {
          .desktop-menu {
            display: none !important;
          }
          .mobile-menu-toggle {
            display: block !important;
          }
        }
      `}</style>
    </>
  );
}
