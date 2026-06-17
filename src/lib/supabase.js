import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || ''
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Default EPK content (fallback when Supabase not configured)
export const DEFAULT_CONTENT = {
  // Global
  accentColor: '#C9A84C',
  bgColor: '#0A0A0A',
  textColor: '#F0EDE8',

  // Hero / Home
  heroArtistName: 'ARTIST NAME',
  heroTagline: 'Genre · Location · Year',
  heroSubtitle: 'A visionary sound rooted in authentic storytelling.',
  heroBgImage: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1600&q=80',
  heroCtaText: 'Listen Now',
  heroCtaLink: '#music',

  // About
  aboutTitle: 'THE STORY',
  aboutShortBio: 'A 50–100 word elevator pitch goes here. Concise, punchy, and memorable — the version used for festival programs and quick introductions.',
  aboutMediumBio: 'The 200–300 word medium bio fills this section. It covers origin, sound, notable achievements, and current projects. Written in third person so journalists and promoters can copy-paste it directly. This is what most press outlets will use when covering the artist.',
  aboutLongBio: 'The full long-form biography (500+ words) lives here. It tells the complete journey — influences, milestones, artistic vision, and the narrative arc that makes this artist unique. It gives feature writers and in-depth profiles everything they need to tell the full story without a follow-up interview.',
  aboutImage: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80',
  aboutGenre: 'Alternative / R&B',
  aboutHometown: 'Los Angeles, CA',
  aboutYearsActive: '2018 – Present',

  // Music
  musicTitle: 'MUSIC',
  musicEmbedUrl: 'https://open.spotify.com/embed/artist/4Z8W4fKeB5YxbusRsdQVPb',
  tracks: [
    { id: 1, title: 'Track One', album: 'Album Title', year: '2024', link: '#' },
    { id: 2, title: 'Track Two', album: 'Album Title', year: '2024', link: '#' },
    { id: 3, title: 'Track Three', album: 'EP Title', year: '2023', link: '#' },
  ],

  // Videos
  videosTitle: 'VIDEOS',
  videos: [
    { id: 1, title: 'Official Music Video', embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', description: 'Official music video for the lead single.' },
    { id: 2, title: 'Live at the Venue', embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', description: 'Full live set captured at a sold-out show.' },
  ],

  // Press
  pressTitle: 'PRESS',
  pressQuotes: [
    { id: 1, quote: 'A voice that commands attention from the first note.', source: 'Rolling Stone', year: '2024' },
    { id: 2, quote: 'Genre-defying and utterly captivating.', source: 'Pitchfork', year: '2024' },
    { id: 3, quote: 'One of the most compelling new artists of the decade.', source: 'NME', year: '2023' },
  ],
  pressLogos: [
    { id: 1, name: 'Rolling Stone', imageUrl: '' },
    { id: 2, name: 'Pitchfork', imageUrl: '' },
    { id: 3, name: 'NME', imageUrl: '' },
    { id: 4, name: 'Billboard', imageUrl: '' },
  ],

  // Shows / Tour
  showsTitle: 'TOUR DATES',
  shows: [
    { id: 1, date: 'Jul 15, 2025', venue: 'The Roxy', city: 'Los Angeles, CA', ticketLink: '#' },
    { id: 2, date: 'Jul 22, 2025', venue: 'Bottom of the Hill', city: 'San Francisco, CA', ticketLink: '#' },
    { id: 3, date: 'Aug 3, 2025', venue: 'Bowery Ballroom', city: 'New York, NY', ticketLink: '#' },
  ],

  // Photos
  photosTitle: 'PHOTOS',
  photos: [
    { id: 1, url: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&q=80', caption: 'Press Photo 1' },
    { id: 2, url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80', caption: 'Press Photo 2' },
    { id: 3, url: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=800&q=80', caption: 'Live Performance' },
    { id: 4, url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80', caption: 'Studio Session' },
    { id: 5, url: 'https://images.unsplash.com/photo-1468164016595-6108e4c60e68?w=800&q=80', caption: 'Behind the Scenes' },
    { id: 6, url: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&q=80', caption: 'Festival Set' },
  ],

  // Contact
  contactTitle: 'CONTACT',
  contactBookingLabel: 'Booking',
  contactBookingEmail: 'booking@artistname.com',
  contactBookingName: 'Booking Agent Name',
  contactPressLabel: 'Press & Media',
  contactPressEmail: 'press@artistname.com',
  contactPressName: 'Publicist Name',
  contactMgmtLabel: 'Management',
  contactMgmtEmail: 'management@artistname.com',
  contactMgmtName: 'Manager Name',
  socialInstagram: 'https://instagram.com',
  socialSpotify: 'https://spotify.com',
  socialYoutube: 'https://youtube.com',
  socialTwitter: 'https://twitter.com',
  socialTikTok: 'https://tiktok.com',
  socialFacebook: 'https://facebook.com',

  // Nav
  navLinks: [
    { id: 1, label: 'Home', path: '/' },
    { id: 2, label: 'About', path: '/about' },
    { id: 3, label: 'Music', path: '/music' },
    { id: 4, label: 'Videos', path: '/videos' },
    { id: 5, label: 'Press', path: '/press' },
    { id: 6, label: 'Shows', path: '/shows' },
    { id: 7, label: 'Photos', path: '/photos' },
    { id: 8, label: 'Contact', path: '/contact' },
  ],
}
