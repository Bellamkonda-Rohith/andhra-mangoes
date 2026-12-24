"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MangoArtwork } from "./MangoArtwork";

export function IntroSplash() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: "-100%" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          onClick={() => setVisible(false)}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#1C0A0E] text-[#FAF6EE] cursor-pointer select-none px-6"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0, rotate: -12 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <MangoArtwork
              id="splash"
              size={140}
              withPlatter={false}
              colors={{
                primary: "#F59E0B",
                secondary: "#D97706",
                highlight: "#FDE68A",
                blush: "#EA580C",
              }}
            />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.5 }}
            className="font-display text-5xl sm:text-6xl tracking-wider text-[#FFB703] mt-2 text-center"
          >
            SUVARNA ORCHARDS
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.75 }}
            transition={{ delay: 0.45, duration: 0.5 }}
            className="font-mono text-[11px] tracking-[0.28em] uppercase text-[#FAF6EE]/80 mt-2 text-center"
          >
            Harvesting Fresh From Andhra Pradesh
          </motion.p>

          <span className="mt-8 text-[10px] font-mono uppercase tracking-widest text-[#FAF6EE]/40">
            Tap anywhere to enter
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
