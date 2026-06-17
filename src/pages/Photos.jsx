import { useState } from 'react'
import { useContent } from '../hooks/useContent'
import Editable from '../components/Editable'
import { X, ChevronLeft, ChevronRight, Download } from 'lucide-react'

export default function Photos() {
  const { content } = useContent()
  const accent = content.accentColor || '#C9A84C'
  const [lightbox, setLightbox] = useState(null)
  const photos = content.photos || []

  const prev = () => setLightbox(i => (i - 1 + photos.length) % photos.length)
  const next = () => setLightbox(i => (i + 1) % photos.length)

  return (
    <div className="page">
      <section style={{ padding: '80px 0 60px', background: 'var(--bg2)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <p className="section-eyebrow">Gallery</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 6vw, 5rem)', fontWeight: 900, lineHeight: 1 }}>
            <Editable field="photosTitle" tag="span">PHOTOS</Editable>
          </h1>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text2)', marginBottom: 32, letterSpacing: '0.1em' }}>
            {photos.length} photos — click to view full size
          </p>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: 4,
          }}>
            {photos.map((photo, i) => (
              <div
                key={photo.id}
                onClick={() => setLightbox(i)}
                style={{
                  position: 'relative', overflow: 'hidden',
                  aspectRatio: i % 5 === 0 ? '16/9' : '4/3',
                  cursor: 'pointer',
                  gridColumn: i % 5 === 0 ? 'span 2' : 'span 1',
                }}
              >
                <img
                  src={photo.url}
                  alt={photo.caption}
                  style={{
                    width: '100%', height: '100%', objectFit: 'cover',
                    transition: 'transform 0.4s ease, filter 0.3s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.04)'; e.currentTarget.style.filter = 'brightness(0.7)' }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.filter = 'brightness(1)' }}
                />
                <div style={{
                  position: 'absolute', bottom: 0, left: 0, right: 0,
                  background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
                  padding: '20px 12px 12px',
                  opacity: 0, transition: 'opacity 0.3s',
                }}
                  onMouseEnter={e => e.currentTarget.style.opacity = 1}
                  onMouseLeave={e => e.currentTarget.style.opacity = 0}
                >
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: '#fff' }}>{photo.caption}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.96)',
          zIndex: 9000, display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}
          onClick={() => setLightbox(null)}
        >
          <button onClick={e => { e.stopPropagation(); prev() }} style={{
            position: 'absolute', left: 20, color: 'var(--text)',
            background: 'rgba(255,255,255,0.1)', border: 'none',
            width: 48, height: 48, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <ChevronLeft size={24} />
          </button>

          <div onClick={e => e.stopPropagation()} style={{ maxWidth: '85vw', maxHeight: '85vh', position: 'relative' }}>
            <img
              src={photos[lightbox]?.url}
              alt={photos[lightbox]?.caption}
              style={{ maxWidth: '85vw', maxHeight: '80vh', objectFit: 'contain' }}
            />
            <div style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '12px 0',
            }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text2)' }}>
                {photos[lightbox]?.caption}
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text2)' }}>
                {lightbox + 1} / {photos.length}
              </span>
            </div>
            <a
              href={photos[lightbox]?.url}
              download
              target="_blank"
              rel="noreferrer"
              style={{
                position: 'absolute', top: 12, right: 12,
                background: 'rgba(255,255,255,0.1)',
                color: '#fff', padding: '8px 14px', borderRadius: 4,
                display: 'flex', alignItems: 'center', gap: 6,
                fontFamily: 'var(--font-mono)', fontSize: 11,
              }}
              onClick={e => e.stopPropagation()}
            >
              <Download size={13} /> Download
            </a>
          </div>

          <button onClick={e => { e.stopPropagation(); next() }} style={{
            position: 'absolute', right: 20, color: 'var(--text)',
            background: 'rgba(255,255,255,0.1)', border: 'none',
            width: 48, height: 48, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <ChevronRight size={24} />
          </button>

          <button onClick={() => setLightbox(null)} style={{
            position: 'absolute', top: 20, right: 20,
            color: 'var(--text)', background: 'none',
          }}>
            <X size={28} />
          </button>
        </div>
      )}
    </div>
  )
}
