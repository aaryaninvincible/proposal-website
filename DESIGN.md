# Design System: Friendship & Proposal Website
**Project ID:** 16410769349489632483

**Design System Name:** Velvet Heirloom

## 1. Visual Theme & Atmosphere

**Mood:** Romantic, intimate, and deeply personal — like a handwritten love letter transformed into a luxury digital scrapbook. The atmosphere evokes warmth, nostalgia, and modern elegance. Think high-end editorial editorial meets personal keepsake journal.

**Density:** Airy and spacious. Large breathing room between sections. Intentional whitespace creates emotional pause and lets each element land with full impact.

**Philosophy:** Every element should feel handcrafted. Avoid cold, geometric rigidity — prefer soft organic shapes, subtle asymmetry, and layered depth.

## 2. Color Palette & Roles

| Name | Hex | Role |
|---|---|---|
| Deep Rose (Primary) | `#9D3D5D` | Main actions, headings, focal points |
| Blush Rose (Primary Container) | `#E8799A` | Buttons, highlights, gradients |
| Lavender Haze (Tertiary) | `#6E528C` | Accents, poetry cards, mood shifts |
| Soft Lavender Container | `#AE8FCE` | Tag backgrounds, subtle accents |
| Fine Paper (Surface / BG) | `#FFF8F8` | Page background |
| Baby Pink Surface | `#FFF0F4` | Card backgrounds |
| Powder Pink Container | `#FFE8F1` | Section highlights, shayari cards |
| Deep Plum Text | `#330D24` | Primary readable text |
| Dusty Rose Soft Text | `#544246` | Secondary text, captions |
| Warm Gray Outline | `#877276` | Meta text, dividers, placeholders |
| Ghost Border | `#DAC0C5` | Subtle structural outlines |

## 3. Typography Rules

- **Headlines & Hero Text:** Dancing Script (cursive) or Noto Serif. Large, expressive, and emotionally charged. Center-aligned. Letter spacing: normal to slightly tight.
- **Body / Readable:** Plus Jakarta Sans. Clean, modern, high x-height. Letter spacing: slightly open (0.01em). Line height: generous (1.6–1.8).
- **Labels / Meta:** Plus Jakarta Sans, all-caps, wide letter spacing (0.1–0.15em), small size (10–12px), soft color (#877276).
- **Script Accents:** Dancing Script used for headings, the footer tagline, and admin panel logo. Never use for body copy.

## 4. Component Stylings

- **Primary Buttons:** Pill-shaped (border-radius: 9999px). Gradient fill from `#9D3D5D` to `#E8799A` at 135°. White text, 600 weight. On hover: translate up 2px, radial glow shadow using `#9D3D5D` at 40% opacity, scale 1.02.
- **Ghost Buttons:** Pill-shaped, transparent fill, 1.5px border using `#DAC0C5` at 60%. Text in primary rose. On hover: border goes rose, faint rose background tint.
- **Shayari Cards:** Corner radius 20px. Gradient background (#FFF0F4 → #FFE8F1). Rose-tinted watercolor glow in top-right corner. Whisper-soft box-shadow. No hard borders.
- **Polaroid Frames:** White background (#FFFCFC), 4px border radius, 12px padding top/sides, 36px padding bottom. Slight rotation (-3° to +2.5°). Drop shadow: 0 8px 32px rgba(51,13,36,0.12).
- **Glassmorphism Panels:** 85% opacity white/dark background, 20px backdrop-blur, 1px border using outline color at 30%.
- **Inputs/Textareas:** Soft filled style with `#FFE8F1` background, no border. On focus: background shifts to `#FFD9E8`, 3px rose halo.

## 5. Layout Principles

- **Mobile-first:** Single-column layouts, max-width 448px centered on mobile. Desktop expands gracefully.
- **Spacing:** Generous vertical rhythm. Sections separated by 64–80px padding. Cards and elements have 24–32px internal padding.
- **Asymmetry:** Stagger element entry animations (left on even, right on odd). Slight polaroid rotations avoid uniform rigidity.
- **Depth:** Layer elements through opacity, blur, and tonal shifts — not hard borders. Background glow blobs create ambient depth.
- **Easing:** All transitions use `cubic-bezier(0.23, 1, 0.32, 1)` (Ease Out Quint). No snappy animations. Everything flows like silk.

## 6. Design System Notes for Stitch Generation

When generating new screens for this project, include this block:

> Background: #FFF8F8 warm fine paper. Primary: #9D3D5D Deep Rose. Primary Container: #E8799A Blush Rose. Tertiary: #6E528C Lavender Haze. Typography: Noto Serif/Dancing Script for headlines, Plus Jakarta Sans for body. Shapes: generously rounded (12–20px), pill buttons. Shadows: rose-tinted whisper-soft. Feel: romantic luxury editorial scrapbook. Animations: silky ease-out-quint. No hard borders. Glassmorphism panels only.
