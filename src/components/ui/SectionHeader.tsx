"use client";

import { motion, useReducedMotion } from "framer-motion";

interface SectionHeaderProps {
  label?: string;
  number?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  theme?: "dark" | "light";
  className?: string;
}

export default function SectionHeader({
  label,
  number,
  title,
  subtitle,
  align = "left",
  theme = "light",
  className = "",
}: SectionHeaderProps) {
  const isCenter = align === "center";
  const isDark = theme === "dark";
  const prefersReducedMotion = useReducedMotion();

  const Wrapper = prefersReducedMotion ? "div" : motion.div;
  const wrapperProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.25 },
        transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
      };

  return (
    <Wrapper
      {...wrapperProps}
      className={`space-y-4 mb-10 sm:mb-14 ${
        isCenter ? "text-center mx-auto max-w-3xl" : "max-w-3xl"
      } ${className}`}
    >
      {(label || number) && (
        <div
          className={`flex items-center gap-3 text-[11px] font-mono tracking-[0.26em] uppercase ${
            isCenter ? "justify-center" : ""
          } ${isDark ? "text-[#a6aab5]" : "text-[#555863]"}`}
        >
          {number && (
            <span className="font-bold text-[#1d4ed8]">
              {number} {"—"}
            </span>
          )}
          {label && (
            <span className={isDark ? "text-[#faf8f4]" : "text-[#141519] font-semibold"}>
              {label}
            </span>
          )}
        </div>
      )}

      <div className="overflow-hidden">
        <h2
          className={`font-display text-3xl sm:text-5xl lg:text-[3.65rem] font-black tracking-[-0.025em] uppercase leading-[1.02] ${
            isDark ? "text-[#faf8f4]" : "text-[#141519]"
          }`}
        >
          {title}
        </h2>
      </div>

      {subtitle && (
        <p
          className={`text-base sm:text-lg leading-relaxed max-w-2xl font-normal ${
            isCenter ? "mx-auto" : ""
          } ${isDark ? "text-[#a6aab5]" : "text-[#555863]"}`}
        >
          {subtitle}
        </p>
      )}
    </Wrapper>
  );
}
