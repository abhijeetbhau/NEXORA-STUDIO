"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const DISCIPLINES = [
  { num: "01", label: "DIGITAL EXPERIENCES", href: "/services/digital" },
  { num: "02", label: "CINEMATIC CONTENT", href: "/services/content" },
  { num: "03", label: "VISUAL PRODUCTION", href: "/services/production" },
  { num: "04", label: "LIVE EXPERIENCES", href: "/services/events" },
];

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [videoFailed, setVideoFailed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.25]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % DISCIPLINES.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [prefersReducedMotion]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || prefersReducedMotion) return;

    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        setVideoFailed(true);
      });
    }
  }, [prefersReducedMotion]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[92vh] sm:min-h-screen flex flex-col justify-between overflow-hidden bg-[#141519] text-[#faf8f4] pt-28 sm:pt-36 pb-12 sm:pb-16"
    >
      {/* Background Showreel Video with Subtle Parallax */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: mediaY }}
        className="absolute inset-0 -top-6 -bottom-6 pointer-events-none"
      >
        <Image
          src="/shoots/posters/production-shoot-03.jpg"
          alt="Nexora Studio live event and production showreel"
          fill
          priority
          sizes="100vw"
          className="object-cover scale-[1.03]"
        />

        {!prefersReducedMotion && !videoFailed && (
          <video
            ref={videoRef}
            src="/videos/showreel.mp4"
            poster="/shoots/posters/production-shoot-03.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            onError={() => setVideoFailed(true)}
            className="absolute inset-0 w-full h-full object-cover scale-[1.03]"
          />
        )}

        {/* Calibrated Editorial Dark Scrim for High Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#141519]/90 via-[#141519]/65 to-[#141519]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141519] via-transparent to-[#141519]/60" />
      </motion.div>

      {/* Top Studio Index Row */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 w-full relative z-10">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/15 text-[11px] font-mono tracking-[0.26em] uppercase text-[#faf8f4]/75"
        >
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#d95f2b]" />
            <span>CREATIVE AGENCY &amp; PRODUCTION STUDIO</span>
          </div>
          <div className="hidden sm:flex items-center gap-3">
            <span className="text-[#faf8f4]/50">ACTIVE DISCIPLINE —</span>
            <span className="text-[#faf8f4] font-semibold">
              {DISCIPLINES[activeIndex].num} / {DISCIPLINES[activeIndex].label}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Main Asymmetrical Hero Composition */}
      <motion.div
        style={prefersReducedMotion ? undefined : { opacity: contentOpacity }}
        className="max-w-7xl mx-auto px-6 sm:px-8 w-full relative z-10 my-auto pt-10 sm:pt-14"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          {/* Left 8 Cols: Headline, Description, CTAs */}
          <div className="lg:col-span-8 space-y-7">
            <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] xl:text-[6.25rem] font-black tracking-[-0.03em] text-[#faf8f4] uppercase leading-[0.94]">
              <span className="block overflow-hidden">
                <motion.span
                  initial={prefersReducedMotion ? false : { y: "100%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="block"
                >
                  WE MAKE
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={prefersReducedMotion ? false : { y: "100%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.75, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="block"
                >
                  IDEAS VISIBLE<span className="text-[#d95f2b]">.</span>
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-xl text-base sm:text-lg md:text-xl text-[#faf8f4]/85 font-normal leading-relaxed"
            >
              Digital experiences, visual stories and real-world experiences built under one studio.
            </motion.p>

            {/* Two Crisp CTAs */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
              className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
            >
              <Link
                href="#work"
                className="editorial-btn-ivory px-7 py-4 rounded-full text-xs font-mono font-bold tracking-[0.18em] uppercase inline-flex items-center justify-center gap-2.5"
              >
                <span>VIEW OUR WORK</span>
                <ArrowUpRight className="w-4 h-4 text-[#1d4ed8]" />
              </Link>

              <Link
                href="/contact"
                className="editorial-btn-cobalt px-7 py-4 rounded-full text-xs font-mono font-bold tracking-[0.18em] uppercase inline-flex items-center justify-center gap-2.5"
              >
                <span>START A PROJECT</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>

          {/* Right 4 Cols: Subtle Animated Service Labels */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-white/15 pt-6 lg:pt-0 lg:pl-8"
          >
            <span className="text-[10px] font-mono tracking-[0.28em] text-[#faf8f4]/55 uppercase block mb-4">
              STUDIO DISCIPLINES
            </span>
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-2.5">
              {DISCIPLINES.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <Link
                    key={item.num}
                    href={item.href}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className={`group flex items-center justify-between py-2 px-3 rounded-lg transition-all duration-300 ${
                      isActive
                        ? "bg-white/10 text-[#faf8f4]"
                        : "text-[#faf8f4]/60 hover:text-[#faf8f4] hover:bg-white/[0.05]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`text-[11px] font-mono font-bold ${
                          isActive ? "text-[#2563eb]" : "text-[#d95f2b]/80"
                        }`}
                      >
                        {item.num}
                      </span>
                      <span className="text-xs font-mono tracking-[0.16em] font-semibold">
                        {item.label}
                      </span>
                    </div>
                    <ArrowUpRight
                      className={`w-3.5 h-3.5 transition-transform duration-300 ${
                        isActive
                          ? "opacity-100 translate-x-0"
                          : "opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0"
                      }`}
                    />
                  </Link>
                );
              })}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
