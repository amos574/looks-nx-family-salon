# Looks Nx Family Salon — Website

Official single-page website for **Looks Nx Family Salon**, located on MG Road, Motilal Nagar No. 2, Goregaon West, Mumbai.

## Business Details
- **Address:** Shop No. 293/237, Motilal Nagar No. 2, M.G. Road, Opp Veena Vadini Society, Goregaon (W), Mumbai – 400090
- **Phone / WhatsApp:** +91 88880 28868
- **Hours:** Open Daily, 9:00 AM – 11:00 PM

## Features
- Mobile-first responsive layout
- Interactive service & pricing menu with category filters (Hair Care, Skin & Facials, Nails & Spa, Makeup, Men's Care)
- Direct WhatsApp booking links with pre-filled service names
- Shop photo gallery and embedded Google Maps location
- SEO metadata and `BeautySalon` JSON-LD structured data

## Tech Stack
- React + Vite
- Tailwind CSS
- Lucide Icons
- Hosted on Cloudflare Pages

## Project Structure
- `public/images/` — Real salon photos (`inside-B.jpg`, `inside.png`, `outside.png`)
- `public/_redirects` — SPA routing rule for Cloudflare Pages (`/* /index.html 200`)

## Local Development
```bash
npm install
npm run dev
