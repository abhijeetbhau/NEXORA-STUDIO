"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Film, 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Maximize2, 
  ArrowUpRight, 
  Video as VideoIcon, 
  Camera, 
  Sliders, 
  Layers,
  Sparkles
} from "lucide-react";
import { PROJECTS } from "@/data/projects";
import ProjectCard from "@/components/ui/ProjectCard";
import SectionHeader from "@/components/ui/SectionHeader";

const PRODUCTION_SHOOT_DATA = [
  {
    title: "Cinematic Field Production — Reel 01",
    slug: "cinematic-field-production-reel-01",
    video: "/shoots/production-shoot-01.mp4",
    poster: "/shoots/posters/production-shoot-01.jpg",
    duration: "00:21",
    aspect: "9/16",
    gear: "Gimbal Stabilized • Fast Prime Glass",
    location: "Natural Outdoor Terrain",
    lighting: "Directional Afternoon Sunlight",
    description: "Raw on-location camera footage demonstrating fluid gimbal movement, rapid focal rack transitions, and crisp textural clarity under natural ambient illumination.",
  },
  {
    title: "Atmospheric Motion Capture — Reel 02",
    slug: "atmospheric-motion-capture-reel-02",
    video: "/shoots/production-shoot-02.mp4",
    poster: "/shoots/posters/production-shoot-02.jpg",
    duration: "00:32",
    aspect: "9/16",
    gear: "Handheld Cinema Rig • Locked Shutter Angle",
    location: "Commercial Set Stage",
    lighting: "Controlled Contrast Rim Lighting",
    description: "High-definition production sequence emphasizing deliberate camera pan-and-tilt cadences, highlight roll-off across skin tones, and zero digital compression noise.",
  },
  {
    title: "Heritage Culture Capture — Reel 03",
    slug: "heritage-culture-capture-reel-03",
    video: "/shoots/production-shoot-03.mp4",
    poster: "/shoots/posters/production-shoot-03.jpg",
    duration: "00:58",
    aspect: "16/9",
    gear: "Documentary Telephoto • Spatial Field Mic",
    location: "Sacred Heritage Corridor",
    lighting: "Mixed Twilight & Golden Hour",
    description: "Extended continuous widescreen production take capturing cultural procession proceedings, authentic ambient field audio, and uncompressed shadow detail across stone architecture.",
  },
  {
    title: "Devotional Atmosphere — Reel 04",
    slug: "devotional-atmosphere-reel-04",
    video: "/shoots/production-shoot-04.mp4",
    poster: "/shoots/posters/production-shoot-04.jpg",
    duration: "00:35",
    aspect: "9/16",
    gear: "Wide Aperture Prime • Optical Bokeh",
    location: "Sanctum Altar Courtyard",
    lighting: "Warm Incandescent & Diya Glow",
    description: "Atmospheric on-location take capturing incense plume dispersion, warm candle radiance, and deep acoustic resonance inside temple sanctum courtyards.",
  },
];

export default function ShootsProductionPage() {
  const [activeVideo, setActiveVideo] = useState<number | null>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const handleTogglePlay = (idx: number) => {
    const video = videoRefs.current[idx];
    if (!video) return;

    if (video.paused) {
      // Pause others
      videoRefs.current.forEach((v, i) => {
        if (v && i !== idx) v.pause();
      });
      video.play();
      setActiveVideo(idx);
    } else {
      video.pause();
      setActiveVideo(null);
    }
  };

  const shootProjects = PROJECTS.filter((p) => p.category === "SHOOTS");

  return (
    <main className="min-h-screen bg-[#141519] pt-32 pb-24 text-[#faf8f4]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Header Ribbon & Headline */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/30 border border-emerald-500/20 text-emerald-300 text-xs font-mono tracking-widest uppercase">
            <Film className="w-3.5 h-3.5 text-emerald-400" />
            <span>NEXORA PRODUCTION SHOOTS & FIELD CINEMA</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight uppercase leading-[0.95]">
            ON-LOCATION SHOOTS & <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-200 via-zinc-100 to-cyan-200">
              PRODUCTION FOOTAGE
            </span>
          </h1>

          <p className="text-base sm:text-xl text-zinc-300 max-w-3xl leading-relaxed">
            Raw production camera takes, field sound synchronization, and behind-the-scenes cinematography captured on-set across commercial campaigns, cultural documentaries, and private commissions.
          </p>
        </div>

        {/* Technical Capabilities Ribbon */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-12 p-6 rounded-2xl bg-[#0b0b10] border border-white/8 text-xs font-mono">
          <div className="space-y-1">
            <span className="text-zinc-500 block uppercase">PRODUCTION TAKES</span>
            <span className="text-xl sm:text-2xl font-bold text-white">4 MASTER ROLLS</span>
          </div>
          <div className="space-y-1">
            <span className="text-zinc-500 block uppercase">TOTAL RAW VOLUME</span>
            <span className="text-xl sm:text-2xl font-bold text-emerald-400">34.5+ MB MASTER DATA</span>
          </div>
          <div className="space-y-1">
            <span className="text-zinc-500 block uppercase">AUDIO RIG</span>
            <span className="text-xl sm:text-2xl font-bold text-cyan-400">SYNC FIELD AUDIO BED</span>
          </div>
          <div className="space-y-1">
            <span className="text-zinc-500 block uppercase">OPTICAL DELIVERY</span>
            <span className="text-xl sm:text-2xl font-bold text-zinc-200">9:16 VERTICAL MASTERS</span>
          </div>
        </div>

        {/* Interactive Production Player Grid */}
        <div className="my-16">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/8">
            <div className="flex items-center gap-2">
              <Camera className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-mono font-bold tracking-widest text-zinc-300 uppercase">
                Active Production Video Players
              </span>
            </div>
            <div className="text-[11px] font-mono text-zinc-400 flex items-center gap-1.5">
              <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>FULL AUDIO & PLAYBACK CONTROLS ENABLED IN EACH PLAYER</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {PRODUCTION_SHOOT_DATA.map((shoot, idx) => {
              const isPlaying = activeVideo === idx;

              return (
                <div
                  key={shoot.slug}
                  className="group rounded-3xl overflow-hidden bg-[#0d0d14] border border-white/10 hover:border-emerald-500/30 transition-all duration-500 flex flex-col shadow-2xl"
                >
                  {/* Video Stage Container */}
                  <div className={`relative w-full bg-black flex items-center justify-center overflow-hidden ${
                    shoot.aspect === "16/9" ? "aspect-[16/9]" : "aspect-[9/14] sm:aspect-[9/12]"
                  }`}>
                    <video
                      ref={(el) => { videoRefs.current[idx] = el; }}
                      src={shoot.video}
                      poster={shoot.poster}
                      controls
                      playsInline
                      preload="metadata"
                      onPlay={() => setActiveVideo(idx)}
                      onPause={() => { if (activeVideo === idx) setActiveVideo(null); }}
                      className="w-full h-full object-contain bg-black"
                    />

                    {/* Top Overlay Badge */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10 pointer-events-none">
                      <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold tracking-widest bg-black/70 backdrop-blur-md text-emerald-400 border border-emerald-500/30">
                        ROLL #{String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-mono text-zinc-300 bg-black/70 backdrop-blur-md border border-white/10">
                        {shoot.duration} • {shoot.aspect === "16/9" ? "16:9" : "9:16"}
                      </span>
                    </div>
                  </div>

                  {/* Production Meta Container */}
                  <div className="p-6 sm:p-8 flex flex-col justify-between flex-grow space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                          {shoot.title}
                        </h3>
                        <Link
                          href={`/work/${shoot.slug}`}
                          className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition-colors shrink-0"
                          title="Open Case Study"
                        >
                          <ArrowUpRight className="w-4 h-4" />
                        </Link>
                      </div>

                      <p className="text-sm text-zinc-400 leading-relaxed">
                        {shoot.description}
                      </p>
                    </div>

                    {/* Camera Specs Pills */}
                    <div className="pt-4 border-t border-white/8 space-y-2 text-xs font-mono">
                      <div className="flex items-center justify-between text-zinc-400">
                        <span className="text-zinc-500">CAMERA RIG:</span>
                        <span className="text-zinc-200">{shoot.gear}</span>
                      </div>
                      <div className="flex items-center justify-between text-zinc-400">
                        <span className="text-zinc-500">LOCATION:</span>
                        <span className="text-zinc-200">{shoot.location}</span>
                      </div>
                      <div className="flex items-center justify-between text-zinc-400">
                        <span className="text-zinc-500">LIGHTING PROFILE:</span>
                        <span className="text-emerald-400">{shoot.lighting}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Commercial Production Booking CTA */}
        <div className="mt-24 p-8 sm:p-14 rounded-3xl bg-gradient-to-r from-emerald-950/25 via-[#0e0e14] to-zinc-900 border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 shadow-2xl">
          <div className="space-y-3 max-w-xl">
            <span className="text-xs font-mono font-bold tracking-widest text-emerald-400 uppercase">
              FIELD PRODUCTION & MULTI-CAM CREW
            </span>
            <h3 className="text-2xl sm:text-4xl font-black tracking-tight text-white uppercase">
              COMMISSION AN ON-LOCATION PRODUCTION SHOOT
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              We provide full on-set cinematography crew, high-speed camera tracking, low-light night setups, field audio engineering, and cinema finishing.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-black text-xs font-bold tracking-widest hover:bg-zinc-200 transition-all shrink-0 shadow-[0_0_25px_rgba(255,255,255,0.25)] hover:scale-105 active:scale-95"
          >
            <span>DISCUSS PRODUCTION</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </main>
  );
}
