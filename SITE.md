# Friendship & Proposal Website — Site Map
**Stitch Project ID:** 16410769349489632483

## 1. Vision

A beautiful, emotionally engaging personal website built for a college best friend. It functions as a digital scrapbook showing shared memories, heartfelt shayaris, and culminates in a romantic date proposal with a multi-step interactive flow.

## 2. Tech Stack

- **Framework:** Next.js 16 (App Router, TypeScript)
- **Styling:** Tailwind CSS v4 + custom CSS design tokens (Velvet Heirloom system)
- **Animations:** Framer Motion, canvas-confetti, custom canvas heart rain
- **Backend:** Firebase Firestore (responses + settings CMS)
- **Storage:** Firebase Storage (photos + audio)
- **Auth:** Firebase Auth (Email/Password for admin)
- **Design:** Google Stitch (Velvet Heirloom design system)
- **Hosting:** Vercel

## 3. Project Structure

```
proposal-site/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout + metadata
│   │   ├── page.tsx            # Main public page
│   │   ├── globals.css         # Design tokens + animations
│   │   └── admin/
│   │       ├── page.tsx        # Auth-guarded admin route
│   │       ├── AdminLogin.tsx  # Firebase Auth login UI
│   │       └── AdminDashboard.tsx  # Full CMS dashboard
│   ├── components/
│   │   ├── HeartCanvas.tsx     # Background heart rain (canvas)
│   │   ├── ClickEffect.tsx     # Touch/click sparkle effects
│   │   ├── EntryScreen.tsx     # Splash/entry screen
│   │   ├── MusicPlayer.tsx     # YouTube/audio background music
│   │   ├── HeroSection.tsx     # Welcome hero banner
│   │   ├── ShayariSection.tsx  # Poetry/shayari cards
│   │   ├── PolaroidGallery.tsx # Tilted polaroid photos
│   │   └── ProposalSection.tsx # Interactive Yes/No proposal
│   └── lib/
│       ├── firebase.ts         # Firebase initialization
│       └── firestore.ts        # DB helpers, types, defaults
├── .env.local                  # Firebase credentials (add yours)
├── next.config.ts
└── package.json
```

## 4. Sitemap

| Page | Status | Screen ID |
|------|--------|-----------|
| `/` — Main (Entry + Journey + Proposal) | [x] Built | — |
| `/admin` — Admin Dashboard | [x] Built | — |
| Entry Screen (Stitch design) | [x] Generated | `444e0745ea3e4c9a9de867faee56d938` |
| Proposal Page (Stitch design) | [x] Generated | `ee71a5f6562f476688fb7243fab8e3ce` |

## 5. Roadmap (Completed)

- [x] Entry splash screen with "Tap to Begin" 
- [x] Background heart rain animation
- [x] Click/touch sparkle effects
- [x] Background music (YouTube + direct audio)
- [x] Hero section with script font and floating hearts
- [x] Shayari/quote cards with scroll-reveal
- [x] Polaroid photo gallery
- [x] Proposal Yes/No interactive flow (3 paths)
- [x] Canvas-confetti on Yes
- [x] Answer text box + Firebase submission
- [x] Admin login (Firebase Auth)
- [x] Admin response tracker dashboard
- [x] Admin content editor (all text, shayaris)
- [x] Admin photo uploader (Firebase Storage)
- [x] Admin music manager (YouTube URL change)
- [x] Admin feature toggles (animations on/off)

## 6. Creative Freedom (Future Ideas)

- Animated timeline of your friendship story
- Countdown timer to the date
- Virtual flower/gift from him
- Share button to send the link via WhatsApp
- Animated starfall on scroll
