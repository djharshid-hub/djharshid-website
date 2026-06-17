import { useContent } from '../hooks/useContent'
import { useAdmin } from '../hooks/useAdmin'
import Editable from '../components/Editable'

export default function About() {
  const { content, updateContent } = useContent()
  const { isAdmin } = useAdmin()
  const accent = content.accentColor || '#C9A84C'

  return (
    <div className="page">
      {/* Page header */}
      <section style={{
        padding: '80px 0 60px',
        background: 'var(--bg2)',
        borderBottom: '1px solid var(--border)',
      }}>
        <div className="container">
          <p className="section-eyebrow">
            <Editable field="aboutTitle" tag="span">THE STORY</Editable>
          </p>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.5rem, 6vw, 5rem)',
            fontWeight: 900,
            lineHeight: 1,
          }}>
            <Editable field="heroArtistName" tag="span">ARTIST NAME</Editable>
          </h1>
        </div>
      </section>

      {/* Main content */}
      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ gap: 64, alignItems: 'flex-start' }}>
            {/* Image */}
            <div style={{ position: 'sticky', top: 'calc(var(--nav-height) + 24px)' }}>
              <img
                src={content.aboutImage}
                alt={content.heroArtistName}
                style={{ width: '100%', aspectRatio: '3/4', objectFit: 'cover' }}
              />
              {isAdmin && (
                <button
                  onClick={() => {
                    const url = prompt('Enter photo URL:', content.aboutImage)
                    if (url) updateContent({ aboutImage: url })
                  }}
                  style={{
                    marginTop: 8, width: '100%',
                    background: 'rgba(201,168,76,0.2)', border: `1px dashed ${accent}`,
                    color: accent, padding: '8px',
                    fontFamily: 'var(--font-mono)', fontSize: 11,
                  }}
                >
                  ✏ Change Photo
                </button>
              )}

              {/* Stats */}
              <div style={{ marginTop: 32, display: 'flex', flexDirection: 'column', gap: 16 }}>
                {[
                  { label: 'Genre', field: 'aboutGenre' },
                  { label: 'Hometown', field: 'aboutHometown' },
                  { label: 'Active', field: 'aboutYearsActive' },
                ].map(({ label, field }) => (
                  <div key={field} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', paddingBottom: 12 }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.1em', color: 'var(--text2)', textTransform: 'uppercase' }}>{label}</span>
                    <Editable field={field} tag="span" style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: accent }} />
                  </div>
                ))}
              </div>
            </div>

            {/* Bios */}
            <div>
              <h2 style={{
                fontFamily: 'var(--font-mono)', fontSize: 11,
                letterSpacing: '0.2em', color: accent, textTransform: 'uppercase',
                marginBottom: 16,
              }}>Short Bio</h2>
              <p style={{ fontSize: '1.1rem', lineHeight: 1.8, marginBottom: 48, fontWeight: 300 }}>
                <Editable field="aboutShortBio" tag="span" multiline>Short bio here.</Editable>
              </p>

              <div style={{ width: 40, height: 1, background: accent, marginBottom: 48 }} />

              <h2 style={{
                fontFamily: 'var(--font-mono)', fontSize: 11,
                letterSpacing: '0.2em', color: accent, textTransform: 'uppercase',
                marginBottom: 16,
              }}>Full Biography</h2>
              <p style={{ fontSize: '1rem', lineHeight: 1.9, marginBottom: 24, color: 'rgba(240,237,232,0.85)' }}>
                <Editable field="aboutMediumBio" tag="span" multiline>Medium bio here.</Editable>
              </p>

              <div style={{ marginTop: 24 }}>
                <details style={{ borderTop: '1px solid var(--border)', paddingTop: 24 }}>
                  <summary style={{
                    fontFamily: 'var(--font-mono)', fontSize: 11,
                    letterSpacing: '0.15em', color: accent,
                    textTransform: 'uppercase', cursor: 'pointer', marginBottom: 16,
                    listStyle: 'none',
                  }}>
                    + Expand Full Bio
                  </summary>
                  <p style={{ fontSize: '0.95rem', lineHeight: 1.9, color: 'rgba(240,237,232,0.75)', marginTop: 16 }}>
                    <Editable field="aboutLongBio" tag="span" multiline>Long bio here.</Editable>
                  </p>
                </details>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
