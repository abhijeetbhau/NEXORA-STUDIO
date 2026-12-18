"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Camera, 
  ArrowUpRight, 
  Maximize2, 
  Sparkles, 
  MapPin, 
  Flame, 
  Users, 
  Compass,
  Layers
} from "lucide-react";
import { PROJECTS } from "@/data/projects";
import ProjectCard from "@/components/ui/ProjectCard";
import ImageLightbox from "@/components/ui/ImageLightbox";

// Verified editorial photography collection with real festival & street metadata
const EDITORIAL_PHOTOS = [
  // Ganesh Utsav (Vertical 1080x1350)
  { src: "/photography/random-clicks/ganesh-utsav-01.jpg", title: "Pyrotechnic Canopy Over Balabhaupeth Cha Raja", series: "ganesh-utsav", orientation: "portrait", tags: "Pyro & Pandal", location: "Balabhaupeth, Nagpur" },
  { src: "/photography/random-clicks/ganesh-utsav-02.jpg", title: "Midnight Temple Pandal Illumination", series: "ganesh-utsav", orientation: "portrait", tags: "Architecture", location: "Nagpur Pandal Grounds" },
  { src: "/photography/random-clicks/ganesh-utsav-03.jpg", title: "Royal Crown & Lotus Garland", series: "ganesh-utsav", orientation: "portrait", tags: "Macro Study", location: "Deity Sanctum" },
  { src: "/photography/random-clicks/ganesh-utsav-04.jpg", title: "Gold Regalia Shutter Detail", series: "ganesh-utsav", orientation: "portrait", tags: "Adornment", location: "Altar Focus" },
  { src: "/photography/random-clicks/ganesh-utsav-05.jpg", title: "Illuminated Multi-Tiered Gateway", series: "ganesh-utsav", orientation: "portrait", tags: "Night Architecture", location: "Street Archway" },
  { src: "/photography/random-clicks/ganesh-utsav-06.jpg", title: "Pearl Necklace & Sacred Trishul Detail", series: "ganesh-utsav", orientation: "portrait", tags: "Macro Artistry", location: "Royal Murti" },
  { src: "/photography/random-clicks/ganesh-utsav-07.jpg", title: "Devotional Golden Crown Perspective", series: "ganesh-utsav", orientation: "portrait", tags: "Idol Close-Up", location: "Balabhaupeth" },
  { src: "/photography/random-clicks/ganesh-utsav-08.jpg", title: "Sanctum Light & Incense Textures", series: "ganesh-utsav", orientation: "portrait", tags: "Atmosphere", location: "Nagpur Festival Altar" },
  { src: "/photography/random-clicks/ganesh-utsav-09.jpg", title: "Sacred Modak & Velvet Drapes", series: "ganesh-utsav", orientation: "portrait", tags: "Macro Texture", location: "Interior Sanctum" },
  { src: "/photography/random-clicks/ganesh-utsav-10.jpg", title: "Night Firework Radiance", series: "ganesh-utsav", orientation: "portrait", tags: "Long Exposure", location: "Aerial Over Pandal" },
  { src: "/photography/random-clicks/ganesh-utsav-11.jpg", title: "Devotee Gazes & Festivity Rhythm", series: "ganesh-utsav", orientation: "portrait", tags: "Community", location: "Balabhaupeth Main Gate" },

  // Marbat Festival (Landscape 1080x720)
  { src: "/photography/random-clicks/marbat-festival-07.jpg", title: "Cascading Confetti Shower Over Kali Marbat", series: "marbat-festival", orientation: "landscape", tags: "Street Photojournalism", location: "Itwari / Budhwari, Nagpur", hero: true },
  { src: "/photography/random-clicks/marbat-festival-01.jpg", title: "The 140-Year Marbat Street Procession", series: "marbat-festival", orientation: "landscape", tags: "Street Crowd", location: "Historic Nagpur Lanes" },
  { src: "/photography/random-clicks/marbat-festival-02.jpg", title: "Bystanders on Vintage Balconies", series: "marbat-festival", orientation: "landscape", tags: "Urban Heritage", location: "Old Nagpur Facades" },
  { src: "/photography/random-clicks/marbat-festival-03.jpg", title: "Pili Marbat Towering Over Crowds", series: "marbat-festival", orientation: "landscape", tags: "Effigy Scale", location: "Main Procession Route" },
  { src: "/photography/random-clicks/marbat-festival-04.jpg", title: "Confetti Bursts Above Packed Alleys", series: "marbat-festival", orientation: "landscape", tags: "Action Freezing", location: "Narrow Bazaar Street" },
  { src: "/photography/random-clicks/marbat-festival-05.jpg", title: "Cultural Procession Vanguard Truck", series: "marbat-festival", orientation: "landscape", tags: "Documentary", location: "Procession Lead" },
  { src: "/photography/random-clicks/marbat-festival-06.jpg", title: "Rooftop Spectators & Aerial Paper Shards", series: "marbat-festival", orientation: "landscape", tags: "Crowd Geometry", location: "Residential Terrace" },
  { src: "/photography/random-clicks/marbat-festival-08.jpg", title: "Yellow Saree Drape of Pili Marbat", series: "marbat-festival", orientation: "landscape", tags: "Effigy Close-Up", location: "Central Crossing" },
  { src: "/photography/random-clicks/marbat-festival-09.jpg", title: "Thousands of Hands Raised in Chants", series: "marbat-festival", orientation: "landscape", tags: "Street Atmosphere", location: "City Square" },
  { src: "/photography/random-clicks/marbat-festival-10.jpg", title: "Historic Street Signage & Effigy Profile", series: "marbat-festival", orientation: "landscape", tags: "Street Heritage", location: "Nagpur Old Town" },
  { src: "/photography/random-clicks/marbat-festival-11.jpg", title: "Gold & Copper Foil Flying in Sunlight", series: "marbat-festival", orientation: "landscape", tags: "Kinetic Motion", location: "Midday Procession" },
  { src: "/photography/random-clicks/marbat-festival-12.jpg", title: "Kali Marbat Moving Past Ancient Windows", series: "marbat-festival", orientation: "landscape", tags: "Architecture & Lore", location: "Heritage Corridor" },
  { src: "/photography/random-clicks/marbat-festival-13.jpg", title: "Dense Procession Surge at Junction", series: "marbat-festival", orientation: "landscape", tags: "Kinetic Energy", location: "Major Intersection" },
  { src: "/photography/random-clicks/marbat-festival-14.jpg", title: "Confetti Carpet Covering Cobblestones", series: "marbat-festival", orientation: "landscape", tags: "Ground Texture", location: "Procession Trail" },
  { src: "/photography/random-clicks/marbat-festival-15.jpg", title: "Spectator Expressions in the Confetti Storm", series: "marbat-festival", orientation: "landscape", tags: "Portraits in Crowd", location: "Sidewalk Viewpoint" },
  { src: "/photography/random-clicks/marbat-festival-16.jpg", title: "Grand Scale of Pili Marbat Against Sky", series: "marbat-festival", orientation: "landscape", tags: "Low Angle", location: "Open Street Clearing" },
  { src: "/photography/random-clicks/marbat-festival-17.jpg", title: "Procession Truck Escort & Security Line", series: "marbat-festival", orientation: "landscape", tags: "Field Documentary", location: "Mid-Route Transition" },
  { src: "/photography/random-clicks/marbat-festival-18.jpg", title: "Airborne Confetti Swirl in Afternoon Light", series: "marbat-festival", orientation: "landscape", tags: "Light & Atmosphere", location: "West Nagpur Artery" },
  { src: "/photography/random-clicks/marbat-festival-19.jpg", title: "Final Procession Stretch at Sunset", series: "marbat-festival", orientation: "landscape", tags: "Golden Hour Finale", location: "Visarjan Ground Approach" },
];

export default function PhotographyPage() {
  const [selectedTag, setSelectedTag] = useState<"ALL" | "MARBAT" | "GANESH">("ALL");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const displayedPhotos = EDITORIAL_PHOTOS.filter((photo) => {
    if (selectedTag === "MARBAT") return photo.series === "marbat-festival";
    if (selectedTag === "GANESH") return photo.series === "ganesh-utsav";
    return true;
  });

  const photoUrls = displayedPhotos.map((p) => p.src);
  const photoCaptions = displayedPhotos.map((p) => `${p.title} • ${p.location}`);

  const handleOpenLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const photographyProjects = PROJECTS.filter((p) => p.category === "PHOTOGRAPHY");

  return (
    <main className="min-h-screen bg-[#141519] pt-32 pb-24 text-[#faf8f4]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Editorial Top Headline */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/30 border border-amber-500/20 text-amber-300 text-xs font-mono tracking-widest uppercase">
            <Camera className="w-3.5 h-3.5 text-amber-400" />
            <span>EDITORIAL & CULTURAL PHOTOJOURNALISM</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight uppercase leading-[0.95]">
            NAGPUR STREET ARCHIVE & <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-zinc-100 to-rose-200">
              LIVING TRADITIONS
            </span>
          </h1>

          <p className="text-base sm:text-xl text-zinc-300 max-w-3xl leading-relaxed">
            Unfiltered street photojournalism capturing Nagpur’s 140-year-old Marbat Utsav procession and Balabhaupeth Ganeshotsav night pyrotechnics. Visually formatted in a dynamic, varied editorial layout.
          </p>
        </div>

        {/* Editorial Metrics Banner */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-12 p-6 rounded-2xl bg-[#0b0b10] border border-white/8 text-xs font-mono">
          <div className="space-y-1">
            <span className="text-zinc-500 block uppercase">STREET ARCHIVE</span>
            <span className="text-xl sm:text-2xl font-bold text-white">30 CURATED FRAMES</span>
          </div>
          <div className="space-y-1">
            <span className="text-zinc-500 block uppercase">HERITAGE FESTIVAL</span>
            <span className="text-xl sm:text-2xl font-bold text-amber-400">140TH MARBAT UTSAV</span>
          </div>
          <div className="space-y-1">
            <span className="text-zinc-500 block uppercase">PYROTECHNICS</span>
            <span className="text-xl sm:text-2xl font-bold text-rose-400">GANESH NIGHT REELS</span>
          </div>
          <div className="space-y-1">
            <span className="text-zinc-500 block uppercase">CAPTURE FIDELITY</span>
            <span className="text-xl sm:text-2xl font-bold text-zinc-200">RAW HIGH-SPEED BURSTS</span>
          </div>
        </div>

        {/* Featured Case Study Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
          {photographyProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>

        {/* Editorial Layout Gallery Header */}
        <div className="mt-20 pt-12 border-t border-white/8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Layers className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-mono font-bold tracking-widest text-zinc-400 uppercase">
                  Varied Magazine Grid
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white uppercase">
                EDITORIAL SPREADS ({displayedPhotos.length})
              </h2>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 no-scrollbar">
              <button
                onClick={() => setSelectedTag("ALL")}
                className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider transition-all whitespace-nowrap ${
                  selectedTag === "ALL"
                    ? "bg-white text-black font-bold shadow-lg"
                    : "bg-white/5 text-zinc-400 hover:text-white border border-white/10"
                }`}
              >
                ALL EDITORIAL (30)
              </button>
              <button
                onClick={() => setSelectedTag("MARBAT")}
                className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider transition-all whitespace-nowrap ${
                  selectedTag === "MARBAT"
                    ? "bg-amber-400 text-black font-bold shadow-lg"
                    : "bg-white/5 text-zinc-400 hover:text-white border border-white/10"
                }`}
              >
                HISTORIC MARBAT (19 WIDESCREEN)
              </button>
              <button
                onClick={() => setSelectedTag("GANESH")}
                className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider transition-all whitespace-nowrap ${
                  selectedTag === "GANESH"
                    ? "bg-rose-400 text-black font-bold shadow-lg"
                    : "bg-white/5 text-zinc-400 hover:text-white border border-white/10"
                }`}
              >
                GANESH NIGHT PYRO (11 PORTRAIT)
              </button>
            </div>
          </div>

          {/* Visually Varied Editorial Masonry Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          >
            <AnimatePresence mode="popLayout">
              {displayedPhotos.map((photo, idx) => {
                const isLandscape = photo.orientation === "landscape";
                // In mixed view, make certain landscape images span 2 columns for varied editorial rhythm
                const spanClass = 
                  selectedTag === "ALL" && (idx === 0 || idx === 11 || idx === 17)
                    ? "md:col-span-2 lg:col-span-2 aspect-[16/9]"
                    : isLandscape
                    ? "aspect-[16/10]"
                    : "aspect-[4/5]";

                return (
                  <motion.div
                    key={photo.src}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.3, delay: idx * 0.02 }}
                    onClick={() => handleOpenLightbox(idx)}
                    className={`group relative rounded-2xl overflow-hidden bg-[#0d0d14] border border-white/10 hover:border-amber-400/40 cursor-pointer transition-all duration-500 shadow-xl ${spanClass}`}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none opacity-85 group-hover:opacity-95 transition-opacity duration-300" />

                    {/* Top Badges */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10 pointer-events-none">
                      <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold tracking-widest bg-black/70 backdrop-blur-md text-white border border-white/10 flex items-center gap-1.5">
                        {isLandscape ? <Users className="w-3 h-3 text-amber-400" /> : <Flame className="w-3 h-3 text-rose-400" />}
                        {photo.tags}
                      </span>
                      <span className="text-[10px] font-mono text-zinc-400 bg-black/60 px-2 py-0.5 rounded backdrop-blur-sm border border-white/10">
                        #{String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>

                    {/* Hover Expand Icon */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="p-4 rounded-full bg-amber-500/20 backdrop-blur-md text-amber-300 border border-amber-400/30 transform scale-75 group-hover:scale-100 transition-transform duration-300">
                        <Maximize2 className="w-5 h-5" />
                      </div>
                    </div>

                    {/* Bottom Metadata */}
                    <div className="absolute bottom-4 left-4 right-4 z-10 space-y-1 pointer-events-none">
                      <h4 className="text-base font-bold text-white tracking-tight leading-snug line-clamp-2">
                        {photo.title}
                      </h4>
                      <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-400">
                        <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span className="truncate">{photo.location}</span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Photojournalism License Banner */}
        <div className="mt-24 p-8 sm:p-14 rounded-3xl bg-gradient-to-r from-amber-950/25 via-[#0e0e14] to-zinc-900 border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 shadow-2xl">
          <div className="space-y-3 max-w-xl">
            <span className="text-xs font-mono font-bold tracking-widest text-amber-400 uppercase">
              EDITORIAL LICENSING & FESTIVAL ASSIGNMENTS
            </span>
            <h3 className="text-2xl sm:text-4xl font-black tracking-tight text-white uppercase">
              DOCUMENTARY VISUAL STORYTELLING
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Available for editorial publication assignments, cultural heritage archiving, and commercial brand documentary coverage with rapid turnaround raw and graded masters.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-black text-xs font-bold tracking-widest hover:bg-zinc-200 transition-all shrink-0 shadow-[0_0_25px_rgba(255,255,255,0.25)] hover:scale-105 active:scale-95"
          >
            <span>COMMISSION DOCUMENTARY</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Touch-Enabled Lightbox */}
      <ImageLightbox
        images={photoUrls}
        captions={photoCaptions}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={setLightboxIndex}
        title={
          selectedTag === "MARBAT"
            ? "Historic Marbat Festival Photojournalism Archive"
            : selectedTag === "GANESH"
            ? "Nagpur Ganesh Utsav Pyrotechnics Archive"
            : "NEXORA Street & Cultural Photography Archive"
        }
      />
    </main>
  );
}
