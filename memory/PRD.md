# PulseFlow AI — Landing Page

## Problem Statement
Create a high-converting landing page for PulseFlow AI — an AI ops layer for boutique gyms and independent trainers. Key features: Speed-to-Lead agent (SMS/WhatsApp) and Recovery Adjuster (Apple Health/Oura).

## User Choices
- Visual style: Light, clean editorial w/ bold typography
- Sections: Hero, Integrations, How it Works, Features, Testimonials, Pricing, FAQ, Waitlist, Footer
- Imagery: Unsplash stock
- Waitlist storage: MongoDB + Resend email notification

## Implemented (2026-05-17)
- Backend (FastAPI):
  - POST /api/waitlist — stores in MongoDB, fires Resend email (non-blocking)
  - GET /api/waitlist/count
  - Duplicate-email guard (409)
- Frontend (React + Tailwind + Framer Motion + react-fast-marquee):
  - Pages: Landing (/)
  - Sections: Navbar, Hero, IntegrationsMarquee, HowItWorks (2-step editorial), Features (bento), Testimonials, Pricing (3 tiers w/ founding offer), FAQ (shadcn Accordion), Waitlist form, Footer
  - Fonts: Outfit (display) + Plus Jakarta Sans (body) + JetBrains Mono
  - Accent: #0055FF on white/F5F5F7 background
- Integrations:
  - Resend (admin email notification on waitlist signup)

## Backlog
- P1: Verify Resend domain so emails reach addresses other than the account owner
- P2: Admin dashboard to view waitlist entries
- P2: A/B testable hero headline variants
- P2: OG/social meta + sitemap
