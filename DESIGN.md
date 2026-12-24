# DESIGN.md — Andhra Mango Farm (Mobile-First 3D E-Commerce)

## 1. Visual Direction & Mood
Inspired by high-craft, tactile editorial restaurant/food experiences (like *The Wok* reference):
- **Tactile & Sun-Ripened:** Deep orchard tones paired with warm parchment surfaces and vibrant Alphonso/Banganapalle gold accents.
- **3D & Kinetic Motion:** Smooth scroll-driven 3D rotations, floating harvest callouts, page-flip variety catalogue, and tilted card carousels—all optimized for 60fps mobile touch.
- **Mobile-First:** Thumb-friendly bottom navigation/sticky cart bar, large touch targets (`>= 44px`), and instant WhatsApp/UPI checkout flow.

## 2. Color Palette
- **Primary Brand (Orchard Crimson / Tamarind):** `#6E1423` (Hero backgrounds, sticky CTAs, marquee banners)
- **Secondary Accent (Ripe Mango Gold):** `#F59E0B` / `#FFB703` (Price tags, "Order Now" pills, active states, Brix sweetness meters)
- **Surface Light (Warm Parchment):** `#FAF6EE` (Cards, custom box builder, harvest guide pages)
- **Surface Dark (Deep Soil):** `#1C0A0E` (Splash loader, dark feature sections)
- **Freshness / GI-Tag Accent (Orchard Leaf):** `#2D6A4F` (Carbide-free, GI-Tagged Andhra origin badges)
- **Text Primary:** `#1C0A0E` (on light) / `#FAF6EE` (on dark)

## 3. Typography
- **Display / Headlines:** `Bebas Neue` or `Syne` (Uppercase, tight tracking `-0.02em`, high-impact editorial headers)
- **Body / UI:** `Plus Jakarta Sans` (Clean, legible at 14px–16px on mobile screens)
- **Monospace / Badges:** `JetBrains Mono` (Weights like `3 KG`, `5 KG`, harvest dates, Brix sweetness scores)

## 4. Core Pages & Sections (E-Commerce Blueprint)
1. **Home & 3D Rotating Orchard Platter (`/`)**:
   - Intro splash ("HARVESTING FRESH FROM ANDHRA ORCHARDS")
   - Interactive rotating radial showcase of flagship varieties (Banganapalle, Ulavapadu Alphonso, Nuzvid Rasalu, Kesar, Totapuri) with floating callout lines (Brix Sweetness, Farm Origin, Ripening Stage)
2. **Build Your Own Mango Box (`/build-box`)**:
   - Interactive crate builder (3 kg / 5 kg / 10 kg) with live total in `₹`, quantity steppers, and sticky bottom checkout bar
3. **Interactive Harvest Book / Variety Guide (`/catalogue`)**:
   - 3D page-flip lookbook covering Varieties, Natural Hay-Ripening Process, Farm Story (Andhra Pradesh), and Mango Recipes
4. **Product Detail & Ripeness Selector (`/mango/[slug]`)**:
   - 3D/360° mango view, weight selector, ripeness preference ("Eat Today" vs "Ripens in 3 Days"), GI-tag certificate, and Add to Crate
5. **Cart, Address & UPI/COD Checkout (`/checkout`)**:
   - Mobile-first slide-up drawer + full checkout with Pincode delivery check, Razorpay/UPI, and WhatsApp order confirmation
6. **Order Tracking & Farm Updates (`/track`)**:
   - Live harvest-to-doorstep timeline (Picked -> Hay-Ripened -> Packed -> Out for Delivery)
