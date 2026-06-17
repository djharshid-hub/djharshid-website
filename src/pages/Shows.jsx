import { useContent } from '../hooks/useContent'
import Editable from '../components/Editable'
import { ExternalLink, MapPin, Calendar } from 'lucide-react'

export default function Shows() {
  const { content } = useContent()
  const accent = content.accentColor || '#C9A84C'

  return (
    <div className="page">
      <section style={{ padding: '80px 0 60px', background: 'var(--bg2)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <p className="section-eyebrow">Live</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 6vw, 5rem)', fontWeight: 900, lineHeight: 1 }}>
            <Editable field="showsTitle" tag="span">TOUR DATES</Editable>
          </h1>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 800, margin: '0 auto' }}>
          {(content.shows || []).length === 0 ? (
            <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--text2)' }}>
              <Calendar size={48} style={{ opacity: 0.2, margin: '0 auto 16px' }} />
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: 13, letterSpacing: '0.1em' }}>
                No upcoming dates. Check back soon.
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {(content.shows || []).map(show => (
                <div key={show.id} style={{
                  display: 'grid',
                  gridTemplateColumns: '140px 1fr auto',
                  gap: 24,
                  alignItems: 'center',
                  padding: '28px 0',
                  borderBottom: '1px solid var(--border)',
                  transition: 'all 0.2s',
                }}
                  onMouseEnter={e => {
                    e.currentTarget.style.paddingLeft = '12px'
                    e.currentTarget.style.borderLeftColor = accent
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.paddingLeft = '0'
                  }}
                >
                  <div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: accent, fontWeight: 700 }}>
                      {show.date}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700, marginBottom: 4 }}>
                      {show.venue}
                    </div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text2)', display: 'flex', alignItems: 'center', gap: 4 }}>
                      <MapPin size={11} /> {show.city}
                    </div>
                  </div>
                  {show.ticketLink && show.ticketLink !== '#' ? (
                    <a href={show.ticketLink} target="_blank" rel="noreferrer" className="btn btn--outline" style={{ fontSize: 11, padding: '10px 20px' }}>
                      Tickets <ExternalLink size={11} style={{ display: 'inline', marginLeft: 4 }} />
                    </a>
                  ) : (
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text2)' }}>TBA</span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
