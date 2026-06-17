import { Link } from 'react-router-dom'
import { useContent } from '../hooks/useContent'
import { Instagram, Youtube, Music2, Twitter, Facebook } from 'lucide-react'

export default function Footer() {
  const { content } = useContent()
  const accent = content.accentColor || '#C9A84C'

  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      padding: '48px 0 32px',
      background: 'var(--bg)',
      marginBottom: 40, // space for admin bar
    }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 24, marginBottom: 32 }}>
          <Link to="/" style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 900, color: accent }}>
            {content.heroArtistName}
          </Link>
          <div style={{ display: 'flex', gap: 20 }}>
            {content.socialInstagram && <a href={content.socialInstagram} target="_blank" rel="noreferrer" style={{ color: 'var(--text2)', transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = accent} onMouseLeave={e => e.currentTarget.style.color = 'var(--text2)'}><Instagram size={18} /></a>}
            {content.socialSpotify && <a href={content.socialSpotify} target="_blank" rel="noreferrer" style={{ color: 'var(--text2)', transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = accent} onMouseLeave={e => e.currentTarget.style.color = 'var(--text2)'}><Music2 size={18} /></a>}
            {content.socialYoutube && <a href={content.socialYoutube} target="_blank" rel="noreferrer" style={{ color: 'var(--text2)', transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = accent} onMouseLeave={e => e.currentTarget.style.color = 'var(--text2)'}><Youtube size={18} /></a>}
            {content.socialTwitter && <a href={content.socialTwitter} target="_blank" rel="noreferrer" style={{ color: 'var(--text2)', transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = accent} onMouseLeave={e => e.currentTarget.style.color = 'var(--text2)'}><Twitter size={18} /></a>}
            {content.socialFacebook && <a href={content.socialFacebook} target="_blank" rel="noreferrer" style={{ color: 'var(--text2)', transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = accent} onMouseLeave={e => e.currentTarget.style.color = 'var(--text2)'}><Facebook size={18} /></a>}
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text2)', letterSpacing: '0.05em' }}>
            © {new Date().getFullYear()} {content.heroArtistName}. All rights reserved.
          </p>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text2)', opacity: 0.5 }}>
            EPK
          </p>
        </div>
      </div>
    </footer>
  )
}
