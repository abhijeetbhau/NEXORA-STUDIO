"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

export default function StudioLoader() {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDismissed(true);
    }, 580);

    return () => clearTimeout(timer);
  }, []);

  if (pathname?.startsWith("/admin") || prefersReducedMotion) {
    return null;
  }

  return (
    <AnimatePresence>
      {!dismissed && (
        <motion.div
          aria-hidden="true"
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.65, ease: [0.77, 0, 0.175, 1] },
          }}
          className="fixed inset-0 z-[100] bg-[#141519] text-[#faf8f4] flex flex-col justify-between p-6 sm:p-10 pointer-events-none"
        >
          <div className="flex items-center justify-between text-[11px] font-mono tracking-[0.28em] text-[#a6aab5] uppercase">
            <span>NEXORA STUDIO</span>
            <span>DIGITAL • CONTENT • PRODUCTION • EXPERIENCES</span>
          </div>

          <div className="max-w-4xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-3xl sm:text-5xl md:text-6xl font-black tracking-tight uppercase leading-[0.98]"
            >
              WE MAKE IDEAS VISIBLE<span className="text-[#d95f2b]">.</span>
            </motion.p>
          </div>

          <div className="space-y-3">
            <div className="w-full h-px bg-white/15 overflow-hidden">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full bg-[#1d4ed8]"
              />
            </div>
            <div className="flex items-center justify-between text-[10px] font-mono tracking-[0.25em] text-[#a6aab5] uppercase">
              <span>STUDIO ARCHIVE</span>
              <span>2026</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
