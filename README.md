# SkillBridge Institute — Client Website

A modern, professional website for a training & digital marketing business. Built with **Next.js 15**, **TypeScript**, and **Tailwind CSS**.

Inspired by the structure and conversion flow of ed-tech platforms like IIM Skills, but with **original branding, content, and a cleaner, more professional design**.

## Features

- Responsive single-page marketing site
- Training programs with category filters
- Digital marketing agency services section
- Testimonials, team, alumni, and FAQ
- Lead capture contact form
- WhatsApp floating CTA
- Easy content customization via `src/lib/data.ts`

## Getting Started

```bash
cd website
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customization

Edit **`src/lib/data.ts`** to update:

- Company name, contact details, and tagline
- Course programs and categories
- Digital marketing services
- Team members, testimonials, and alumni
- FAQ content and footer links

Edit **`src/app/globals.css`** for brand colors.

## Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
website/
├── src/
│   ├── app/
│   │   ├── globals.css      # Design system & theme
│   │   ├── layout.tsx       # Root layout & fonts
│   │   └── page.tsx         # Homepage
│   ├── components/          # UI sections
│   └── lib/
│       └── data.ts          # All site content (edit here!)
└── package.json
```

## Improvements Over Reference Site

- Cleaner typography (Inter + Plus Jakarta Sans)
- No broken stat counters or duplicate carousels
- Honest, professional copy without exaggerated claims
- Dedicated digital marketing services section
- Better whitespace and visual hierarchy
- Modular, maintainable component architecture
- All content is original and easily replaceable
