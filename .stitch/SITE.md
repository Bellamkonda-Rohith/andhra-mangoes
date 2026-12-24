# .stitch/SITE.md — Suvarna Orchards (Andhra Pradesh Mango E-Commerce)

## 1. Core Identity
- **Project Name:** Suvarna Orchards (Andhra Pradesh Farm-to-Home Mangoes)
- **Stitch Project ID:** `12274785900595593536`
- **Mission:** A production-grade, mobile-first 3D e-commerce platform selling GI-tagged, 100% carbide-free Andhra Pradesh mangoes directly from the orchard to Indian households, with automated Razorpay/UPI payments and bank settlements.
- **Target Audience:** Urban Indian families, mango connoisseurs, and corporate/festival gifters across Andhra Pradesh, Telangana, Bengaluru, Chennai, Mumbai, and Delhi NCR.
- **Voice:** Warm, proud of Andhra heritage, tactile, trustworthy, and bold.

## 2. Visual Language
- **Vibe:** Tactile Editorial Luxury + Sun-Ripened Orchard + Smooth 3D Motion.
- **Palette:** Orchard Crimson (`#6E1423`), Ripe Mango Gold (`#FFB703`), Warm Parchment (`#FAF6EE`), Deep Soil (`#1C0A0E`), Orchard Leaf (`#2D6A4F`).
- **Typography:** `Bebas Neue` (Display), `Plus Jakarta Sans` (Body), `JetBrains Mono` (Weights, Brix, Badges).

## 3. Architecture & File Structure
- **Framework:** Next.js App Router + TypeScript + Tailwind CSS v4
- **Database:** PostgreSQL (Supabase / Neon) with Drizzle ORM
- **Payments:** Razorpay (UPI, GPay, PhonePe, Cards, NetBanking) -> T+2 Bank Settlement
- **Notifications:** WhatsApp Cloud API / MSG91 SMS

## 4. Live Sitemap (9 Production Screens)
- [x] `/` — Home & 3D Rotating Orchard Platter (Prototype built)
- [ ] `/mango/[slug]` — Variety Detail, Brix Meter & Ripeness Selector
- [ ] `/build-box` — Interactive Custom Mango Crate Builder
- [ ] `/catalogue` — 3D Page-Flip Harvest Book & Ripening Guide
- [ ] `/cart` — Slide-up Cart Drawer & Indian Pincode Serviceability Check
- [ ] `/checkout` — Address, UPI/Razorpay Payment & Signature Verification
- [ ] `/order/[id]` — Order Confirmation & WhatsApp Receipt
- [ ] `/track` — Live Harvest-to-Doorstep Order Tracker
- [ ] `/admin` — Farmer Harvest Queue, Inventory & Razorpay Bank Payouts

## 5. Roadmap Backlog
### High Priority (Revenue & Core Flow)
1. Generate & QA all 9 mobile-first (`390px`) + desktop screens in Google Stitch.
2. Wire PostgreSQL schema (`varieties`, `harvest_batches`, `orders`, `pincodes`).
3. Integrate Razorpay Order Creation (`/api/orders/create`) + Webhook/HMAC Verification (`/api/orders/verify`).
4. Build Farmer Admin Dashboard (`/admin`) to manage daily harvest KG and track bank settlements.

### Medium Priority (Conversion & Trust)
1. Pincode delivery ETA engine (24h AP/TS vs 48-72h Metro Air).
2. Automated WhatsApp order confirmation & dispatch tracking links.
3. Gifting note & corporate bulk inquiry flow.

### Low Priority (Polish)
1. Real `.glb` 3D mango model viewer on `/mango/[slug]`.
2. Seasonal pre-booking waitlist for off-season months.
