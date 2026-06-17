import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ContentProvider } from './hooks/useContent'
import { AdminProvider } from './hooks/useAdmin'
import { useAdmin } from './hooks/useAdmin'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import AdminPanel from './admin/AdminPanel'
import Home from './pages/Home'
import About from './pages/About'
import Music from './pages/Music'
import Videos from './pages/Videos'
import Press from './pages/Press'
import Shows from './pages/Shows'
import Photos from './pages/Photos'
import Contact from './pages/Contact'
import { useContent } from './hooks/useContent'
import { useEffect } from 'react'

function ThemeSync() {
  const { content } = useContent()
  useEffect(() => {
    if (content.accentColor) {
      document.documentElement.style.setProperty('--accent', content.accentColor)
    }
  }, [content.accentColor])
  return null
}

function AppShell() {
  const { isAdmin } = useAdmin()
  return (
    <div className={isAdmin ? 'admin-mode' : ''}>
      <ThemeSync />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/music" element={<Music />} />
        <Route path="/videos" element={<Videos />} />
        <Route path="/press" element={<Press />} />
        <Route path="/shows" element={<Shows />} />
        <Route path="/photos" element={<Photos />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
      <AdminPanel />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AdminProvider>
        <ContentProvider>
          <AppShell />
        </ContentProvider>
      </AdminProvider>
    </BrowserRouter>
  )
}
