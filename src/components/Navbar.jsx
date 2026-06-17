import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Lock, LogOut } from 'lucide-react'
import { useContent } from '../hooks/useContent'
import { useAdmin } from '../hooks/useAdmin'

export default function Navbar() {
  const { content } = useContent()
  const { isAdmin, login, logout } = useAdmin()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [showLogin, setShowLogin] = useState(false)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [location])

  const handleLogin = (e) => {
    e.preventDefault()
    if (login(password)) {
      setShowLogin(false)
      setPassword('')
      setError('')
    } else {
      setError('Incorrect password')
    }
  }

  const accent = content.accentColor || '#C9A84C'

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        height: 'var(--nav-height)',
        background: scrolled ? 'rgba(10,10,10,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border)' : 'none',
        transition: 'all 0.3s ease',
        display: 'flex', alignItems: 'center',
      }}>
        <div style={{
          maxWidth: 1160, margin: '0 auto', padding: '0 24px',
          width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          {/* Logo */}
          <Link to="/" style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.4rem',
            fontWeight: 900,
            color: accent,
            letterSpacing: '0.02em',
          }}>
            {content.heroArtistName}
          </Link>

          {/* Desktop nav */}
          <ul style={{
            display: 'flex', gap: 32, listStyle: 'none',
            alignItems: 'center',
          }} className="desktop-nav">
            {(content.navLinks || []).map(link => (
              <li key={link.id}>
                <Link to={link.path} style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: location.pathname === link.path ? accent : 'var(--text2)',
                  transition: 'color 0.2s',
                  paddingBottom: 2,
                  borderBottom: location.pathname === link.path ? `1px solid ${accent}` : '1px solid transparent',
                }}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right side */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {isAdmin ? (
              <button onClick={logout} title="Exit Admin" style={{
                color: accent, display: 'flex', alignItems: 'center', gap: 4,
                fontFamily: 'var(--font-mono)', fontSize: '11px',
              }}>
                <LogOut size={14} /> EXIT
              </button>
            ) : (
              <button onClick={() => setShowLogin(true)} style={{
                color: 'var(--text2)', display: 'flex', alignItems: 'center',
                opacity: 0.4, transition: 'opacity 0.2s',
              }}
                onMouseEnter={e => e.currentTarget.style.opacity = 1}
                onMouseLeave={e => e.currentTarget.style.opacity = 0.4}
                title="Admin Login"
              >
                <Lock size={14} />
              </button>
            )}

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              style={{ color: 'var(--text)', display: 'none' }}
              className="hamburger"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
        background: 'rgba(10,10,10,0.97)',
        zIndex: 999,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', gap: 32,
        transform: menuOpen ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.35s cubic-bezier(0.4,0,0.2,1)',
      }}>
        {(content.navLinks || []).map(link => (
          <Link key={link.id} to={link.path} style={{
            fontFamily: 'var(--font-display)',
            fontSize: '2rem',
            fontWeight: 700,
            color: location.pathname === link.path ? accent : 'var(--text)',
            letterSpacing: '0.02em',
          }}>
            {link.label}
          </Link>
        ))}
        <div style={{ display: 'flex', gap: 24, marginTop: 16 }}>
          {content.socialInstagram && <a href={content.socialInstagram} style={{ color: 'var(--text2)' }}>IG</a>}
          {content.socialSpotify && <a href={content.socialSpotify} style={{ color: 'var(--text2)' }}>SP</a>}
          {content.socialYoutube && <a href={content.socialYoutube} style={{ color: 'var(--text2)' }}>YT</a>}
        </div>
      </div>

      {/* Admin login modal */}
      {showLogin && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)',
          zIndex: 9998, display: 'flex', alignItems: 'center', justifyContent: 'center',
        }} onClick={() => setShowLogin(false)}>
          <div style={{
            background: 'var(--bg2)', border: '1px solid var(--border)',
            padding: 40, borderRadius: 8, width: 340, maxWidth: '90vw',
          }} onClick={e => e.stopPropagation()}>
            <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: 24 }}>Admin Login</h3>
            <form onSubmit={handleLogin}>
              <label>Password</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                autoFocus
                style={{ marginBottom: 8 }}
              />
              {error && <p style={{ color: '#e55', fontSize: 13, marginBottom: 8 }}>{error}</p>}
              <button type="submit" className="btn btn--primary" style={{ width: '100%', marginTop: 8 }}>
                Login
              </button>
            </form>
            <p style={{ fontSize: 12, color: 'var(--text2)', marginTop: 16, textAlign: 'center' }}>
              Default password: <code style={{ color: accent }}>admin123</code><br />
              Set <code>VITE_ADMIN_PASSWORD</code> env var to change.
            </p>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: flex !important; }
        }
      `}</style>
    </>
  )
}
