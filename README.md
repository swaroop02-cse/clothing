# Vaishakhi Boutique — Visakhapatnam

> **"Where Your Style Meets Perfect Craftsmanship."**  
> **"Your Style. Our Creativity. Perfectly Crafted."**

A full-stack, editorial luxury fashion boutique website for **Vaishakhi Boutique**, located in **Akkayyapalem, Visakhapatnam, Andhra Pradesh 530016, India**.

---

## Business Details

- **Business Name:** Vaishakhi Boutique
- **Location:** Akkayyapalem, Visakhapatnam, Andhra Pradesh 530016, India
- **Phone & WhatsApp:** `+91 xxxxxxxxxxxx`
- **Working Hours:** Daily from 10:00 AM onwards

---

## Key Features

- **Editorial Boutique Showcase:**
  - Dedicated pages for **Home** (`/`), **About** (`/about`), **Collections** (`/collections`), **Services** (`/services`), **Gallery** (`/gallery`), **Contact** (`/contact`), and **Book Appointment** (`/book`).
  - Curated fashion collections: Half Sarees, Designer Sarees, Jewellery & Accessories, Designer Dresses, Birthday Frocks, Model Blouses, Exclusive Dress Designs, and Latest Saree Designs.
  - Complete boutique services: Saree Pre-Pleating, All Types & Models of Blouse Stitching, Traditional & Designer Maggam Work, Machine Embroidery, Custom Dress & Bridal Stitching, Dry Cleaning Services.
- **Google Maps & Google Places API (New) Integration:**
  - Server-side integration (`src/lib/google-places.ts`) for verified business details, Google rating, review count, Google reviews (up to 5 as returned by Places API), and Google Maps photos via a secure server-side proxy (`/api/google/photo`).
  - Embedded Akkayyapalem Google Map with **Get Directions** and **Open in Google Maps** links.
- **Appointment Request & Customer Enquiry System:**
  - Validated appointment request and enquiry forms persisted to SQLite (`data/vaishakhi.db`), with prefilled WhatsApp enquiry fallbacks and click-to-call (`tel:+918886078899`).
- **Protected Admin Dashboard (`/admin`):**
  - Routes: `/admin/login`, `/admin/dashboard`, `/admin/upload`, `/admin/gallery`, `/admin/collections`, `/admin/services`, `/admin/enquiries`, `/admin/appointments`, `/admin/settings`.
  - HMAC-SHA256 signed HTTP-only session authentication.
  - **Chunked Resumable Media Uploader:** Supports 4 MB chunked uploads for images (up to 500 MB: `JPG`, `JPEG`, `PNG`, `WEBP`) and videos (up to 1 GB: `MP4`, `MOV`, `WEBM`) with binary magic-byte validation, pause/resume/retry/cancel, and HTTP `206 Partial Content` byte-range video streaming (`/api/media/[filename]`).
  - Dynamic synchronization between Admin Gallery/Collections/Services and the public website.
- **SEO & Responsive Design:**
  - Dynamic `sitemap.xml`, `robots.txt`, Open Graph metadata, Twitter cards, and `ClothingStore` JSON-LD structured data.
  - Mobile-first layout with responsive navigation and a mobile bottom action bar (`CALL | WHATSAPP | BOOK NOW`).

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, TypeScript, Turbopack)
- **Styling:** Tailwind CSS v4
- **Database:** SQLite via Node.js `node:sqlite` (`DatabaseSync`)
- **Icons & Typography:** `lucide-react`, Google Fonts (`Playfair Display`, `Cormorant Garamond`, `Poppins`, `Inter`)

---

## Environment Variables

Copy `.env.example` to `.env.local` and configure:

```env
ADMIN_USERNAME=admin
ADMIN_PASSWORD=your-strong-password
AUTH_SECRET=your-32-plus-char-random-secret
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Google Places API (New) — Server-side only
GOOGLE_MAPS_API_KEY=
GOOGLE_PLACE_ID=
```

---

## Local Development & Production

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Lint and build for production
npm run lint
npm run build

# Start production server
npm run start
```
