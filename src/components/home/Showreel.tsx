"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import ImageMaskReveal from "@/components/ui/ImageMaskReveal";
import CinematicVideoPlayer from "@/components/video/CinematicVideoPlayer";

export default function Showreel() {
  return (
    <section className="py-16 sm:py-24 bg-[#faf8f4] text-[#141519] border-b border-[#141519]/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Compact Asymmetrical Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10">
          <div className="lg:col-span-7">
            <SectionHeader
              label="Studio Showreel"
              number="01"
              title="THE NEXORA SHOWREEL"
              theme="light"
              className="mb-0"
            />
          </div>

          <div className="lg:col-span-5 flex flex-col items-start lg:items-end justify-end gap-4 pb-1">
            <p className="text-sm sm:text-base text-[#555863] leading-relaxed lg:text-right max-w-md">
              Live on-location cinema roll capturing cultural procession, natural light, and uncompressed field audio.
            </p>
            <Link
              href="/work/heritage-culture-capture-reel-03"
              className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-[0.18em] text-[#1d4ed8] hover:text-[#141519] transition-colors uppercase"
            >
              <span>VIEW CASE STUDY</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Large 16:9 Cinema Frame */}
        <ImageMaskReveal>
          <div className="rounded-2xl overflow-hidden bg-[#141519] shadow-[0_28px_70px_-24px_rgba(20,21,25,0.28)] border border-[#141519]/10">
            <CinematicVideoPlayer
              videoSrc="/shoots/production-shoot-03.mp4"
              poster="/shoots/posters/production-shoot-03.jpg"
              title="THE NEXORA SHOWREEL — PRODUCTION MASTER 03"
              category="OFFICIAL SHOWREEL"
              aspectRatio="16/9"
              duration="00:58"
              resolution="1920x1080 (16:9 Widescreen)"
              fps="30 FPS"
              autoPlay={false}
            />
          </div>
        </ImageMaskReveal>

        {/* Minimal Spec Strip */}
        <div className="mt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-4 border-t border-[#141519]/10 text-[11px] font-mono tracking-[0.16em] text-[#555863] uppercase">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 text-[#141519] font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#d95f2b]" />
              16:9 WIDESCREEN MASTER
            </span>
            <span className="text-[#141519]/25">/</span>
            <span>00:58 CONTINUOUS TAKE</span>
          </div>
          <span className="text-[#1d4ed8] font-semibold">
            SYNC FIELD AUDIO • 1080P
          </span>
        </div>
      </div>
    </section>
  );
}
