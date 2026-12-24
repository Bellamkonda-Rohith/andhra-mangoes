"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, ShieldCheck, ShoppingBag, Star } from "lucide-react";
import { MANGO_VARIETIES } from "@/data/mangoes";
import { MangoArtwork } from "@/components/MangoArtwork";

export default function MangoDetailPage() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();
  const mango =
    MANGO_VARIETIES.find((m) => m.slug === params.slug) || MANGO_VARIETIES[0];

  const [weight, setWeight] = useState<"3kg" | "5kg">("3kg");
  const [ripeness, setRipeness] = useState<"Eat Today" | "Ripens in 3 Days">(
    "Eat Today"
  );
  const [added, setAdded] = useState(false);

  const price = weight === "3kg" ? mango.price3kg : mango.price5kg;

  const handleOrderNow = () => {
    const existing = JSON.parse(
      localStorage.getItem("suvarna_cart") || "[]"
    ) as Array<{
      id: string;
      title: string;
      subtitle: string;
      price: number;
      qty: number;
    }>;
    existing.push({
      id: `${mango.id}-${weight}-${Date.now()}`,
      title: `${mango.name} (${weight.toUpperCase()})`,
      subtitle: `${mango.origin} • ${ripeness}`,
      price,
      qty: 1,
    });
    localStorage.setItem("suvarna_cart", JSON.stringify(existing));
    setAdded(true);
    setTimeout(() => router.push("/#open-cart"), 400);
  };

  return (
    <div className="min-h-screen bg-[#FAF6EE] text-[#1C0A0E] pb-24">
      <header className="sticky top-0 z-30 bg-[#6E1423] text-[#FAF6EE] px-4 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-sm font-mono">
          <ArrowLeft className="w-4 h-4" />
          <span>Orchard</span>
        </Link>
        <span className="font-display text-xl tracking-wide truncate max-w-[180px]">
          {mango.name}
        </span>
        <Link
          href="/track"
          className="text-xs font-mono px-3 py-1 rounded-full bg-white/15"
        >
          Track
        </Link>
      </header>

      <main className="max-w-3xl mx-auto px-4 pt-6 space-y-6">
        {/* 360 Showcase Card */}
        <div className="rounded-3xl bg-gradient-to-b from-[#6E1423] to-[#2B070E] text-[#FAF6EE] p-6 text-center relative shadow-xl">
          <div className="flex items-center justify-between text-[10px] font-mono uppercase mb-3">
            <span className="px-2.5 py-1 rounded-full bg-white/10 text-[#FFB703]">
              360° Orchard View
            </span>
            <span className="px-2.5 py-1 rounded-full bg-[#2D6A4F] text-white">
              {mango.badge}
            </span>
          </div>
          <div className="flex justify-center py-2">
            <MangoArtwork
              id={`detail-${mango.id}`}
              colors={mango.colors}
              size={190}
              withPlatter={true}
            />
          </div>
        </div>

        {/* Title & Brix Meter */}
        <div>
          <p className="font-mono text-xs uppercase text-[#6E1423] font-bold">
            {mango.origin} • {mango.district}
          </p>
          <div className="flex items-baseline justify-between gap-2 mt-1">
            <h1 className="font-display text-5xl leading-none">{mango.name}</h1>
            <span className="font-mono text-sm text-[#6E1423]">
              {mango.teluguName}
            </span>
          </div>
          <div className="flex items-center gap-2 mt-2 text-xs font-mono text-[#1C0A0E]/75">
            <Star className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />
            <span className="font-bold text-[#1C0A0E]">4.9</span>
            <span>(240+ Andhra & Metro Families)</span>
          </div>

          <div className="mt-4 p-4 rounded-2xl bg-white border border-[#1C0A0E]/10">
            <div className="flex items-center justify-between text-xs font-mono mb-1.5">
              <span className="font-bold text-[#6E1423]">Brix Sweetness Meter</span>
              <span className="font-bold">{mango.brix}</span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-[#EADBC8] overflow-hidden">
              <div className="h-full bg-gradient-to-r from-[#F59E0B] to-[#6E1423] w-[88%] rounded-full" />
            </div>
          </div>
        </div>

        {/* Weight Selector */}
        <div className="grid grid-cols-2 gap-3">
          {(
            [
              { key: "3kg", label: "3 KG Box", p: mango.price3kg, sub: "6–9 Mangoes" },
              { key: "5kg", label: "5 KG Family Crate", p: mango.price5kg, sub: "12–15 Mangoes" },
            ] as const
          ).map((opt) => (
            <button
              key={opt.key}
              onClick={() => setWeight(opt.key)}
              className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                weight === opt.key
                  ? "bg-[#6E1423] text-[#FAF6EE] border-[#6E1423] shadow-md"
                  : "bg-white border-[#1C0A0E]/15"
              }`}
            >
              <div className="font-mono text-xs uppercase opacity-80">{opt.label}</div>
              <div className="font-display text-3xl text-[#FFB703] mt-0.5">₹{opt.p}</div>
              <div className="text-[11px] opacity-75">{opt.sub}</div>
            </button>
          ))}
        </div>

        {/* Ripeness Preference */}
        <div className="p-4 rounded-2xl bg-white border border-[#1C0A0E]/10">
          <div className="font-mono text-xs uppercase font-bold text-[#6E1423] mb-2.5">
            Ripeness Preference
          </div>
          <div className="grid grid-cols-2 gap-2">
            {(["Eat Today", "Ripens in 3 Days"] as const).map((r) => (
              <button
                key={r}
                onClick={() => setRipeness(r)}
                className={`py-2.5 px-3 rounded-xl font-mono text-xs border cursor-pointer ${
                  ripeness === r
                    ? "bg-[#FFB703] text-[#1C0A0E] border-[#FFB703] font-bold"
                    : "bg-[#FAF6EE] border-[#1C0A0E]/15"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        {/* Provenance Card */}
        <div className="p-4 rounded-2xl bg-[#EADBC8]/50 border border-[#1C0A0E]/10 space-y-2">
          <div className="flex items-center gap-2 font-bold text-sm text-[#2D6A4F]">
            <ShieldCheck className="w-4 h-4" />
            <span>Dawn Harvest Batch • Zero Calcium Carbide</span>
          </div>
          <p className="text-xs text-[#1C0A0E]/75 leading-relaxed">
            {mango.description}
          </p>
        </div>
      </main>

      {/* Sticky Bottom CTA */}
      <div className="fixed bottom-0 inset-x-0 bg-white border-t border-[#1C0A0E]/10 px-4 py-3 flex items-center justify-between gap-3">
        <div>
          <div className="font-mono text-[10px] uppercase text-[#1C0A0E]/60">
            {weight.toUpperCase()} Crate
          </div>
          <div className="font-display text-3xl text-[#6E1423]">₹{price}</div>
        </div>
        <button
          onClick={handleOrderNow}
          className="flex-1 max-w-xs bg-[#FFB703] hover:bg-[#F59E0B] text-[#1C0A0E] font-bold py-3.5 px-6 rounded-full shadow-lg flex items-center justify-center gap-2 cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>{added ? "Added to Crate!" : "Add to Mango Crate"}</span>
        </button>
      </div>
    </div>
  );
}
