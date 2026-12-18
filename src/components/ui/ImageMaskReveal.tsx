"use client";

import { motion, useReducedMotion } from "framer-motion";

interface ImageMaskRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export default function ImageMaskReveal({
  children,
  className = "",
  delay = 0,
}: ImageMaskRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ clipPath: "inset(8% 0% 8% 0%)", opacity: 0.4 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.75, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
