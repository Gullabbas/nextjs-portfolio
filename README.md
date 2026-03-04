# Muhammad Raza — Portfolio (Next.js)

Professional portfolio website built with **Next.js 14**, **TypeScript**, and **CSS Modules**.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📦 Build for Production

```bash
npm run build
npm run start
```

## 🌐 Deploy to Vercel (Recommended)

1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → "New Project"
3. Import your repo — Vercel auto-detects Next.js
4. Click **Deploy** — done! ✅

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx        # Root layout + metadata
│   ├── page.tsx          # Home page
│   ├── globals.css       # Global styles + animations
│   └── page.module.css
├── components/
│   ├── Navbar.tsx        # Fixed top navigation
│   ├── Hero.tsx          # Title + badge section
│   ├── ServicesZone.tsx  # Interactive zone (client)
│   ├── Character.tsx     # Animated 3D character
│   ├── ServiceCard.tsx   # Individual service cards
│   ├── ContactSection.tsx # Contact details panel
│   ├── MouseSparkle.tsx  # Particle effects
│   └── Footer.tsx
└── data/
    └── index.ts          # All content, colors, SVG drawings
public/
└── character.png         # 3D character image
```

## ✏️ Customization

All content is centralized in `src/data/index.ts`:
- **PROFILE** — name, phone, social links
- **SERVICES** — cards, icons, colors, hover text
- **TOOL_DRAWINGS** — SVG animations per service
- **GLOW_COLORS / CHAR_FILTERS** — character glow effects

## 🛠 Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **CSS Modules** (zero external CSS libs)
- **Google Fonts** — Syne + Space Mono
