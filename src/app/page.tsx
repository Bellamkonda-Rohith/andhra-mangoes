"use client";

import React, { useState } from "react";
import { ShoppingBag, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { MangoVariety } from "@/data/mangoes";
import { IntroSplash } from "@/components/IntroSplash";
import { RotatingPlatterHero } from "@/components/RotatingPlatterHero";
import { CustomBoxBuilder } from "@/components/CustomBoxBuilder";
import { HarvestBook } from "@/components/HarvestBook";
import { TiltedCardCarousel } from "@/components/TiltedCardCarousel";
import { CartDrawer, CartItem } from "@/components/CartDrawer";

export default function HomePage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const addStandardBox = (mango: MangoVariety, weight: "3kg" | "5kg") => {
    const price = weight === "3kg" ? mango.price3kg : mango.price5kg;
    const itemId = `${mango.id}-${weight}`;
    setCart((prev) => {
      const existing = prev.find((i) => i.id === itemId);
      if (existing) {
        return prev.map((i) => (i.id === itemId ? { ...i, qty: i.qty + 1 } : i));
      }
      return [
        ...prev,
        {
          id: itemId,
          title: `${mango.name} (${weight.toUpperCase()})`,
          subtitle: `${mango.origin} • Paddy-Straw Ripened`,
          price,
          qty: 1,
        },
      ];
    });
    setCartOpen(true);
  };

  const addCustomCrate = (
    summary: string,
    totalPrice: number,
    totalKg: number,
    ripeness: "Eat Today" | "Ripens in 3 Days"
  ) => {
    const itemId = `custom-${Date.now()}`;
    setCart((prev) => [
      ...prev,
      {
        id: itemId,
        title: `Custom ${totalKg}KG Andhra Crate`,
        subtitle: `${summary} (${ripeness})`,
        price: totalPrice,
        qty: 1,
      },
    ]);
    setCartOpen(true);
  };

  const totalItems = cart.reduce((s, i) => s + i.qty, 0);
  const totalAmount = cart.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <div className="min-h-screen flex flex-col pb-20 sm:pb-0">
      <IntroSplash />

      {/* Sticky Glassmorphic Header */}
      <header className="fixed top-0 inset-x-0 z-40 bg-[#6E1423]/85 backdrop-blur-md border-b border-[#FAF6EE]/10 text-[#FAF6EE]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <span className="font-display text-2xl sm:text-3xl tracking-wider text-[#FFB703]">
              SUVARNA
            </span>
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#FAF6EE]/75 hidden sm:inline">
              Andhra Mango Farm
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-6 font-mono text-xs uppercase tracking-wider">
            <a href="#build-box" className="hover:text-[#FFB703] transition-colors">
              Build Box
            </a>
            <a href="#harvest-book" className="hover:text-[#FFB703] transition-colors">
              Harvest Book
            </a>
            <a href="#varieties" className="hover:text-[#FFB703] transition-colors">
              Varieties
            </a>
            <a href="/track" className="hover:text-[#FFB703] transition-colors">
              Track Order
            </a>
            <a href="/admin" className="text-[#FFB703] hover:underline">
              Farmer Admin
            </a>
          </nav>

          <button
            onClick={() => setCartOpen(true)}
            className="flex items-center gap-2 bg-[#FFB703] hover:bg-[#F59E0B] text-[#1C0A0E] font-bold text-xs sm:text-sm px-4 py-2 rounded-full shadow cursor-pointer transition-colors"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Crate ({totalItems})</span>
          </button>
        </div>
      </header>

      <main className="flex-1">
        {/* 1. 3D Rotating Orchard Platter Hero */}
        <RotatingPlatterHero onAddBox={addStandardBox} />

        {/* 2. Kinetic Marquee Strip */}
        <div className="bg-[#FFB703] text-[#1C0A0E] py-3 overflow-hidden border-y-2 border-[#1C0A0E]">
          <div className="animate-marquee font-display text-xl sm:text-2xl tracking-wider uppercase whitespace-nowrap">
            <span className="mx-6">100% CARBIDE-FREE</span> •
            <span className="mx-6">PADDY-STRAW RIPENED</span> •
            <span className="mx-6">NUZVID & ULAVAPADU ORCHARDS</span> •
            <span className="mx-6">GI-TAGGED BANGANAPALLE</span> •
            <span className="mx-6">24-HR EXPRESS DISPATCH</span> •
            <span className="mx-6">100% CARBIDE-FREE</span> •
            <span className="mx-6">PADDY-STRAW RIPENED</span> •
            <span className="mx-6">NUZVID & ULAVAPADU ORCHARDS</span> •
            <span className="mx-6">GI-TAGGED BANGANAPALLE</span> •
            <span className="mx-6">24-HR EXPRESS DISPATCH</span> •
          </div>
        </div>

        {/* 3. Interactive Custom Mango Box Builder */}
        <CustomBoxBuilder onAddCustomCrate={addCustomCrate} />

        {/* 4. 3D Page-Flip Harvest Book */}
        <HarvestBook />

        {/* 5. Tilted Numbered Card Carousel */}
        <TiltedCardCarousel onQuickAdd={addStandardBox} />

        {/* 6. Trust & Farm Guarantee Strip */}
        <section className="py-12 px-4 sm:px-6 lg:px-12 bg-[#EADBC8]/50 border-t border-[#1C0A0E]/10">
          <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 text-center sm:text-left">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3">
              <ShieldCheck className="w-8 h-8 text-[#2D6A4F] shrink-0" />
              <div>
                <h4 className="font-bold text-sm">Lab-Tested Zero Carbide</h4>
                <p className="text-xs text-[#1C0A0E]/70 mt-0.5">
                  Naturally cured in organic paddy straw. Safe for kids & elders.
                </p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3">
              <MapPin className="w-8 h-8 text-[#6E1423] shrink-0" />
              <div>
                <h4 className="font-bold text-sm">Direct From Andhra Pradesh</h4>
                <p className="text-xs text-[#1C0A0E]/70 mt-0.5">
                  Picked at dawn in Nuzvid & Ulavapadu; zero middlemen cold-storage.
                </p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3">
              <Sparkles className="w-8 h-8 text-[#F59E0B] shrink-0" />
              <div>
                <h4 className="font-bold text-sm">Damage-Free Replacement</h4>
                <p className="text-xs text-[#1C0A0E]/70 mt-0.5">
                  Air-cushioned 5-ply ventilated boxes with instant photo-claim support.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Editorial Footer */}
      <footer className="bg-[#6E1423] text-[#FAF6EE] py-14 px-4 sm:px-6 lg:px-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
          <div className="md:col-span-6">
            <p className="font-mono text-xs uppercase tracking-widest text-[#FFB703]">
              Taste Real Summer
            </p>
            <h2 className="font-display text-5xl sm:text-6xl leading-none mt-2">
              TASTE THE SUNSHINE OF ANDHRA.
            </h2>
          </div>

          <div className="md:col-span-6 grid grid-cols-2 gap-6 font-mono text-xs">
            <div>
              <p className="text-[#FFB703] uppercase mb-2 font-bold">Our Orchards</p>
              <p className="text-[#FAF6EE]/80 leading-relaxed">
                Survey 42, Mango Belt Road
                <br />
                Nuzvid, Eluru District
                <br />
                Andhra Pradesh — 521201
              </p>
            </div>
            <div>
              <p className="text-[#FFB703] uppercase mb-2 font-bold">Dispatch Hours</p>
              <p className="text-[#FAF6EE]/80 leading-relaxed">
                Mon – Sun: 6:00 AM Harvest
                <br />
                Express AP/TS: 24 Hrs
                <br />
                Metro Air: 48–72 Hrs
              </p>
            </div>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-[#FAF6EE]/15 flex flex-col sm:flex-row justify-between items-center gap-2 font-mono text-[11px] text-[#FAF6EE]/55">
          <span>© 2026 Suvarna Orchards • Andhra Pradesh</span>
          <span>100% Natural • GI-Tagged Heritage Mangoes</span>
        </div>
      </footer>

      {/* Mobile-First Sticky Bottom Cart Bar */}
      {totalItems > 0 && (
        <div className="fixed bottom-3 inset-x-3 z-40 sm:hidden">
          <button
            onClick={() => setCartOpen(true)}
            className="w-full bg-[#1C0A0E] text-[#FAF6EE] px-5 py-3.5 rounded-2xl shadow-2xl border border-[#FFB703]/40 flex items-center justify-between cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <span className="bg-[#FFB703] text-[#1C0A0E] font-mono text-xs font-bold px-2 py-0.5 rounded-full">
                {totalItems}
              </span>
              <span className="font-bold text-sm">View Mango Crate</span>
            </div>
            <span className="font-display text-2xl text-[#FFB703]">₹{totalAmount}</span>
          </button>
        </div>
      )}

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onRemove={(id) => setCart((prev) => prev.filter((i) => i.id !== id))}
        onClear={() => setCart([])}
      />
    </div>
  );
}
