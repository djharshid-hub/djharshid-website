import { useContent } from '../hooks/useContent'
import Editable from '../components/Editable'
import { Instagram, Youtube, Music2, Twitter, Facebook } from 'lucide-react'

export default function Contact() {
  const { content } = useContent()
  const accent = content.accentColor || '#C9A84C'

  const contacts = [
    { labelField: 'contactBookingLabel', nameField: 'contactBookingName', emailField: 'contactBookingEmail' },
    { labelField: 'contactPressLabel', nameField: 'contactPressName', emailField: 'contactPressEmail' },
    { labelField: 'contactMgmtLabel', nameField: 'contactMgmtName', emailField: 'contactMgmtEmail' },
  ]

  const socials = [
    { field: 'socialInstagram', icon: Instagram, label: 'Instagram' },
    { field: 'socialSpotify', icon: Music2, label: 'Spotify' },
    { field: 'socialYoutube', icon: Youtube, label: 'YouTube' },
    { field: 'socialTwitter', icon: Twitter, label: 'Twitter / X' },
    { field: 'socialFacebook', icon: Facebook, label: 'Facebook' },
  ]

  return (
    <div className="page">
      <section style={{ padding: '80px 0 60px', background: 'var(--bg2)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <p className="section-eyebrow">Get In Touch</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 6vw, 5rem)', fontWeight: 900, lineHeight: 1 }}>
            <Editable field="contactTitle" tag="span">CONTACT</Editable>
          </h1>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ gap: 80 }}>
            {/* Contact cards */}
            <div>
              <h2 style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.2em', color: accent, textTransform: 'uppercase', marginBottom: 32 }}>
                Industry Inquiries
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
                {contacts.map(({ labelField, nameField, emailField }) => (
                  <div key={labelField} style={{
                    padding: 24, border: '1px solid var(--border)', borderRadius: 2,
                    transition: 'border-color 0.2s',
                  }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = accent}
                    onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
                  >
                    <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.15em', color: accent, textTransform: 'uppercase', marginBottom: 8 }}>
                      <Editable field={labelField} tag="span" />
                    </p>
                    <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700, marginBottom: 4 }}>
                      <Editable field={nameField} tag="span" />
                    </p>
                    <a href={`mailto:${content[emailField]}`} style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text2)', transition: 'color 0.2s' }}
                      onMouseEnter={e => e.currentTarget.style.color = accent}
                      onMouseLeave={e => e.currentTarget.style.color = 'var(--text2)'}
                    >
                      <Editable field={emailField} tag="span" />
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Socials + EPK note */}
            <div>
              <h2 style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.2em', color: accent, textTransform: 'uppercase', marginBottom: 32 }}>
                Follow
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {socials.map(({ field, icon: Icon, label }) => content[field] && (
                  <a key={field} href={content[field]} target="_blank" rel="noreferrer" style={{
                    display: 'flex', alignItems: 'center', gap: 16,
                    padding: '16px 20px', border: '1px solid var(--border)', borderRadius: 2,
                    transition: 'all 0.2s', color: 'var(--text)',
                  }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = accent; e.currentTarget.style.color = accent }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text)' }}
                  >
                    <Icon size={18} />
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, letterSpacing: '0.1em' }}>{label}</span>
                  </a>
                ))}
              </div>

              <div style={{ marginTop: 48, padding: 24, background: 'var(--bg2)', border: `1px solid ${accent}`, borderRadius: 2 }}>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.15em', color: accent, textTransform: 'uppercase', marginBottom: 12 }}>
                  Electronic Press Kit
                </p>
                <p style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.6 }}>
                  All press materials, photos, and bios available on request.
                  Contact the press team for hi-res assets and interview requests.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
