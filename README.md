# Fitness First Gym · Sheikhpura First Unisex Gym

Sheikhpura's most premium unisex fitness destination. A next-generation, ultra-luxury fitness website built with Next.js 15, designed to convert visitors into members within seconds.

![Fitness First Gym](public/og-image.svg)

## Highlights

- **Cinematic hero** with floating glass cards, animated counters, scroll indicator
- **Premium dark + blood red + neon glow** theme with glassmorphism
- **Animated transitions** with Framer Motion across every section
- **Interactive before/after** transformation sliders
- **Filterable gallery** with full-screen lightbox
- **Six fitness tools**: BMI, Body Fat (US Navy), Calorie + Macros, Water Intake, Goal Selector, 7-day Workout Planner
- **Sticky transparent navbar** with animated mobile menu
- **Floating WhatsApp + click-to-call** buttons
- **Premium loading screen**
- **Schema.org structured data** for local SEO (HealthClub)
- **Sitemap, robots, OpenGraph** - production-ready

## Tech Stack

- Next.js 15 (App Router) + React 19 RC
- TypeScript
- Tailwind CSS 3 + custom design tokens
- Framer Motion 11
- Radix UI primitives (accordion, dialog, tabs)
- Lucide React icons
- GSAP (ready)
- Vercel deployment ready

## Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout with metadata, JSON-LD, fonts
│   ├── page.tsx                # Home page
│   ├── globals.css             # Theme tokens, glass cards, gradients
│   ├── sitemap.ts              # Auto-generated sitemap
│   ├── robots.ts               # Robots configuration
│   ├── about/page.tsx
│   ├── membership/page.tsx
│   ├── trainers/page.tsx
│   ├── transformations/page.tsx
│   ├── gallery/page.tsx
│   ├── tools/page.tsx
│   └── contact/page.tsx
├── components/
│   ├── layout/                 # Navbar, footer, loader, floating CTAs
│   ├── home/                   # Hero, features, plans, testimonials, etc.
│   ├── transformations/        # Interactive before/after slider
│   ├── tools/                  # BMI, calorie, water, body fat, etc.
│   ├── contact/                # WhatsApp-integrated contact form
│   ├── ui/                     # Reusable: counter, marquee, reveal, section
│   └── page-hero.tsx
└── lib/
    ├── data.ts                 # All content data (plans, trainers, etc.)
    ├── site.ts                 # Brand info, navigation, contact
    └── utils.ts                # cn(), formatINR()
```

## Local Development

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## Deployment

Optimized for one-click Vercel deployment:

```bash
npm run build
```

Set `NEXT_PUBLIC_SITE_URL` in your environment to your production domain.

## Brand Configuration

All gym info, contact details, hours, social links and navigation are centralized in `src/lib/site.ts`. All content (plans, trainers, testimonials, transformations, gallery, FAQs) lives in `src/lib/data.ts` for one-place edits.

## Contact

- **Phone**: +91 97096 27701
- **Address**: Near Shyama Sarobar Park, Behind Park, Sheikhpura, Bihar 811105
- **Hours**: Mon–Sat 5 AM – 10:30 PM · Sun 6 AM – 9 PM

---

Crafted with discipline. Forging champions in Sheikhpura since day one.
