# EPK Website — Full Stack with Admin Controls

A complete multi-page Electronic Press Kit (EPK) website built with React + Vite, deployable to Cloudflare Pages with Supabase for persistent content storage.

## Features

- **8 pages**: Home, About, Music, Videos, Press, Shows, Photos, Contact
- **Full admin controls**: Click any text to edit inline; panel for images, arrays (tracks, shows, press quotes, photos, videos, nav links)
- **Supabase backend**: Content saved to DB; falls back to localStorage if Supabase not configured
- **Mobile-responsive navbar**: Hamburger menu with full-screen overlay
- **Photo lightbox**: Click any photo for full-size view with prev/next navigation
- **Theme color**: Change accent color live from the admin panel
- **Cloudflare Pages ready**: Includes `_redirects` for SPA routing

---

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:5173

**Admin login**: click the 🔒 lock icon in the navbar → password is `admin123`

---

## Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Fill in:

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_ADMIN_PASSWORD=your-secure-password
```

Without Supabase vars, content saves to **localStorage** only (resets per browser).

---

## Supabase Setup

1. Create a project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run the contents of `supabase-setup.sql`
3. Copy your **Project URL** and **anon key** from Settings → API
4. Add them to `.env.local`

---

## Deploy to Cloudflare Pages

1. Push this repo to GitHub
2. Go to [Cloudflare Pages](https://pages.cloudflare.com) → Create project → Connect GitHub repo
3. Build settings:
   - **Framework preset**: Vite
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. Add your environment variables under Settings → Environment Variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_ADMIN_PASSWORD`
5. Deploy!

The `public/_redirects` file handles SPA routing automatically on Cloudflare Pages.

---

## Admin Guide

### Logging In
- Click the 🔒 lock icon (top-right of navbar)
- Enter your admin password (default: `admin123`)
- A gold **ADMIN MODE** bar appears at the bottom

### Inline Editing
- In admin mode, **hover any text** to see a dashed gold outline
- **Click the text** to edit it directly on the page
- Press **Enter** to save, **Escape** to cancel

### Admin Panel (right slide-in)
Click **OPEN PANEL** in the admin bar to access:
- **Colors & Theme** — change accent color
- **Hero** — artist name, tagline, background image, CTA button
- **About** — photo, genre, hometown, short/medium/long bios
- **Music** — Spotify embed URL, track list
- **Videos** — YouTube embed URLs
- **Press** — quotes and press logo images
- **Tour Dates** — dates, venues, ticket links
- **Photos** — gallery images and captions
- **Contact** — booking/press/management contacts, social links
- **Navigation** — add/remove/reorder nav links

### Changing Images
- Hero background: click **✏ Change BG Image** button (visible in admin mode)
- About photo: click **✏ Change Photo** button below the image
- Gallery photos: use the Admin Panel → Photos section

---

## Project Structure

```
src/
├── admin/
│   └── AdminPanel.jsx     # Slide-in panel for complex edits
├── components/
│   ├── Editable.jsx       # Inline content-editable wrapper
│   ├── Navbar.jsx         # Responsive nav + mobile drawer
│   └── Footer.jsx
├── hooks/
│   ├── useContent.jsx     # Content store (Supabase + localStorage)
│   └── useAdmin.jsx       # Admin auth state
├── lib/
│   └── supabase.js        # Supabase client + default content
├── pages/
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Music.jsx
│   ├── Videos.jsx
│   ├── Press.jsx
│   ├── Shows.jsx
│   ├── Photos.jsx
│   └── Contact.jsx
├── App.jsx
├── main.jsx
└── index.css
```

---

## Customising Fonts & Colors

Edit `index.css` `:root` variables:
```css
:root {
  --accent: #C9A84C;      /* gold — overridden by admin panel */
  --bg: #0A0A0A;          /* near-black background */
  --font-display: 'Playfair Display', serif;
  --font-body: 'Inter', sans-serif;
  --font-mono: 'Space Mono', monospace;
}
```

---

## Security Note

The default Supabase policy in `supabase-setup.sql` allows anonymous writes (anyone with your anon key can update content). For a personal EPK this is fine, but for a production site consider:
- Using Supabase Auth and restricting the UPDATE policy to authenticated users
- Or handling saves through a Cloudflare Worker/Edge Function that uses the service role key

The `VITE_ADMIN_PASSWORD` protects the **UI** but not the API directly.
