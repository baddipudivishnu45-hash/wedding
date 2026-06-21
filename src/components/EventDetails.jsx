import { Calendar, Clock, MapPin, Sparkles } from 'lucide-react';
import ScratchCard from './ScratchCard';

export default function EventDetails() {
  const events = [
    {
      title: "Haldi & Mehendi",
      date: "Tuesday, June 23, 2026",
      time: "10:30 AM onwards",
      notes: "Blessing the bride and groom with holy turmeric paste followed by an afternoon of beautiful henna art and celebratory music."
    },
    {
      title: "Shubh Muhurtham",
      date: "Thursday, June 25, 2026",
      time: "6:30 AM - 7:40 AM",
      location: "Chekuri Convention Hall, Adoni",
      notes: "Solemnization of our wedding vows (Mangalyadharanam) and traditional South Indian rituals, followed by breakfast.",
      mapLink: "https://maps.google.com/?q=Chekuri+Convention+Hall+Adoni"
    },
    {
      title: "Wedding Reception",
      date: "Thursday, June 25, 2026",
      time: "11:00 AM",
      location: "Chekuri Convention Hall, Adoni",
      notes: "Join us for a grand celebratory lunch and reception as we begin our new journey together.",
      mapLink: "https://maps.google.com/?q=Chekuri+Convention+Hall+Adoni"
    }
  ];

  return (
    <section
      id="details"
      className="section-padding"
      style={{
        backgroundColor: 'var(--bg-primary)',
        overflow: 'hidden',
        paddingTop: '3rem'
      }}
    >
      <div className="container">
        {/* Header */}
        <div
          className="text-center reveal"
          style={{ marginBottom: '6rem' }}
        >
          <span className="uppercase-track">The Itinerary</span>
          <h2
            style={{
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              color: 'var(--text-primary)',
              marginTop: '1rem'
            }}
          >
            Wedding <span className="serif-italic" style={{ color: 'var(--accent-gold)' }}>Details</span>
          </h2>
          <div
            style={{
              width: '40px',
              height: '1px',
              backgroundColor: 'var(--accent-gold)',
              margin: '1.5rem auto 0'
            }}
          />
        </div>

        {/* 3-Column Itinerary Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '2.5rem'
          }}
          className="details-grid"
        >
          {events.map((event, index) => {
            const cardContent = (
              <>
                {/* Event Title */}
                <div>
                  <h3
                    style={{
                      fontSize: '1.8rem',
                      color: 'var(--text-primary)',
                      marginBottom: '1.5rem',
                      fontFamily: 'var(--font-serif)'
                    }}
                  >
                    {event.title}
                  </h3>
                  
                  {/* Dividers */}
                  <div
                    style={{
                      width: '30px',
                      height: '1px',
                      backgroundColor: 'var(--accent-gold)',
                      marginBottom: '2rem'
                    }}
                  />

                  {/* Details List */}
                  <ul
                    style={{
                      listStyle: 'none',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '1.25rem',
                      marginBottom: '2rem'
                    }}
                  >
                    {event.date && (
                      <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                        <Calendar size={16} style={{ color: 'var(--accent-gold-dark)', flexShrink: 0 }} />
                        <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{event.date}</span>
                      </li>
                    )}
                    {event.time && (
                      <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                        <Clock size={16} style={{ color: 'var(--accent-gold-dark)', flexShrink: 0 }} />
                        <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{event.time}</span>
                      </li>
                    )}
                    {event.location && (
                      <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                        <MapPin size={16} style={{ color: 'var(--accent-gold-dark)', flexShrink: 0 }} />
                        <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{event.location}</span>
                      </li>
                    )}
                    {event.dressCode && (
                      <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                        <Sparkles size={16} style={{ color: 'var(--accent-gold-dark)', flexShrink: 0, marginTop: '3px' }} />
                        <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                          <strong>Dress Code:</strong> {event.dressCode}
                        </span>
                      </li>
                    )}
                  </ul>

                  <p
                    style={{
                      fontSize: '0.9rem',
                      lineHeight: '1.5',
                      marginBottom: '2.5rem'
                    }}
                  >
                    {event.notes}
                  </p>
                </div>

                {/* Action Link */}
                {event.mapLink && (
                  <a
                    href={event.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      alignSelf: 'flex-start',
                      fontSize: '0.7rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.2em',
                      color: 'var(--accent-gold-dark)',
                      fontWeight: 500,
                      borderBottom: '1px solid var(--accent-gold-dark)',
                      paddingBottom: '2px',
                      transition: 'color 0.3s, border-color 0.3s'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.color = 'var(--text-primary)';
                      e.target.style.borderColor = 'var(--text-primary)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.color = 'var(--accent-gold-dark)';
                      e.target.style.borderColor = 'var(--accent-gold-dark)';
                    }}
                  >
                    View Directions
                  </a>
                )}
              </>
            );

            if (index === 1) {
              return (
                <div key={index} className="reveal-slide-up delay-2">
                  <ScratchCard height={500}>
                    <div
                      className="royal-card"
                      style={{
                        padding: '3rem 2.5rem',
                        border: '2.5px solid var(--accent-gold)',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        height: '100%',
                        backgroundColor: 'var(--bg-primary)'
                      }}
                    >
                      {cardContent}
                    </div>
                  </ScratchCard>
                </div>
              );
            }

            return (
              <div
                key={index}
                className={`reveal-slide-up delay-${index + 1} royal-card`}
                style={{
                  padding: '3rem 2.5rem',
                  border: '2px solid rgba(214, 175, 55, 0.25)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
                  position: 'relative'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.borderColor = 'var(--accent-gold)';
                  e.currentTarget.style.boxShadow = '0 12px 30px rgba(74, 7, 30, 0.08)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = 'rgba(214, 175, 55, 0.25)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                {cardContent}
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .details-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }
        @media (max-width: 480px) {
          .royal-card {
            padding: 2rem 1.5rem !important;
          }
        }
      `}</style>
    </section>
  );
}
