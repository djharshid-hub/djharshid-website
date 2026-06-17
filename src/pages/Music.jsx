import { useContent } from '../hooks/useContent'
import Editable from '../components/Editable'
import { ExternalLink } from 'lucide-react'

export default function Music() {
  const { content } = useContent()
  const accent = content.accentColor || '#C9A84C'

  return (
    <div className="page">
      <section style={{ padding: '80px 0 60px', background: 'var(--bg2)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <p className="section-eyebrow">Discography</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 6vw, 5rem)', fontWeight: 900, lineHeight: 1 }}>
            <Editable field="musicTitle" tag="span">MUSIC</Editable>
          </h1>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Embed */}
          {content.musicEmbedUrl && (
            <div style={{ marginBottom: 64 }}>
              <iframe
                src={content.musicEmbedUrl}
                width="100%"
                height="380"
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                style={{ borderRadius: 4, border: '1px solid var(--border)' }}
              />
            </div>
          )}

          {/* Track list */}
          <div>
            <h2 style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.2em', color: accent, textTransform: 'uppercase', marginBottom: 24 }}>
              Featured Tracks
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {(content.tracks || []).map((track, i) => (
                <div key={track.id} style={{
                  display: 'flex', alignItems: 'center', gap: 20,
                  padding: '20px 0', borderBottom: '1px solid var(--border)',
                  transition: 'background 0.15s',
                }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--bg2)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'none'}
                >
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text2)', width: 24, flexShrink: 0 }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', marginBottom: 2 }}>{track.title}</div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text2)' }}>{track.album} · {track.year}</div>
                  </div>
                  {track.link && track.link !== '#' && (
                    <a href={track.link} target="_blank" rel="noreferrer"
                      style={{ color: accent, display: 'flex', alignItems: 'center', gap: 4, fontFamily: 'var(--font-mono)', fontSize: 11 }}
                    >
                      Listen <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
