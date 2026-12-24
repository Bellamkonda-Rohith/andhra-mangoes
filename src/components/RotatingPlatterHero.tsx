"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ShoppingBag, Sparkles, MapPin } from "lucide-react";
import { MANGO_VARIETIES, MangoVariety } from "@/data/mangoes";
import { MangoArtwork } from "./MangoArtwork";

interface RotatingPlatterHeroProps {
  onAddBox: (mango: MangoVariety, weight: "3kg" | "5kg") => void;
}

export function RotatingPlatterHero({ onAddBox }: RotatingPlatterHeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [weight, setWeight] = useState<"3kg" | "5kg">("3kg");
  const activeMango = MANGO_VARIETIES[activeIndex];
  const total = MANGO_VARIETIES.length;
  const angleStep = 360 / total;

  const handleNext = () => setActiveIndex((prev) => (prev + 1) % total);
  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);

  const price = weight === "3kg" ? activeMango.price3kg : activeMango.price5kg;

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#6E1423] via-[#530E1A] to-[#2B070E] text-[#FAF6EE] pt-20 pb-12 px-4 sm:px-6 lg:px-12">
      {/* Subtle radial glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[520px] rounded-full bg-[#F59E0B]/15 blur-3xl" />

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: Editorial Mango Details */}
        <div className="lg:col-span-5 z-10 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF6EE]/10 border border-[#FAF6EE]/15 text-[#FFB703] font-mono text-[11px] uppercase tracking-widest mb-4">
            <MapPin className="w-3.5 h-3.5" />
            <span>{activeMango.origin} • {activeMango.district}</span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeMango.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
            >
              <p className="font-mono text-xs text-[#FFB703]/90 uppercase tracking-widest mb-1">
                {activeMango.badge} • {activeMango.teluguName}
              </p>
              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[0.95] text-[#FAF6EE]">
                {activeMango.name}
              </h1>
              <p className="mt-3 text-sm sm:text-base text-[#FAF6EE]/85 max-w-md mx-auto lg:mx-0">
                {activeMango.tagline}
              </p>

              {/* Floating Callout Chips (Inspired by The Wok video callouts) */}
              <div className="mt-5 flex flex-wrap justify-center lg:justify-start gap-2">
                {activeMango.tastingNotes.map((note) => (
                  <div
                    key={note.label}
                    className="px-3 py-2 rounded-xl bg-[#1C0A0E]/60 border border-[#FAF6EE]/15 backdrop-blur-sm text-left"
                  >
                    <div className="text-[10px] font-mono uppercase tracking-wider text-[#FFB703]">
                      {note.label}
                    </div>
                    <div className="text-xs font-semibold text-[#FAF6EE]">
                      {note.value}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Weight & Price Selector */}
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
            <div className="inline-flex rounded-full bg-[#1C0A0E]/70 p-1 border border-[#FAF6EE]/15">
              {(["3kg", "5kg"] as const).map((w) => (
                <button
                  key={w}
                  onClick={() => setWeight(w)}
                  className={`px-4 py-1.5 rounded-full font-mono text-xs uppercase transition-all cursor-pointer ${
                    weight === w
                      ? "bg-[#FFB703] text-[#1C0A0E] font-bold shadow"
                      : "text-[#FAF6EE]/75 hover:text-white"
                  }`}
                >
                  {w.toUpperCase()} Box
                </button>
              ))}
            </div>

            <div className="flex items-baseline gap-1.5">
              <span className="font-display text-4xl text-[#FFB703]">₹{price}</span>
              <span className="text-xs font-mono text-[#FAF6EE]/60">Free AP/South Express</span>
            </div>
          </div>

          {/* Primary CTA + Carousel Controls */}
          <div className="mt-6 flex items-center justify-center lg:justify-start gap-3">
            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={() => onAddBox(activeMango, weight)}
              className="flex items-center gap-2.5 bg-[#FFB703] hover:bg-[#F59E0B] text-[#1C0A0E] font-bold px-6 py-3.5 rounded-full shadow-lg shadow-black/30 transition-colors cursor-pointer text-sm sm:text-base"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Add {weight.toUpperCase()} Crate — ₹{price}</span>
            </motion.button>

            <button
              onClick={handlePrev}
              aria-label="Previous mango variety"
              className="w-11 h-11 rounded-full border border-[#FAF6EE]/25 bg-[#1C0A0E]/40 hover:bg-[#FAF6EE]/15 flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              aria-label="Next mango variety"
              className="w-11 h-11 rounded-full border border-[#FAF6EE]/25 bg-[#1C0A0E]/40 hover:bg-[#FAF6EE]/15 flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Right: 3D Rotating Circular Orchard Platter */}
        <div className="lg:col-span-7 relative flex items-center justify-center py-6">
          <div className="relative w-[320px] h-[320px] sm:w-[440px] sm:h-[440px] flex items-center justify-center">
            {/* Outer Wooden/Parchment Turntable Ring */}
            <motion.div
              animate={{ rotate: -activeIndex * angleStep }}
              transition={{ type: "spring", stiffness: 75, damping: 16 }}
              className="relative w-full h-full rounded-full bg-gradient-to-br from-[#F3E5CE] via-[#E5C9A3] to-[#C29B6C] shadow-[0_25px_70px_rgba(0,0,0,0.6)] border-8 border-[#8C5A3C]/40 flex items-center justify-center"
            >
              {/* Decorative Curved Ring Text */}
              <div className="absolute inset-4 rounded-full border border-dashed border-[#6E1423]/25 pointer-events-none" />
              <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-[#6E1423]/10 border border-[#6E1423]/20 flex flex-col items-center justify-center text-center p-2">
                <Sparkles className="w-4 h-4 text-[#6E1423] mb-0.5" />
                <span className="font-display text-sm sm:text-base text-[#6E1423] leading-none">
                  ANDHRA
                </span>
                <span className="font-mono text-[8px] sm:text-[9px] text-[#6E1423]/75 uppercase">
                  100% Natural
                </span>
              </div>

              {/* Orbiting Mango Platters */}
              {MANGO_VARIETIES.map((mango, idx) => {
                const angleDeg = idx * angleStep - 90;
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={mango.id}
                    onClick={() => setActiveIndex(idx)}
                    style={{
                      transform: `rotate(${angleDeg}deg) translate(var(--orbit-radius, 118px)) rotate(${-angleDeg + activeIndex * angleStep}deg)`,
                    }}
                    className={`absolute transition-all duration-300 cursor-pointer [--orbit-radius:108px] sm:[--orbit-radius:150px] ${
                      isSelected ? "scale-125 z-20" : "scale-90 opacity-85 hover:opacity-100"
                    }`}
                    aria-label={`Select ${mango.name}`}
                  >
                    <MangoArtwork
                      id={`platter-${mango.id}`}
                      colors={mango.colors}
                      size={88}
                      className="sm:w-[116px] sm:h-[116px] drop-shadow-xl"
                    />
                  </button>
                );
              })}
            </motion.div>

            {/* Spotlight Ring Indicator at Top */}
            <div className="pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#FFB703] text-[#1C0A0E] font-mono text-[10px] font-bold uppercase tracking-wider shadow-md">
              In Spotlight • {activeMango.brix}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Variety Quick-Pills for effortless thumb tapping on mobile */}
      <div className="max-w-6xl mx-auto mt-6 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {MANGO_VARIETIES.map((m, idx) => (
          <button
            key={m.id}
            onClick={() => setActiveIndex(idx)}
            className={`shrink-0 px-4 py-2 rounded-full font-mono text-xs transition-all cursor-pointer border ${
              idx === activeIndex
                ? "bg-[#FAF6EE] text-[#1C0A0E] border-[#FAF6EE] font-bold"
                : "bg-[#1C0A0E]/40 text-[#FAF6EE]/80 border-[#FAF6EE]/15 hover:border-[#FAF6EE]/40"
            }`}
          >
            0{idx + 1}. {m.name}
          </button>
        ))}
      </div>
    </section>
  );
}
