"use client";

import React from "react";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { MANGO_VARIETIES, MangoVariety } from "@/data/mangoes";
import { MangoArtwork } from "./MangoArtwork";

interface TiltedCardCarouselProps {
  onQuickAdd: (mango: MangoVariety, weight: "3kg" | "5kg") => void;
}

export function TiltedCardCarousel({ onQuickAdd }: TiltedCardCarouselProps) {
  return (
    <section id="varieties" className="py-16 bg-[#FAF6EE] text-[#1C0A0E] overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12 mb-8">
        <span className="font-mono text-xs uppercase tracking-widest text-[#6E1423] font-bold">
          Fresh Harvest Drop
        </span>
        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-none mt-1">
          SUN-RIPENED. <span className="text-[#6E1423]">DANGEROUSLY SWEET.</span>
        </h2>
      </div>

      {/* Horizontal Touch Carousel with Tilted 3D Cards */}
      <div className="flex gap-5 overflow-x-auto no-scrollbar px-4 sm:px-6 lg:px-12 py-6 snap-x snap-mandatory">
        {MANGO_VARIETIES.map((mango, idx) => {
          const tilt = idx % 2 === 0 ? -2.5 : 2.5;
          return (
            <motion.div
              key={mango.id}
              initial={{ rotate: tilt }}
              whileHover={{ rotate: 0, y: -10, scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="snap-center shrink-0 w-[265px] sm:w-[290px] rounded-3xl bg-[#6E1423] text-[#FAF6EE] p-5 shadow-xl relative flex flex-col justify-between border border-[#1C0A0E]/10"
            >
              {/* Numbered Badge (01, 02...) */}
              <div className="flex items-center justify-between">
                <span className="font-display text-4xl text-[#FFB703]/45 leading-none">
                  0{idx + 1}
                </span>
                <span className="font-mono text-[10px] uppercase px-2.5 py-1 rounded-full bg-[#1C0A0E]/50 text-[#FFB703] border border-[#FAF6EE]/10">
                  {mango.brix}
                </span>
              </div>

              {/* 3D Mango Artwork */}
              <div className="my-4 flex justify-center">
                <MangoArtwork
                  id={`tilted-${mango.id}`}
                  colors={mango.colors}
                  size={145}
                  withPlatter={true}
                />
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#FFB703]">
                  {mango.origin}
                </p>
                <h3 className="font-display text-3xl leading-tight mt-0.5">
                  {mango.name}
                </h3>
                <p className="text-xs text-[#FAF6EE]/75 mt-1 line-clamp-2">
                  {mango.description}
                </p>

                <div className="mt-4 pt-3 border-t border-[#FAF6EE]/15 flex items-center justify-between">
                  <div>
                    <span className="font-display text-2xl text-[#FFB703]">
                      ₹{mango.price3kg}
                    </span>
                    <span className="font-mono text-[10px] text-[#FAF6EE]/60 ml-1">
                      / 3kg
                    </span>
                  </div>
                  <button
                    onClick={() => onQuickAdd(mango, "3kg")}
                    className="flex items-center gap-1.5 bg-[#FFB703] hover:bg-[#F59E0B] text-[#1C0A0E] font-bold text-xs px-3.5 py-2 rounded-full cursor-pointer transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add</span>
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
