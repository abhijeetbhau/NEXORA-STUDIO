"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Camera, Heart, ArrowUpRight, Maximize2 } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import ImageLightbox from "@/components/ui/ImageLightbox";
import ImageMaskReveal from "@/components/ui/ImageMaskReveal";

const CURATED_HOMEPAGE_PHOTOS = [
  {
    src: "/photography/pre-wedding/pre-wedding-02.jpg",
    title: "Akshay & Pallavi",
    category: "PRE-WEDDING",
    location: "Heritage Temple Sanctum",
  },
  {
    src: "/photography/pre-wedding/pre-wedding-10.jpg",
    title: "Sacred Kund Reflection",
    category: "PRE-WEDDING",
    location: "Ancient Reservoir Stepwell",
  },
  {
    src: "/photography/random-clicks/ganesh-utsav-01.jpg",
    title: "Balabhaupeth Cha Raja",
    category: "FESTIVAL & FIREWORKS",
    location: "Nagpur Ganeshotsav",
  },
  {
    src: "/photography/random-clicks/marbat-festival-07.jpg",
    title: "Historic Marbat Utsav",
    category: "STREET DOCUMENTARY",
    location: "Nagpur Procession",
  },
  {
    src: "/photography/pre-wedding/pre-wedding-15.jpg",
    title: "Lehenga Motion & Symmetry",
    category: "PRE-WEDDING",
    location: "Classical Stone Steps",
  },
  {
    src: "/photography/random-clicks/ganesh-utsav-06.jpg",
    title: "Sacred Regalia Macro",
    category: "MACRO DEVOTIONAL",
    location: "Royal Ornament Details",
  },
];

export default function PhotographyShowcase() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const imagesList = CURATED_HOMEPAGE_PHOTOS.map((p) => p.src);

  const openLightbox = (index: number) => {
    setActiveIndex(index);
    setLightboxOpen(true);
  };

  return (
    <section className="py-20 sm:py-28 bg-[#141519] text-[#faf8f4] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <SectionHeader
            label="Visual Still & Documentary"
            number="03"
            title="PHOTOGRAPHY"
            subtitle="Curated editorial frames from heritage pre-weddings, street documentary series, and festival night captures."
            theme="dark"
            className="mb-0"
          />

          <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs font-mono tracking-[0.16em]">
            <Link
              href="/pre-wedding"
              className="inline-flex items-center gap-1.5 text-[#faf8f4] hover:text-[#d95f2b] transition-colors"
            >
              <span>PRE-WEDDING (27)</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <span className="text-white/25">/</span>
            <Link
              href="/photography"
              className="inline-flex items-center gap-1.5 text-[#faf8f4] hover:text-[#2563eb] transition-colors"
            >
              <span>STREET EDITORIAL (30)</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <span className="text-white/25">/</span>
            <Link
              href="/shoots"
              className="inline-flex items-center gap-1.5 text-[#faf8f4] hover:text-[#d95f2b] transition-colors"
            >
              <span>SHOOTS (4)</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Asymmetrical Editorial Gallery Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
          {/* Anchor Frame (Left 7 cols spanning 2 rows on desktop) */}
          <ImageMaskReveal className="md:col-span-7 md:row-span-2">
            <div
              onClick={() => openLightbox(0)}
              className="group relative h-full min-h-[420px] md:min-h-[640px] rounded-2xl overflow-hidden bg-[#1c1e24] border border-white/10 hover:border-[#d95f2b] transition-all duration-500 cursor-pointer"
            >
              <Image
                src={CURATED_HOMEPAGE_PHOTOS[0].src}
                alt={CURATED_HOMEPAGE_PHOTOS[0].title}
                fill
                sizes="(max-width: 768px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141519]/90 via-[#141519]/15 to-transparent pointer-events-none" />
              <div className="absolute top-4 left-4 z-10">
                <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold tracking-widest bg-[#141519]/80 backdrop-blur-sm text-[#faf8f4] border border-white/15 inline-flex items-center gap-1.5">
                  <Heart className="w-3 h-3 text-[#d95f2b] fill-[#d95f2b]/20" />
                  {CURATED_HOMEPAGE_PHOTOS[0].category}
                </span>
              </div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="p-3.5 rounded-full bg-[#faf8f4] text-[#141519] shadow-xl">
                  <Maximize2 className="w-5 h-5" />
                </div>
              </div>
              <div className="absolute bottom-6 left-6 right-6 z-10 space-y-1 pointer-events-none">
                <h4 className="font-display text-2xl sm:text-3xl font-bold text-[#faf8f4] tracking-tight">
                  {CURATED_HOMEPAGE_PHOTOS[0].title}
                </h4>
                <p className="text-xs font-mono text-[#a6aab5]">
                  {CURATED_HOMEPAGE_PHOTOS[0].location}
                </p>
              </div>
            </div>
          </ImageMaskReveal>

          {/* Right 5 Cols: 2 Stacked Frames */}
          {[1, 2].map((photoIdx) => {
            const photo = CURATED_HOMEPAGE_PHOTOS[photoIdx];
            return (
              <ImageMaskReveal key={photo.src} className="md:col-span-5" delay={photoIdx * 0.06}>
                <div
                  onClick={() => openLightbox(photoIdx)}
                  className="group relative aspect-[16/11] md:aspect-auto md:h-[308px] rounded-2xl overflow-hidden bg-[#1c1e24] border border-white/10 hover:border-[#1d4ed8] transition-all duration-500 cursor-pointer"
                >
                  <Image
                    src={photo.src}
                    alt={photo.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 42vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141519]/90 via-[#141519]/15 to-transparent pointer-events-none" />
                  <div className="absolute top-4 left-4 z-10">
                    <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold tracking-widest bg-[#141519]/80 backdrop-blur-sm text-[#faf8f4] border border-white/15 inline-flex items-center gap-1.5">
                      {photo.category.includes("WEDDING") ? (
                        <Heart className="w-3 h-3 text-[#d95f2b]" />
                      ) : (
                        <Camera className="w-3 h-3 text-[#2563eb]" />
                      )}
                      {photo.category}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-5 right-5 z-10 space-y-0.5 pointer-events-none">
                    <h4 className="font-display text-lg font-bold text-[#faf8f4]">
                      {photo.title}
                    </h4>
                    <p className="text-[11px] font-mono text-[#a6aab5]">
                      {photo.location}
                    </p>
                  </div>
                </div>
              </ImageMaskReveal>
            );
          })}

          {/* Bottom Strip: 3 Frames */}
          {[3, 4, 5].map((photoIdx) => {
            const photo = CURATED_HOMEPAGE_PHOTOS[photoIdx];
            return (
              <ImageMaskReveal key={photo.src} className="md:col-span-4" delay={(photoIdx - 2) * 0.05}>
                <div
                  onClick={() => openLightbox(photoIdx)}
                  className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#1c1e24] border border-white/10 hover:border-[#1d4ed8] transition-all duration-500 cursor-pointer"
                >
                  <Image
                    src={photo.src}
                    alt={photo.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141519]/90 via-[#141519]/15 to-transparent pointer-events-none" />
                  <div className="absolute top-3.5 left-3.5 z-10">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold tracking-widest bg-[#141519]/80 backdrop-blur-sm text-[#faf8f4] border border-white/15 inline-flex items-center gap-1.5">
                      {photo.category.includes("WEDDING") ? (
                        <Heart className="w-3 h-3 text-[#d95f2b]" />
                      ) : (
                        <Camera className="w-3 h-3 text-[#2563eb]" />
                      )}
                      {photo.category}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 z-10 space-y-0.5 pointer-events-none">
                    <h4 className="font-display text-base font-bold text-[#faf8f4]">
                      {photo.title}
                    </h4>
                    <p className="text-[11px] font-mono text-[#a6aab5]">
                      {photo.location}
                    </p>
                  </div>
                </div>
              </ImageMaskReveal>
            );
          })}
        </div>

        {/* Bottom Navigation Link */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 p-6 rounded-2xl bg-[#1c1e24] border border-white/10">
          <div className="flex items-center gap-3 text-xs font-mono text-[#a6aab5]">
            <Camera className="w-4 h-4 text-[#d95f2b] shrink-0" />
            <span>EXPLORE PRE-WEDDING EDITORIALS &amp; NAGPUR CULTURAL DOCUMENTARY ARCHIVES</span>
          </div>
          <Link
            href="/photography"
            className="editorial-btn-cobalt inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-mono font-bold tracking-widest uppercase whitespace-nowrap"
          >
            <span>OPEN COMPLETE GALLERY</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      <ImageLightbox
        images={imagesList}
        currentIndex={activeIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={setActiveIndex}
        title="NEXORA Photography Showcase"
      />
    </section>
  );
}
