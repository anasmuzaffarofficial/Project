# Aitemad Marketing Website

A world-class premium real estate website for Aitemad Marketing — a Karachi-based real estate marketing, investment advisory, and property consultancy firm.

## Run & Operate

- `pnpm --filter @workspace/aitemad run dev` — run the frontend (served at `/`)
- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite, Tailwind CSS v4, Framer Motion, Wouter
- UI: shadcn/ui components, Radix UI primitives
- Icons: lucide-react, react-icons/si (WhatsApp, LinkedIn, Facebook)
- Fonts: Outfit (headings), Jost (body) via Google Fonts
- API: Express 5 (api-server, currently minimal/health only)

## Where things live

- `artifacts/aitemad/` — main frontend (React + Vite)
- `artifacts/aitemad/public/logo-dark.jpeg` — logo on dark/navy background
- `artifacts/aitemad/public/logo-white.jpeg` — logo on white background
- `artifacts/aitemad/src/components/` — all section components
- `artifacts/aitemad/src/pages/Home.tsx` — main page assembling all sections
- `artifacts/api-server/` — Express API server (health endpoint only for now)

## Architecture decisions

- Single-page React app with scroll-based navigation (no router needed beyond App.tsx)
- All sections rendered as separate component files for maintainability
- Logo swaps based on scroll position (dark bg logo ↔ white bg logo)
- WhatsApp integration uses official SiWhatsapp icon from react-icons/si only
- Google Fonts loaded via @import url() as the absolute first line of index.css

## Product

A full-featured real estate marketing website with:
- Hero section with parallax + animated CTAs
- User segmentation (Buy / Sell / Invest)
- About, features, featured projects, investment calculator
- Property finder, testimonials, blog preview, consultation form
- FAQ, footer with social links
- Floating WhatsApp button + sticky consultation CTA

## User preferences

- WhatsApp icon: use official SiWhatsapp from react-icons/si ONLY — no custom SVGs
- Colors: Primary Blue #1F2558, Deep Navy #212864, White #FFFFFF, Light Gray #F4F6F9, Text Gray #6C6D70, Black #111111
- Fonts: Outfit (headings), Jost (body) — no other font families
- No emojis anywhere in the UI

## Gotchas

- @import url() for Google Fonts MUST be the very first line of index.css before @import "tailwindcss"
- Logo images are in /public — reference as /logo-dark.jpeg, /logo-white.jpeg (not @assets)
- WhatsApp number: 0325 5822254 → international format for wa.me: 923255822254

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
