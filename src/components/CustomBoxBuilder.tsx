"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Minus, PackageCheck, Sparkles } from "lucide-react";
import { MANGO_VARIETIES } from "@/data/mangoes";
import { MangoArtwork } from "./MangoArtwork";

interface CustomBoxBuilderProps {
  onAddCustomCrate: (
    summary: string,
    totalPrice: number,
    totalKg: number,
    ripeness: "Eat Today" | "Ripens in 3 Days"
  ) => void;
}

export function CustomBoxBuilder({ onAddCustomCrate }: CustomBoxBuilderProps) {
  const [counts, setCounts] = useState<Record<string, number>>({
    banganapalle: 2,
    "ulavapadu-alphonso": 1,
    "chinna-rasalu": 0,
    suvarnarekha: 0,
    "kesar-royal": 0,
  });
  const [ripeness, setRipeness] = useState<"Eat Today" | "Ripens in 3 Days">("Eat Today");

  const updateCount = (id: string, delta: number) => {
    setCounts((prev) => ({
      ...prev,
      [id]: Math.max(0, Math.min(10, (prev[id] || 0) + delta)),
    }));
  };

  // Each unit = 1 KG pack inside the custom crate
  const totalKg = Object.values(counts).reduce((a, b) => a + b, 0);
  const totalPrice = MANGO_VARIETIES.reduce((sum, m) => {
    const qty = counts[m.id] || 0;
    const perKg = Math.round(m.price3kg / 3);
    return sum + qty * perKg;
  }, 0);

  const selectedItems = MANGO_VARIETIES.filter((m) => (counts[m.id] || 0) > 0);
  const summaryText = selectedItems
    .map((m) => `${counts[m.id]}kg ${m.name}`)
    .join(", ");

  return (
    <section id="build-box" className="py-14 px-4 sm:px-6 lg:px-12 bg-[#FAF6EE] text-[#1C0A0E]">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#6E1423] font-bold">
              Custom Orchard Crate
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#1C0A0E] mt-1 leading-none">
              BUILD YOUR OWN MANGO BOX
            </h2>
            <p className="text-sm text-[#1C0A0E]/70 mt-2 max-w-xl">
              Mix & match 1 KG packs of Andhra&apos;s finest varieties. Minimum 3 KG per farm-direct air-cushioned box.
            </p>
          </div>

          {/* Ripeness Preference Toggle */}
          <div className="inline-flex items-center gap-1 bg-[#EADBC8]/60 p-1 rounded-full border border-[#1C0A0E]/10 self-start">
            {(["Eat Today", "Ripens in 3 Days"] as const).map((opt) => (
              <button
                key={opt}
                onClick={() => setRipeness(opt)}
                className={`px-3.5 py-1.5 rounded-full font-mono text-[11px] transition-all cursor-pointer ${
                  ripeness === opt
                    ? "bg-[#6E1423] text-[#FAF6EE] font-semibold shadow-sm"
                    : "text-[#1C0A0E]/70 hover:text-[#1C0A0E]"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Live Crate Visualizer (Inspired by Set Your Own Table platter) */}
          <div className="lg:col-span-5 bg-[#6E1423] text-[#FAF6EE] rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs uppercase tracking-wider text-[#FFB703]">
                Your Live Crate ({totalKg} KG)
              </span>
              <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-[#FAF6EE]/10">
                {ripeness}
              </span>
            </div>

            <div className="relative mx-auto w-56 h-56 sm:w-64 sm:h-64 rounded-full bg-gradient-to-br from-[#F3E5CE] to-[#C8A170] border-4 border-[#8C5A3C]/50 shadow-inner flex flex-wrap items-center justify-center p-5 gap-1">
              {selectedItems.length === 0 ? (
                <div className="text-center text-[#6E1423]/70 font-mono text-xs px-4">
                  Tap + on any variety to fill your crate
                </div>
              ) : (
                selectedItems.map((m) => (
                  <motion.div
                    key={m.id}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="relative"
                  >
                    <MangoArtwork
                      id={`crate-${m.id}`}
                      colors={m.colors}
                      size={68}
                      withPlatter={false}
                    />
                    <span className="absolute -top-1 -right-1 bg-[#1C0A0E] text-[#FFB703] font-mono text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                      {counts[m.id]}kg
                    </span>
                  </motion.div>
                ))
              )}
            </div>

            <div className="mt-6 pt-5 border-t border-[#FAF6EE]/15 flex items-center justify-between">
              <div>
                <div className="font-mono text-[11px] uppercase text-[#FAF6EE]/65">
                  Crate Total
                </div>
                <div className="font-display text-4xl text-[#FFB703]">
                  ₹{totalPrice}
                </div>
              </div>

              <motion.button
                whileTap={{ scale: 0.96 }}
                disabled={totalKg < 3}
                onClick={() => onAddCustomCrate(summaryText, totalPrice, totalKg, ripeness)}
                className={`flex items-center gap-2 px-5 py-3 rounded-full font-bold text-sm transition-all cursor-pointer ${
                  totalKg >= 3
                    ? "bg-[#FFB703] hover:bg-[#F59E0B] text-[#1C0A0E] shadow-lg"
                    : "bg-[#FAF6EE]/20 text-[#FAF6EE]/50 cursor-not-allowed"
                }`}
              >
                <PackageCheck className="w-4 h-4" />
                <span>{totalKg >= 3 ? "Order This Box" : `Add ${3 - totalKg}kg more`}</span>
              </motion.button>
            </div>
          </div>

          {/* Right: Mobile-First Variety Steppers */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {MANGO_VARIETIES.map((mango) => {
              const qty = counts[mango.id] || 0;
              const perKg = Math.round(mango.price3kg / 3);

              return (
                <div
                  key={mango.id}
                  className={`rounded-2xl p-4 border transition-all flex items-center gap-3.5 ${
                    qty > 0
                      ? "bg-white border-[#6E1423] shadow-md"
                      : "bg-white/70 border-[#1C0A0E]/10 hover:border-[#1C0A0E]/25"
                  }`}
                >
                  <MangoArtwork
                    id={`card-${mango.id}`}
                    colors={mango.colors}
                    size={64}
                    withPlatter={true}
                    className="shrink-0"
                  />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-[10px] uppercase text-[#2D6A4F] font-bold">
                        {mango.brix}
                      </span>
                      <Sparkles className="w-3 h-3 text-[#F59E0B]" />
                    </div>
                    <h3 className="font-bold text-base text-[#1C0A0E] truncate">
                      {mango.name}
                    </h3>
                    <p className="text-xs text-[#1C0A0E]/60 truncate">
                      {mango.origin} • <span className="font-semibold text-[#6E1423]">₹{perKg}/kg</span>
                    </p>

                    <div className="mt-2.5 flex items-center gap-2">
                      <button
                        onClick={() => updateCount(mango.id, -1)}
                        className="w-8 h-8 rounded-full border border-[#1C0A0E]/20 flex items-center justify-center hover:bg-[#FAF6EE] cursor-pointer"
                        aria-label={`Remove 1kg of ${mango.name}`}
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="font-mono text-sm font-bold w-10 text-center">
                        {qty} kg
                      </span>
                      <button
                        onClick={() => updateCount(mango.id, 1)}
                        className="w-8 h-8 rounded-full bg-[#6E1423] text-[#FAF6EE] flex items-center justify-center hover:bg-[#530E1A] cursor-pointer"
                        aria-label={`Add 1kg of ${mango.name}`}
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
