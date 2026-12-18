"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Heart, 
  ArrowUpRight, 
  Maximize2, 
  Sparkles, 
  Calendar, 
  Camera, 
  MapPin, 
  CheckCircle2,
  Share2
} from "lucide-react";
import { PROJECTS } from "@/data/projects";
import ProjectCard from "@/components/ui/ProjectCard";
import SectionHeader from "@/components/ui/SectionHeader";
import ImageLightbox from "@/components/ui/ImageLightbox";

// Pre-wedding photo metadata with genuine session details
const PRE_WEDDING_PHOTOS = [
  // Akshay & Pallavi (01 to 12)
  { src: "/photography/pre-wedding/pre-wedding-01.jpg", title: "Temple Archway Silhouette", couple: "Akshay & Pallavi", location: "Ancient Temple Portico", session: "akshay-pallavi" },
  { src: "/photography/pre-wedding/pre-wedding-02.jpg", title: "Akshay & Pallavi Title Master", couple: "Akshay & Pallavi", location: "Stone Sanctum Archway", session: "akshay-pallavi" },
  { src: "/photography/pre-wedding/pre-wedding-03.jpg", title: "Sunlit Saree Contour", couple: "Akshay & Pallavi", location: "Carved Stone Pillar", session: "akshay-pallavi" },
  { src: "/photography/pre-wedding/pre-wedding-04.jpg", title: "Intimate Temple Corridor", couple: "Akshay & Pallavi", location: "Heritage Sanctuary", session: "akshay-pallavi" },
  { src: "/photography/pre-wedding/pre-wedding-05.jpg", title: "Traditional Handloom Portrait", couple: "Akshay & Pallavi", location: "Temple Pavilion", session: "akshay-pallavi" },
  { src: "/photography/pre-wedding/pre-wedding-06.jpg", title: "Natural Light Diffusion", couple: "Akshay & Pallavi", location: "Pillared Verandah", session: "akshay-pallavi" },
  { src: "/photography/pre-wedding/pre-wedding-07.jpg", title: "Candid Couple Laughter", couple: "Akshay & Pallavi", location: "Courtyard Entry", session: "akshay-pallavi" },
  { src: "/photography/pre-wedding/pre-wedding-08.jpg", title: "Classical Stone Framing", couple: "Akshay & Pallavi", location: "Sanctum Wall Niche", session: "akshay-pallavi" },
  { src: "/photography/pre-wedding/pre-wedding-09.jpg", title: "Golden Sunlight Portraiture", couple: "Akshay & Pallavi", location: "Temple Perimeter", session: "akshay-pallavi" },
  { src: "/photography/pre-wedding/pre-wedding-11.jpg", title: "Handheld Silk Drape Detail", couple: "Akshay & Pallavi", location: "Stone Carving Passage", session: "akshay-pallavi" },
  { src: "/photography/pre-wedding/pre-wedding-12.jpg", title: "Archway Symmetry & Gaze", couple: "Akshay & Pallavi", location: "Sanctum Gateway", session: "akshay-pallavi" },
  { src: "/photography/pre-wedding/pre-wedding-13.jpg", title: "Temple Garden Walk", couple: "Akshay & Pallavi", location: "Heritage Outer Grounds", session: "akshay-pallavi" },

  // Sacred Kund Reflection (10, 14 to 27)
  { src: "/photography/pre-wedding/pre-wedding-10.jpg", title: "Sacred Kund Water Mirror (B&W)", couple: "Sacred Kund Heritage", location: "Stone Stepped Reservoir", session: "sacred-kund" },
  { src: "/photography/pre-wedding/pre-wedding-14.jpg", title: "Stepped Ghat Promenade", couple: "Sacred Kund Heritage", location: "Ancient Stepwell", session: "sacred-kund" },
  { src: "/photography/pre-wedding/pre-wedding-15.jpg", title: "Dynamic Lehenga Twirl & Spire", couple: "Sacred Kund Heritage", location: "Temple Courtyard Floor", session: "sacred-kund" },
  { src: "/photography/pre-wedding/pre-wedding-16.jpg", title: "High-Key Lehenga Motion", couple: "Sacred Kund Heritage", location: "Stepped Pavement", session: "sacred-kund" },
  { src: "/photography/pre-wedding/pre-wedding-17.jpg", title: "Ghat Stone Steps Hand-in-Hand", couple: "Sacred Kund Heritage", location: "Reservoir Bank", session: "sacred-kund" },
  { src: "/photography/pre-wedding/pre-wedding-18.jpg", title: "Monochrome Architectural Gaze", couple: "Sacred Kund Heritage", location: "Stone Terrace", session: "sacred-kund" },
  { src: "/photography/pre-wedding/pre-wedding-19.jpg", title: "Traditional Kurta & Lehenga Walk", couple: "Sacred Kund Heritage", location: "Upper Pavilion", session: "sacred-kund" },
  { src: "/photography/pre-wedding/pre-wedding-20.jpg", title: "Reflection Bridge Crossing", couple: "Sacred Kund Heritage", location: "Kund Causeway", session: "sacred-kund" },
  { src: "/photography/pre-wedding/pre-wedding-21.jpg", title: "Graceful Fabric Wave", couple: "Sacred Kund Heritage", location: "Ancient Stone Plinth", session: "sacred-kund" },
  { src: "/photography/pre-wedding/pre-wedding-22.jpg", title: "Spire Backdrop Candid", couple: "Sacred Kund Heritage", location: "Temple Compound", session: "sacred-kund" },
  { src: "/photography/pre-wedding/pre-wedding-23.jpg", title: "Stepwell Stairway Composition", couple: "Sacred Kund Heritage", location: "Stepped Embankment", session: "sacred-kund" },
  { src: "/photography/pre-wedding/pre-wedding-24.jpg", title: "Tranquil Water Edge Pose", couple: "Sacred Kund Heritage", location: "Kund Waterline", session: "sacred-kund" },
  { src: "/photography/pre-wedding/pre-wedding-25.jpg", title: "Elevated Stone Platform Gaze", couple: "Sacred Kund Heritage", location: "Upper Stone Tier", session: "sacred-kund" },
  { src: "/photography/pre-wedding/pre-wedding-26.jpg", title: "Synchronized Courtyard Movement", couple: "Sacred Kund Heritage", location: "Paved Sanctuary Area", session: "sacred-kund" },
  { src: "/photography/pre-wedding/pre-wedding-27.jpg", title: "Monochrome Grand Horizon", couple: "Sacred Kund Heritage", location: "Historic Temple Spire Grounds", session: "sacred-kund" },
];

export default function PreWeddingPage() {
  const [selectedFilter, setSelectedFilter] = useState<"ALL" | "AKSHAY_PALLAVI" | "SACRED_KUND">("ALL");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const filteredPhotos = PRE_WEDDING_PHOTOS.filter((photo) => {
    if (selectedFilter === "AKSHAY_PALLAVI") return photo.session === "akshay-pallavi";
    if (selectedFilter === "SACRED_KUND") return photo.session === "sacred-kund";
    return true;
  });

  const photoUrls = filteredPhotos.map((p) => p.src);
  const photoCaptions = filteredPhotos.map((p) => `${p.title} • ${p.location}`);

  const handleOpenLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const preWeddingProjects = PROJECTS.filter((p) => p.category === "PRE-WEDDING");

  return (
    <main className="min-h-screen bg-[#141519] pt-32 pb-24 text-[#faf8f4]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Header Breadcrumbs & Title */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-950/30 border border-rose-500/20 text-rose-300 text-xs font-mono tracking-widest uppercase">
            <Heart className="w-3.5 h-3.5 fill-rose-400/40 text-rose-400" />
            <span>NEXORA PRE-WEDDING ARCHIVE</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight uppercase leading-[0.95]">
            HERITAGE ROMANCE & <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-200 via-zinc-100 to-amber-200">
              TIMELESS DEVOTION
            </span>
          </h1>

          <p className="text-base sm:text-xl text-zinc-300 max-w-3xl leading-relaxed">
            Authentic pre-wedding photography captured across ancient Indian temple sanctuaries, stone stepped reservoirs, and tranquil water reflections. Produced with natural daylight direction and cinematic color grading.
          </p>
        </div>

        {/* Studio Specs Ribbon */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-12 p-6 rounded-2xl bg-[#0b0b10] border border-white/8 text-xs font-mono">
          <div className="space-y-1">
            <span className="text-zinc-500 block uppercase">TOTAL MASTER FRAMES</span>
            <span className="text-xl sm:text-2xl font-bold text-white">27 DELIVERED</span>
          </div>
          <div className="space-y-1">
            <span className="text-zinc-500 block uppercase">LIGHTING PHILOSOPHY</span>
            <span className="text-xl sm:text-2xl font-bold text-rose-300">100% NATURAL DIFFUSION</span>
          </div>
          <div className="space-y-1">
            <span className="text-zinc-500 block uppercase">LOCATIONS SCOUTED</span>
            <span className="text-xl sm:text-2xl font-bold text-amber-300">HISTORIC TEMPLES & KUNDS</span>
          </div>
          <div className="space-y-1">
            <span className="text-zinc-500 block uppercase">DELIVERABLES</span>
            <span className="text-xl sm:text-2xl font-bold text-zinc-200">PRINT-READY 4K MASTERS</span>
          </div>
        </div>

        {/* Featured Case Study Previews */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
          {preWeddingProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>

        {/* Gallery Section Filter Header */}
        <div className="mt-20 pt-12 border-t border-white/8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-rose-400" />
                <span className="text-xs font-mono font-bold tracking-widest text-zinc-400 uppercase">
                  Complete High-Resolution Gallery
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white uppercase">
                CURATED SESSION FRAMES ({filteredPhotos.length})
              </h2>
            </div>

            {/* Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 no-scrollbar">
              <button
                onClick={() => setSelectedFilter("ALL")}
                className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider transition-all whitespace-nowrap ${
                  selectedFilter === "ALL"
                    ? "bg-white text-black font-bold shadow-lg"
                    : "bg-white/5 text-zinc-400 hover:text-white border border-white/10"
                }`}
              >
                ALL SESSIONS (27)
              </button>
              <button
                onClick={() => setSelectedFilter("AKSHAY_PALLAVI")}
                className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider transition-all whitespace-nowrap ${
                  selectedFilter === "AKSHAY_PALLAVI"
                    ? "bg-rose-400 text-black font-bold shadow-lg"
                    : "bg-white/5 text-zinc-400 hover:text-white border border-white/10"
                }`}
              >
                AKSHAY & PALLAVI (12)
              </button>
              <button
                onClick={() => setSelectedFilter("SACRED_KUND")}
                className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider transition-all whitespace-nowrap ${
                  selectedFilter === "SACRED_KUND"
                    ? "bg-amber-300 text-black font-bold shadow-lg"
                    : "bg-white/5 text-zinc-400 hover:text-white border border-white/10"
                }`}
              >
                SACRED KUND REFLECTION (15)
              </button>
            </div>
          </div>

          {/* Elegant Pre-Wedding Image Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredPhotos.map((photo, idx) => (
                <motion.div
                  key={photo.src}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, delay: idx * 0.02 }}
                  onClick={() => handleOpenLightbox(idx)}
                  className="group relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#0d0d14] border border-white/10 hover:border-rose-400/40 cursor-pointer transition-all duration-500 shadow-xl"
                >
                  <Image
                    src={photo.src}
                    alt={photo.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />

                  {/* Gentle Dark Bottom Vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none opacity-80 group-hover:opacity-95 transition-opacity duration-300" />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10 pointer-events-none">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-widest bg-black/60 backdrop-blur-md text-white border border-white/10">
                      {photo.couple}
                    </span>
                    <span className="text-[10px] font-mono text-zinc-400 bg-black/50 px-2 py-0.5 rounded backdrop-blur-sm border border-white/5">
                      #{String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Expand Magnify Icon on Hover */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="p-3.5 rounded-full bg-rose-500/20 backdrop-blur-md text-rose-300 border border-rose-400/30 transform scale-75 group-hover:scale-100 transition-transform duration-300">
                      <Maximize2 className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Bottom Captions */}
                  <div className="absolute bottom-3 left-3 right-3 z-10 space-y-0.5 pointer-events-none">
                    <h4 className="text-sm font-bold text-white tracking-tight truncate">
                      {photo.title}
                    </h4>
                    <div className="flex items-center gap-1.5 text-[10px] font-mono text-zinc-400">
                      <MapPin className="w-3 h-3 text-rose-400 shrink-0" />
                      <span className="truncate">{photo.location}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Luxury Booking & Consultation Banner */}
        <div className="mt-24 p-8 sm:p-14 rounded-3xl bg-gradient-to-r from-rose-950/25 via-[#0e0e14] to-amber-950/20 border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 shadow-2xl">
          <div className="space-y-3 max-w-xl">
            <span className="text-xs font-mono font-bold tracking-widest text-rose-400 uppercase">
              PRE-WEDDING CINEMATOGRAPHY & PHOTOGRAPHY
            </span>
            <h3 className="text-2xl sm:text-4xl font-black tracking-tight text-white uppercase">
              RESERVE YOUR BESPOKE HERITAGE SESSION
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              We scout secluded historical architectures, design personalized visual moodboards, and provide complete wardrobe diffusion direction for truly cinematic pre-wedding memories.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-black text-xs font-bold tracking-widest hover:bg-zinc-200 transition-all shrink-0 shadow-[0_0_25px_rgba(255,255,255,0.25)] hover:scale-105 active:scale-95"
          >
            <span>INQUIRE YOUR DATES</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Lightbox Component with Swipe & Zoom */}
      <ImageLightbox
        images={photoUrls}
        captions={photoCaptions}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={setLightboxIndex}
        title={
          selectedFilter === "AKSHAY_PALLAVI"
            ? "Akshay & Pallavi Pre-Wedding Archive"
            : selectedFilter === "SACRED_KUND"
            ? "Sacred Kund Heritage Reflection Archive"
            : "NEXORA Pre-Wedding Photography Archive"
        }
      />
    </main>
  );
}
