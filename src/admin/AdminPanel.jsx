import { useState } from 'react'
import { useContent } from '../hooks/useContent'
import { useAdmin } from '../hooks/useAdmin'
import { Plus, Trash2, ChevronDown, ChevronUp, Palette, Music, Calendar, Image, Newspaper, Video, Phone, Navigation } from 'lucide-react'

const Section = ({ title, icon: Icon, children }) => {
  const [open, setOpen] = useState(false)
  return (
    <div style={{ borderBottom: '1px solid var(--border)', marginBottom: 0 }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: '100%', padding: '14px 0',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          color: 'var(--text)', fontFamily: 'var(--font-mono)', fontSize: 12,
          letterSpacing: '0.1em', textTransform: 'uppercase',
        }}
      >
        <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {Icon && <Icon size={14} />} {title}
        </span>
        {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </button>
      {open && <div style={{ paddingBottom: 20 }}>{children}</div>}
    </div>
  )
}

const Field = ({ label, field, type = 'text', rows }) => {
  const { content, updateContent } = useContent()
  return (
    <div style={{ marginBottom: 14 }}>
      <label>{label}</label>
      {rows ? (
        <textarea
          rows={rows}
          value={content[field] ?? ''}
          onChange={e => updateContent({ [field]: e.target.value })}
        />
      ) : (
        <input
          type={type}
          value={content[field] ?? ''}
          onChange={e => updateContent({ [field]: e.target.value })}
        />
      )}
    </div>
  )
}

const ArrayEditor = ({ field, schema }) => {
  const { content, updateContent } = useContent()
  const items = content[field] || []

  const update = (index, key, val) => {
    const next = items.map((it, i) => i === index ? { ...it, [key]: val } : it)
    updateContent({ [field]: next })
  }

  const add = () => {
    const newItem = { id: Date.now(), ...Object.fromEntries(schema.map(f => [f.key, ''])) }
    updateContent({ [field]: [...items, newItem] })
  }

  const remove = (index) => {
    updateContent({ [field]: items.filter((_, i) => i !== index) })
  }

  return (
    <div>
      {items.map((item, index) => (
        <div key={item.id || index} style={{
          background: 'var(--bg3)', border: '1px solid var(--border)',
          borderRadius: 6, padding: 14, marginBottom: 10,
        }}>
          {schema.map(f => (
            <div key={f.key} style={{ marginBottom: 8 }}>
              <label style={{ fontSize: 10 }}>{f.label}</label>
              <input
                value={item[f.key] || ''}
                onChange={e => update(index, f.key, e.target.value)}
                placeholder={f.placeholder || ''}
              />
            </div>
          ))}
          <button onClick={() => remove(index)} style={{
            color: '#e55', display: 'flex', alignItems: 'center', gap: 4,
            fontFamily: 'var(--font-mono)', fontSize: 11, marginTop: 4,
          }}>
            <Trash2 size={12} /> Remove
          </button>
        </div>
      ))}
      <button onClick={add} className="btn btn--ghost" style={{ width: '100%', marginTop: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
        <Plus size={14} /> Add Item
      </button>
    </div>
  )
}

export default function AdminPanel() {
  const { isAdmin, logout } = useAdmin()
  const { content, updateContent } = useContent()
  const [open, setOpen] = useState(false)

  if (!isAdmin) return null

  return (
    <>
      {/* Floating admin bar */}
      <div className="admin-bar" style={{ paddingBottom: 'calc(8px + env(safe-area-inset-bottom))' }}>
        <span>⚙ ADMIN MODE — click any text to edit</span>
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={() => setOpen(!open)}>
            {open ? 'CLOSE PANEL' : 'OPEN PANEL'}
          </button>
          <button onClick={logout}>LOGOUT</button>
        </div>
      </div>

      {/* Side panel */}
      {open && (
        <div style={{
          position: 'fixed', top: 0, right: 0, bottom: 40,
          width: 340, background: 'var(--bg2)',
          borderLeft: '1px solid var(--border)',
          zIndex: 9998, overflowY: 'auto',
          padding: '24px 20px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem' }}>Admin Panel</h3>
            <button onClick={() => setOpen(false)} style={{ color: 'var(--text2)' }}>✕</button>
          </div>

          {/* Colors */}
          <Section title="Colors & Theme" icon={Palette}>
            <div style={{ marginBottom: 14 }}>
              <label>Accent Color</label>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <input type="color" value={content.accentColor || '#C9A84C'}
                  onChange={e => {
                    updateContent({ accentColor: e.target.value })
                    document.documentElement.style.setProperty('--accent', e.target.value)
                  }}
                  style={{ width: 48, height: 36, padding: 2 }}
                />
                <input value={content.accentColor || '#C9A84C'}
                  onChange={e => {
                    updateContent({ accentColor: e.target.value })
                    document.documentElement.style.setProperty('--accent', e.target.value)
                  }}
                  style={{ flex: 1 }}
                />
              </div>
            </div>
          </Section>

          {/* Hero */}
          <Section title="Hero / Home" icon={Music}>
            <Field label="Artist Name" field="heroArtistName" />
            <Field label="Tagline" field="heroTagline" />
            <Field label="Subtitle" field="heroSubtitle" rows={2} />
            <Field label="Hero Background Image URL" field="heroBgImage" />
            <Field label="CTA Button Text" field="heroCtaText" />
            <Field label="CTA Button Link" field="heroCtaLink" />
          </Section>

          {/* About */}
          <Section title="About" icon={Newspaper}>
            <Field label="Section Title" field="aboutTitle" />
            <Field label="Genre" field="aboutGenre" />
            <Field label="Hometown" field="aboutHometown" />
            <Field label="Years Active" field="aboutYearsActive" />
            <Field label="About Photo URL" field="aboutImage" />
            <Field label="Short Bio (50–100 words)" field="aboutShortBio" rows={3} />
            <Field label="Medium Bio (200–300 words)" field="aboutMediumBio" rows={5} />
            <Field label="Long Bio (500+ words)" field="aboutLongBio" rows={8} />
          </Section>

          {/* Music */}
          <Section title="Music" icon={Music}>
            <Field label="Section Title" field="musicTitle" />
            <Field label="Spotify/SoundCloud Embed URL" field="musicEmbedUrl" />
            <p style={{ fontSize: 12, color: 'var(--text2)', marginBottom: 12 }}>Tracks</p>
            <ArrayEditor field="tracks" schema={[
              { key: 'title', label: 'Track Title' },
              { key: 'album', label: 'Album / EP' },
              { key: 'year', label: 'Year' },
              { key: 'link', label: 'Stream Link' },
            ]} />
          </Section>

          {/* Videos */}
          <Section title="Videos" icon={Video}>
            <Field label="Section Title" field="videosTitle" />
            <ArrayEditor field="videos" schema={[
              { key: 'title', label: 'Title' },
              { key: 'embedUrl', label: 'YouTube Embed URL' },
              { key: 'description', label: 'Description' },
            ]} />
          </Section>

          {/* Press */}
          <Section title="Press" icon={Newspaper}>
            <Field label="Section Title" field="pressTitle" />
            <p style={{ fontSize: 12, color: 'var(--text2)', marginBottom: 12 }}>Quotes</p>
            <ArrayEditor field="pressQuotes" schema={[
              { key: 'quote', label: 'Quote' },
              { key: 'source', label: 'Publication' },
              { key: 'year', label: 'Year' },
            ]} />
            <p style={{ fontSize: 12, color: 'var(--text2)', marginBottom: 12, marginTop: 16 }}>Press Logos</p>
            <ArrayEditor field="pressLogos" schema={[
              { key: 'name', label: 'Publication Name' },
              { key: 'imageUrl', label: 'Logo Image URL' },
            ]} />
          </Section>

          {/* Shows */}
          <Section title="Tour Dates" icon={Calendar}>
            <Field label="Section Title" field="showsTitle" />
            <ArrayEditor field="shows" schema={[
              { key: 'date', label: 'Date' },
              { key: 'venue', label: 'Venue' },
              { key: 'city', label: 'City' },
              { key: 'ticketLink', label: 'Ticket Link' },
            ]} />
          </Section>

          {/* Photos */}
          <Section title="Photos" icon={Image}>
            <Field label="Section Title" field="photosTitle" />
            <ArrayEditor field="photos" schema={[
              { key: 'url', label: 'Image URL' },
              { key: 'caption', label: 'Caption' },
            ]} />
          </Section>

          {/* Contact */}
          <Section title="Contact" icon={Phone}>
            <Field label="Section Title" field="contactTitle" />
            <Field label="Booking Label" field="contactBookingLabel" />
            <Field label="Booking Name" field="contactBookingName" />
            <Field label="Booking Email" field="contactBookingEmail" />
            <Field label="Press Label" field="contactPressLabel" />
            <Field label="Press Name" field="contactPressName" />
            <Field label="Press Email" field="contactPressEmail" />
            <Field label="Management Label" field="contactMgmtLabel" />
            <Field label="Management Name" field="contactMgmtName" />
            <Field label="Management Email" field="contactMgmtEmail" />
            <hr style={{ borderColor: 'var(--border)', margin: '16px 0' }} />
            <Field label="Instagram URL" field="socialInstagram" />
            <Field label="Spotify URL" field="socialSpotify" />
            <Field label="YouTube URL" field="socialYoutube" />
            <Field label="Twitter / X URL" field="socialTwitter" />
            <Field label="TikTok URL" field="socialTikTok" />
            <Field label="Facebook URL" field="socialFacebook" />
          </Section>

          {/* Nav */}
          <Section title="Navigation" icon={Navigation}>
            <ArrayEditor field="navLinks" schema={[
              { key: 'label', label: 'Label' },
              { key: 'path', label: 'Path (e.g. /about)' },
            ]} />
          </Section>
        </div>
      )}
    </>
  )
}
