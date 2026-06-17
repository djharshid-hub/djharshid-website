import { useContent } from '../hooks/useContent'
import { useAdmin } from '../hooks/useAdmin'
import Editable from '../components/Editable'
import { Link } from 'react-router-dom'
import { Instagram, Youtube, Music2, Twitter } from 'lucide-react'

export default function Home() {
  const { content, updateContent } = useContent()
  const { isAdmin } = useAdmin()

  return (
    <div style={{ minHeight: '100vh', position: 'relative', display: 'flex', flexDirection: 'column' }}>
      {/* Hero */}
      <section style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        overflow: 'hidden',
      }}>
        {/* BG image */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url(${content.heroBgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.3)',
          transition: 'background-image 0.4s',
        }} />
        {/* Gradient overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, rgba(10,10,10,0.2) 0%, rgba(10,10,10,0.6) 60%, #0A0A0A 100%)',
        }} />

        {/* Admin: change bg image */}
        {isAdmin && (
          <button
            onClick={() => {
              const url = prompt('Enter new background image URL:', content.heroBgImage)
              if (url) updateContent({ heroBgImage: url })
            }}
            style={{
              position: 'absolute', top: 90, right: 24,
              background: 'rgba(201,168,76,0.9)', color: '#000',
              padding: '6px 14px', borderRadius: 4,
              fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700,
              zIndex: 10,
            }}
          >
            ✏ Change BG Image
          </button>
        )}

        <div style={{ position: 'relative', zIndex: 2, padding: '0 24px', maxWidth: 900, margin: '0 auto' }}>
          <p style={{
            fontFamily: 'var(--font-mono)', fontSize: 12,
            letterSpacing: '0.25em', color: content.accentColor || '#C9A84C',
            textTransform: 'uppercase', marginBottom: 24,
          }}>
            <Editable field="heroTagline" tag="span">Electronic Press Kit</Editable>
          </p>

          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(3.5rem, 12vw, 9rem)',
            fontWeight: 900,
            lineHeight: 0.9,
            letterSpacing: '-0.02em',
            marginBottom: 32,
            color: 'var(--text)',
          }}>
            <Editable field="heroArtistName" tag="span">ARTIST NAME</Editable>
          </h1>

          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(1rem, 2.5vw, 1.25rem)',
            color: 'rgba(240,237,232,0.75)',
            maxWidth: 560, margin: '0 auto 48px',
            lineHeight: 1.7,
          }}>
            <Editable field="heroSubtitle" tag="span">A visionary sound rooted in authentic storytelling.</Editable>
          </p>

          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to={content.heroCtaLink || '/music'} className="btn btn--primary">
              <Editable field="heroCtaText" tag="span">Listen Now</Editable>
            </Link>
            <Link to="/contact" className="btn btn--outline">Book Now</Link>
          </div>
        </div>

        {/* Social icons */}
        <div style={{
          position: 'absolute', bottom: 40, left: '50%', transform: 'translateX(-50%)',
          display: 'flex', gap: 24, zIndex: 2,
        }}>
          {content.socialInstagram && (
            <a href={content.socialInstagram} target="_blank" rel="noreferrer"
              style={{ color: 'rgba(240,237,232,0.5)', transition: 'color 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.color = content.accentColor}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(240,237,232,0.5)'}
            ><Instagram size={20} /></a>
          )}
          {content.socialSpotify && (
            <a href={content.socialSpotify} target="_blank" rel="noreferrer"
              style={{ color: 'rgba(240,237,232,0.5)', transition: 'color 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.color = content.accentColor}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(240,237,232,0.5)'}
            ><Music2 size={20} /></a>
          )}
          {content.socialYoutube && (
            <a href={content.socialYoutube} target="_blank" rel="noreferrer"
              style={{ color: 'rgba(240,237,232,0.5)', transition: 'color 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.color = content.accentColor}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(240,237,232,0.5)'}
            ><Youtube size={20} /></a>
          )}
          {content.socialTwitter && (
            <a href={content.socialTwitter} target="_blank" rel="noreferrer"
              style={{ color: 'rgba(240,237,232,0.5)', transition: 'color 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.color = content.accentColor}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(240,237,232,0.5)'}
            ><Twitter size={20} /></a>
          )}
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: 'absolute', bottom: 40, right: 40,
          fontFamily: 'var(--font-mono)', fontSize: 10,
          letterSpacing: '0.2em', color: 'rgba(240,237,232,0.3)',
          writingMode: 'vertical-rl',
        }}>
          SCROLL DOWN ↓
        </div>
      </section>

      {/* Quick stats strip */}
      <section style={{ background: content.accentColor || '#C9A84C', padding: '20px 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: 16 }}>
            {[
              { label: 'Genre', value: content.aboutGenre || 'Alternative' },
              { label: 'Based In', value: content.aboutHometown || 'Los Angeles' },
              { label: 'Active Since', value: content.aboutYearsActive || '2018' },
            ].map(stat => (
              <div key={stat.label} style={{ textAlign: 'center', color: '#000' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.15em', opacity: 0.6, textTransform: 'uppercase' }}>{stat.label}</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700, marginTop: 2 }}>{stat.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Teaser sections */}
      <section className="section" style={{ paddingTop: 80, paddingBottom: 80 }}>
        <div className="container">
          <div className="grid-2" style={{ gap: 48, alignItems: 'center' }}>
            <div>
              <p className="section-eyebrow">About</p>
              <h2 className="section-title" style={{ marginBottom: 24 }}>
                <Editable field="aboutTitle" tag="span">THE STORY</Editable>
              </h2>
              <p style={{ color: 'var(--text2)', lineHeight: 1.8, marginBottom: 32 }}>
                <Editable field="aboutShortBio" tag="span" multiline>
                  A 50–100 word elevator pitch goes here.
                </Editable>
              </p>
              <Link to="/about" className="btn btn--outline">Full Bio →</Link>
            </div>
            <div style={{ position: 'relative' }}>
              <img
                src={content.aboutImage}
                alt="Artist"
                style={{ width: '100%', aspectRatio: '4/5', objectFit: 'cover', borderRadius: 2 }}
              />
              {isAdmin && (
                <button
                  onClick={() => {
                    const url = prompt('Enter photo URL:', content.aboutImage)
                    if (url) updateContent({ aboutImage: url })
                  }}
                  style={{
                    position: 'absolute', bottom: 12, right: 12,
                    background: 'rgba(201,168,76,0.9)', color: '#000',
                    padding: '6px 12px', borderRadius: 4,
                    fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 700,
                  }}
                >
                  ✏ Change Photo
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Press quote teaser */}
      {(content.pressQuotes || []).length > 0 && (
        <section className="section section--alt" style={{ paddingTop: 80, paddingBottom: 80 }}>
          <div className="container" style={{ textAlign: 'center', maxWidth: 700, margin: '0 auto' }}>
            <p className="section-eyebrow">Press</p>
            <blockquote style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.4rem, 3vw, 2rem)',
              fontStyle: 'italic',
              lineHeight: 1.4,
              marginBottom: 20,
            }}>
              "{content.pressQuotes[0]?.quote}"
            </blockquote>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.15em', color: content.accentColor || '#C9A84C' }}>
              — {content.pressQuotes[0]?.source}, {content.pressQuotes[0]?.year}
            </p>
            <Link to="/press" className="btn btn--ghost" style={{ marginTop: 32 }}>All Press →</Link>
          </div>
        </section>
      )}
    </div>
  )
}
