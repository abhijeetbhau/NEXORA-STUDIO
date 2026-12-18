"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Play, 
  ArrowUpRight, 
  Sparkles, 
  Film, 
  Camera, 
  Sliders, 
  Volume2, 
  Clock, 
  Maximize2 
} from "lucide-react";
import type { ProjectCaseStudy } from "@/data/projects";
import CinematicVideoPlayer from "./CinematicVideoPlayer";

interface FeaturedVideoShowcaseProps {
  featuredProjects: ProjectCaseStudy[];
}

export default function FeaturedVideoShowcase({ featuredProjects }: FeaturedVideoShowcaseProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  if (!featuredProjects || featuredProjects.length === 0) return null;

  const activeProject = featuredProjects[selectedIndex] || featuredProjects[0];

  return (
    <section className="relative my-8 sm:my-12">
      {/* Decorative ambient backdrop */}
      <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-3/4 h-96 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main Theater Container */}
      <div className="relative rounded-3xl overflow-hidden bg-[#0c0c12] border border-white/10 p-4 sm:p-8 lg:p-10 shadow-[0_25px_70px_rgba(0,0,0,0.9)]">
        {/* Top Tag & Header info */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-white/8">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase">
              FEATURED CINEMA MASTER
            </span>
            <span className="text-xs font-mono text-zinc-500">
              {"// 0" + (selectedIndex + 1) + " OF 0" + featuredProjects.length}
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
            <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-300">
              {activeProject.videoAspectRatio === "16/9" ? "16:9 WIDESCREEN" : "9:16 VERTICAL 4K"}
            </span>
            <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-cyan-400">
              {activeProject.videoDuration || "MASTER CUT"}
            </span>
          </div>
        </div>

        {/* Video Player Display */}
        <div className="relative mb-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.slug}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
            >
              <CinematicVideoPlayer
                videoSrc={activeProject.video!}
                poster={activeProject.poster || activeProject.thumbnail}
                title={activeProject.title}
                category={activeProject.category}
                aspectRatio={activeProject.videoAspectRatio}
                duration={activeProject.videoDuration}
                resolution={activeProject.videoResolution}
                fps={activeProject.videoFps}
                autoPlay={false}
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Info & Project Narrative Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start pt-2">
          {/* Left: Title & Overview (8 cols) */}
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-3 py-1 rounded-full text-[11px] font-mono font-bold tracking-widest bg-cyan-950/40 text-cyan-300 border border-cyan-500/30 uppercase">
                {activeProject.category} EDITORIAL
              </span>
              <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
                {activeProject.clientType}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white leading-tight">
              {activeProject.title}
            </h2>

            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-3xl">
              {activeProject.overview || activeProject.description}
            </p>

            {/* Services & Pipeline Tags */}
            <div className="flex flex-wrap gap-2 pt-2">
              {activeProject.services.map((srv) => (
                <span
                  key={srv}
                  className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-zinc-400"
                >
                  {srv}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Technical Specs & Case Study CTA (4 cols) */}
          <div className="lg:col-span-4 p-5 sm:p-6 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4 flex flex-col justify-between">
            <div className="space-y-3 text-xs font-mono">
              <div className="flex items-center justify-between pb-2 border-b border-white/5">
                <span className="text-zinc-500">TIMELINE DURATION</span>
                <span className="text-white font-bold">{activeProject.videoDuration}</span>
              </div>
              <div className="flex items-center justify-between pb-2 border-b border-white/5">
                <span className="text-zinc-500">OPTICAL CANVAS</span>
                <span className="text-white font-bold">
                  {activeProject.videoAspectRatio === "16/9" ? "16:9 Cinematic" : "9:16 Social Reel"}
                </span>
              </div>
              <div className="flex items-center justify-between pb-2 border-b border-white/5">
                <span className="text-zinc-500">SOUND ARCHITECTURE</span>
                <span className="text-cyan-400 font-bold">Master Foley & Sync</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-zinc-500">PRODUCTION STATUS</span>
                <span className="text-emerald-400 font-bold uppercase">Archived Master</span>
              </div>
            </div>

            <Link
              href={`/work/${activeProject.slug}`}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-white hover:bg-zinc-200 text-black text-xs font-bold font-mono tracking-widest transition-all duration-300 shadow-lg group/link"
            >
              <span>VIEW FULL CASE STUDY</span>
              <ArrowUpRight className="w-4 h-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Featured Video Selector Ribbon */}
        <div className="mt-10 pt-8 border-t border-white/10">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-mono tracking-widest text-zinc-400 uppercase font-semibold">
              SELECT FEATURED CINEMATIC WORK
            </span>
            <span className="text-xs font-mono text-zinc-500 hidden sm:inline-block">
              CLICK TO SWITCH THEATER SCREEN
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {featuredProjects.map((p, idx) => {
              const isActive = idx === selectedIndex;
              return (
                <button
                  key={p.slug}
                  onClick={() => setSelectedIndex(idx)}
                  className={`group/thumb text-left p-2.5 rounded-xl border transition-all duration-300 relative flex flex-col gap-2 ${
                    isActive
                      ? "bg-white/10 border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.25)]"
                      : "bg-white/[0.02] border-white/10 hover:border-white/30 hover:bg-white/[0.05]"
                  }`}
                >
                  {/* Thumbnail Container */}
                  <div className="relative aspect-[16/10] w-full rounded-lg overflow-hidden bg-black">
                    <Image
                      src={p.poster || p.thumbnail}
                      alt={p.title}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover group-hover/thumb:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/30" />
                    
                    {/* Play Badge */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center backdrop-blur-md transition-all ${
                        isActive ? "bg-cyan-500 text-black scale-110" : "bg-black/60 text-white"
                      }`}>
                        <Play className="w-3 h-3 fill-current translate-x-0.5" />
                      </div>
                    </div>

                    {/* Duration badge */}
                    {p.videoDuration && (
                      <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded text-[9px] font-mono bg-black/80 text-white">
                        {p.videoDuration}
                      </span>
                    )}
                  </div>

                  {/* Title & Category */}
                  <div className="overflow-hidden">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 block truncate">
                      {p.category} // {p.videoAspectRatio}
                    </span>
                    <h4 className="text-xs font-bold text-white truncate group-hover/thumb:text-cyan-200 transition-colors">
                      {p.title}
                    </h4>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
