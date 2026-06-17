import { useContent } from '../hooks/useContent'
import Editable from '../components/Editable'

export default function Videos() {
  const { content } = useContent()
  const accent = content.accentColor || '#C9A84C'

  return (
    <div className="page">
      <section style={{ padding: '80px 0 60px', background: 'var(--bg2)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <p className="section-eyebrow">Visual</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 6vw, 5rem)', fontWeight: 900, lineHeight: 1 }}>
            <Editable field="videosTitle" tag="span">VIDEOS</Editable>
          </h1>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 64 }}>
            {(content.videos || []).map((video, i) => (
              <div key={video.id} className={i % 2 === 1 ? 'grid-2' : 'grid-2'} style={{
                display: 'grid',
                gridTemplateColumns: i % 2 === 0 ? '3fr 2fr' : '2fr 3fr',
                gap: 48,
                alignItems: 'center',
              }}>
                {i % 2 === 0 ? (
                  <>
                    <div style={{ borderRadius: 2, overflow: 'hidden', aspectRatio: '16/9' }}>
                      <iframe
                        src={video.embedUrl}
                        width="100%" height="100%"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        style={{ display: 'block' }}
                      />
                    </div>
                    <div>
                      <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.15em', color: accent, marginBottom: 12 }}>
                        {String(i + 1).padStart(2, '0')}
                      </p>
                      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, marginBottom: 16 }}>{video.title}</h2>
                      <p style={{ color: 'var(--text2)', lineHeight: 1.7 }}>{video.description}</p>
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.15em', color: accent, marginBottom: 12 }}>
                        {String(i + 1).padStart(2, '0')}
                      </p>
                      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, marginBottom: 16 }}>{video.title}</h2>
                      <p style={{ color: 'var(--text2)', lineHeight: 1.7 }}>{video.description}</p>
                    </div>
                    <div style={{ borderRadius: 2, overflow: 'hidden', aspectRatio: '16/9' }}>
                      <iframe
                        src={video.embedUrl}
                        width="100%" height="100%"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        style={{ display: 'block' }}
                      />
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
