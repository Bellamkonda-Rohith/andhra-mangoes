"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, ChevronLeft, ChevronRight, Leaf } from "lucide-react";
import { HARVEST_BOOK_CHAPTERS } from "@/data/mangoes";

export function HarvestBook() {
  const [pageIdx, setPageIdx] = useState(0);
  const [direction, setDirection] = useState(1);

  const chapter = HARVEST_BOOK_CHAPTERS[pageIdx];

  const goTo = (nextIdx: number) => {
    setDirection(nextIdx > pageIdx ? 1 : -1);
    setPageIdx(nextIdx);
  };

  return (
    <section id="harvest-book" className="py-16 px-4 sm:px-6 lg:px-12 bg-[#1C0A0E] text-[#FAF6EE] overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 text-[#FFB703] font-mono text-xs uppercase tracking-widest mb-2">
            <BookOpen className="w-4 h-4" />
            <span>Open The Harvest Book</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#FAF6EE]">
            THE ANDHRA ORCHARD GUIDE
          </h2>
        </div>

        {/* Chapter Tabs */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-6">
          {HARVEST_BOOK_CHAPTERS.map((ch, idx) => (
            <button
              key={ch.id}
              onClick={() => goTo(idx)}
              className={`shrink-0 px-4 py-2 rounded-full font-mono text-xs transition-all cursor-pointer border ${
                idx === pageIdx
                  ? "bg-[#FFB703] text-[#1C0A0E] border-[#FFB703] font-bold"
                  : "bg-white/5 text-[#FAF6EE]/75 border-white/15 hover:border-white/40"
              }`}
            >
              {ch.number}. {ch.title}
            </button>
          ))}
        </div>

        {/* 3D Page-Flip Book Container */}
        <div className="perspective-1200 relative">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={chapter.id}
              custom={direction}
              initial={{ opacity: 0, rotateY: direction > 0 ? 35 : -35, scale: 0.96 }}
              animate={{ opacity: 1, rotateY: 0, scale: 1 }}
              exit={{ opacity: 0, rotateY: direction > 0 ? -35 : 35, scale: 0.96 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="preserve-3d bg-[#FAF6EE] text-[#1C0A0E] rounded-3xl shadow-[0_30px_80px_rgba(0,0,0,0.65)] border-4 border-[#8C5A3C]/30 overflow-hidden grid grid-cols-1 md:grid-cols-12"
            >
              {/* Left Spine / Cover Page */}
              <div className="md:col-span-5 bg-[#6E1423] text-[#FAF6EE] p-6 sm:p-8 flex flex-col justify-between relative">
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#FFB703]">
                    Chapter {chapter.number}
                  </span>
                  <h3 className="font-display text-4xl sm:text-5xl mt-2 leading-none">
                    {chapter.title}
                  </h3>
                  <p className="text-sm text-[#FAF6EE]/80 mt-3 leading-relaxed">
                    {chapter.subtitle}
                  </p>
                </div>

                <div className="mt-8 p-4 rounded-2xl bg-[#1C0A0E]/40 border border-[#FAF6EE]/15 flex items-start gap-3">
                  <Leaf className="w-5 h-5 text-[#FFB703] shrink-0 mt-0.5" />
                  <p className="font-mono text-xs text-[#FAF6EE]/90 leading-relaxed">
                    {chapter.highlightNote}
                  </p>
                </div>
              </div>

              {/* Right Content Page */}
              <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between bg-[#FAF6EE]">
                <div className="space-y-4">
                  {chapter.items.map((item, i) => (
                    <div
                      key={item.name}
                      className="pb-3.5 border-b border-[#1C0A0E]/10 last:border-b-0 flex items-start justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs text-[#6E1423] font-bold">
                            0{i + 1}
                          </span>
                          <h4 className="font-bold text-base text-[#1C0A0E]">
                            {item.name}
                          </h4>
                        </div>
                        <p className="text-xs sm:text-sm text-[#1C0A0E]/70 mt-0.5 pl-6">
                          {item.detail}
                        </p>
                      </div>
                      {item.badge && (
                        <span className="shrink-0 font-mono text-[10px] uppercase px-2.5 py-1 rounded-full bg-[#FFB703]/25 text-[#6E1423] font-bold">
                          {item.badge}
                        </span>
                      )}
                    </div>
                  ))}
                </div>

                {/* Page Turn Controls */}
                <div className="mt-6 pt-4 border-t border-[#1C0A0E]/10 flex items-center justify-between">
                  <span className="font-mono text-xs text-[#1C0A0E]/50">
                    Page {pageIdx + 1} of {HARVEST_BOOK_CHAPTERS.length}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        goTo((pageIdx - 1 + HARVEST_BOOK_CHAPTERS.length) % HARVEST_BOOK_CHAPTERS.length)
                      }
                      className="w-10 h-10 rounded-full border border-[#1C0A0E]/20 flex items-center justify-center hover:bg-[#1C0A0E] hover:text-[#FAF6EE] transition-colors cursor-pointer"
                      aria-label="Previous chapter"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => goTo((pageIdx + 1) % HARVEST_BOOK_CHAPTERS.length)}
                      className="w-10 h-10 rounded-full bg-[#6E1423] text-[#FAF6EE] flex items-center justify-center hover:bg-[#530E1A] transition-colors cursor-pointer"
                      aria-label="Next chapter"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
