import { useContent } from '../hooks/useContent'
import Editable from '../components/Editable'

export default function Press() {
  const { content } = useContent()
  const accent = content.accentColor || '#C9A84C'

  return (
    <div className="page">
      <section style={{ padding: '80px 0 60px', background: 'var(--bg2)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <p className="section-eyebrow">Media</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 6vw, 5rem)', fontWeight: 900, lineHeight: 1 }}>
            <Editable field="pressTitle" tag="span">PRESS</Editable>
          </h1>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Quotes */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {(content.pressQuotes || []).map((q, i) => (
              <div key={q.id} style={{
                padding: '48px 0',
                borderBottom: '1px solid var(--border)',
                display: 'grid',
                gridTemplateColumns: '1fr 3fr',
                gap: 48,
                alignItems: 'center',
              }}>
                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.15em', color: accent, textTransform: 'uppercase' }}>
                    {q.source}
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text2)', marginTop: 4 }}>
                    {q.year}
                  </div>
                </div>
                <blockquote style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.2rem, 2.5vw, 1.6rem)',
                  fontStyle: 'italic',
                  lineHeight: 1.5,
                  color: 'var(--text)',
                }}>
                  "{q.quote}"
                </blockquote>
              </div>
            ))}
          </div>

          {/* Press logos */}
          {(content.pressLogos || []).length > 0 && (
            <div style={{ marginTop: 80 }}>
              <h2 style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.2em', color: 'var(--text2)', textTransform: 'uppercase', marginBottom: 40, textAlign: 'center' }}>
                As Seen In
              </h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, justifyContent: 'center', alignItems: 'center' }}>
                {(content.pressLogos || []).map(logo => (
                  <div key={logo.id} style={{
                    padding: '16px 28px',
                    border: '1px solid var(--border)',
                    borderRadius: 2,
                    minWidth: 120,
                    textAlign: 'center',
                  }}>
                    {logo.imageUrl ? (
                      <img src={logo.imageUrl} alt={logo.name} style={{ height: 32, objectFit: 'contain', filter: 'brightness(0.6)' }} />
                    ) : (
                      <span style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontStyle: 'italic', color: 'var(--text2)' }}>
                        {logo.name}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
