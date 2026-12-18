"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Video as VideoIcon, 
  Film, 
  Play, 
  ArrowUpRight, 
  Volume2, 
  Search, 
  SlidersHorizontal,
  Sparkles,
  Layers,
  Wand2,
  Headphones
} from "lucide-react";
import { PROJECTS, type ProjectCaseStudy } from "@/data/projects";
import ProjectCard from "@/components/ui/ProjectCard";
import SectionHeader from "@/components/ui/SectionHeader";
import FeaturedVideoShowcase from "@/components/video/FeaturedVideoShowcase";

type FilterTab = "ALL" | "REELS" | "SHOOTS" | "WIDESCREEN" | "VERTICAL";

export default function VideoPortfolioPage() {
  const [activeTab, setActiveTab] = useState<FilterTab>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [projectsList, setProjectsList] = useState<ProjectCaseStudy[]>(
    PROJECTS.filter((p) => p.isPublished !== false)
  );

  useEffect(() => {
    fetch("/api/projects")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data?.projects)) {
          setProjectsList(data.projects);
        }
      })
      .catch((err) => console.warn("Failed to load dynamic projects:", err));
  }, []);

  const allVideoWork = useMemo(() => {
    return projectsList.filter(
      (p) => p.category === "VIDEO" || p.category === "SHOOTS"
    );
  }, [projectsList]);

  const videoEdits = useMemo(() => {
    return allVideoWork.filter((p) => p.category === "VIDEO");
  }, [allVideoWork]);

  const productionShoots = useMemo(() => {
    return allVideoWork.filter((p) => p.category === "SHOOTS");
  }, [allVideoWork]);

  const widescreenVideos = useMemo(() => {
    return allVideoWork.filter((p) => p.videoAspectRatio === "16/9");
  }, [allVideoWork]);

  const verticalVideos = useMemo(() => {
    return allVideoWork.filter((p) => p.videoAspectRatio === "9/16");
  }, [allVideoWork]);

  // Curate 4 top featured projects representing diverse formats & styles
  const featuredProjects = useMemo(() => {
    const featuredSlugs = [
      "heritage-culture-capture-reel-03",   // 16:9 Extended live shoot (Production Shoot 03 Showreel)
      "ambient-horizon-scenic-mood",        // 16:9 Widescreen video
      "short-escape-travel-reel",           // 9:16 Dynamic travel reel
      "august-diaries-golden-hour",          // 9:16 Emotive portrait
    ];

    const curated = featuredSlugs
      .map((slug) => allVideoWork.find((p) => p.slug === slug))
      .filter((p): p is ProjectCaseStudy => Boolean(p));

    // Fallback if any slug not found
    return curated.length > 0 ? curated : allVideoWork.slice(0, 4);
  }, [allVideoWork]);

  // Filtered projects for the interactive grid
  const filteredProjects = useMemo(() => {
    let list: ProjectCaseStudy[] = [];

    switch (activeTab) {
      case "REELS":
        list = videoEdits;
        break;
      case "SHOOTS":
        list = productionShoots;
        break;
      case "WIDESCREEN":
        list = widescreenVideos;
        break;
      case "VERTICAL":
        list = verticalVideos;
        break;
      case "ALL":
      default:
        list = allVideoWork;
        break;
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.clientType.toLowerCase().includes(q) ||
          p.services.some((s) => s.toLowerCase().includes(q))
      );
    }

    return list;
  }, [activeTab, searchQuery, allVideoWork, videoEdits, productionShoots, widescreenVideos, verticalVideos]);

  return (
    <main className="min-h-screen bg-[#141519] pt-32 pb-24 text-[#faf8f4]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Top Header */}
        <SectionHeader
          label="Cinema & Motion Editorial"
          number="01"
          title="CINEMATIC VIDEO SHOWCASE"
          subtitle="Explore vertical social edits, widescreen cinematic narratives, and on-location production shoots filmed with rhythm-synced sound design and master color grading."
        />

        {/* 1. Large Featured Video Showcase Section */}
        <FeaturedVideoShowcase featuredProjects={featuredProjects} />

        {/* 2. Filter Bar & Search Controls */}
        <div className="mt-16 mb-8 pt-8 border-t border-white/10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-white/8">
            {/* Filter Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 no-scrollbar">
              <button
                onClick={() => setActiveTab("ALL")}
                className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider transition-all whitespace-nowrap ${
                  activeTab === "ALL"
                    ? "bg-white text-black font-bold"
                    : "bg-white/5 text-zinc-400 hover:text-white border border-white/10"
                }`}
              >
                ALL VIDEO WORK ({allVideoWork.length})
              </button>
              <button
                onClick={() => setActiveTab("REELS")}
                className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider transition-all whitespace-nowrap ${
                  activeTab === "REELS"
                    ? "bg-white text-black font-bold"
                    : "bg-white/5 text-zinc-400 hover:text-white border border-white/10"
                }`}
              >
                EDITED REELS ({videoEdits.length})
              </button>
              <button
                onClick={() => setActiveTab("SHOOTS")}
                className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider transition-all whitespace-nowrap ${
                  activeTab === "SHOOTS"
                    ? "bg-white text-black font-bold"
                    : "bg-white/5 text-zinc-400 hover:text-white border border-white/10"
                }`}
              >
                PRODUCTION SHOOTS ({productionShoots.length})
              </button>
              <button
                onClick={() => setActiveTab("WIDESCREEN")}
                className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider transition-all whitespace-nowrap ${
                  activeTab === "WIDESCREEN"
                    ? "bg-white text-black font-bold"
                    : "bg-white/5 text-zinc-400 hover:text-white border border-white/10"
                }`}
              >
                16:9 WIDESCREEN ({widescreenVideos.length})
              </button>
              <button
                onClick={() => setActiveTab("VERTICAL")}
                className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider transition-all whitespace-nowrap ${
                  activeTab === "VERTICAL"
                    ? "bg-white text-black font-bold"
                    : "bg-white/5 text-zinc-400 hover:text-white border border-white/10"
                }`}
              >
                9:16 VERTICAL ({verticalVideos.length})
              </button>
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search videos, gear, tags..."
                className="w-full pl-10 pr-4 py-2 rounded-full bg-[#121218] border border-white/10 text-xs font-mono text-white placeholder-zinc-500 focus:outline-none focus:border-cyan-400 transition-colors"
              />
            </div>
          </div>

          {/* Audio hint banner */}
          <div className="mt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] font-mono text-zinc-400 bg-white/[0.02] px-4 py-2.5 rounded-xl border border-white/5">
            <div className="flex items-center gap-2">
              <Volume2 className="w-3.5 h-3.5 text-cyan-400" />
              <span>MUTED PREVIEWS ON HOVER • CLICK ANY PROJECT FOR FULL MASTER AUDIO PLAYBACK</span>
            </div>
            <span className="text-zinc-500 hidden sm:inline-block">
              SHOWING {filteredProjects.length} OF {allVideoWork.length} MASTER ROLLS
            </span>
          </div>
        </div>

        {/* 3. Interactive Video Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: idx * 0.03 }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="py-20 text-center space-y-3">
            <Film className="w-10 h-10 text-zinc-600 mx-auto" />
            <h3 className="text-lg font-bold text-white">No video projects match your search</h3>
            <p className="text-xs font-mono text-zinc-400">
              Try clearing the search query or selecting &quot;ALL VIDEO WORK&quot;.
            </p>
            <button
              onClick={() => {
                setActiveTab("ALL");
                setSearchQuery("");
              }}
              className="mt-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-mono text-white"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* 4. Cinematic Technical Standards Matrix */}
        <div className="mt-24 pt-16 border-t border-white/10">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
            <span className="text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase">
              // PRODUCTION STANDARDS
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              ENGINEERED FOR CINEMATIC EXCELLENCE
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Every video project delivered by NEXORA STUDIO undergoes our rigorous four-stage cinema post-production workflow.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-[#0b0b10] border border-white/8 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-950/40 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                <Film className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-white tracking-tight">OPTICAL BITRATE</h4>
              <p className="text-xs text-zinc-400 leading-relaxed font-mono">
                Uncompressed camera RAW and ProRes capture with zero digital artifacting or harsh compression banding.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0b0b10] border border-white/8 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-950/40 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                <Wand2 className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-white tracking-tight">ACES COLOR GRADING</h4>
              <p className="text-xs text-zinc-400 leading-relaxed font-mono">
                Master color grading in DaVinci Resolve Studio utilizing calibrated film emulation and natural skin-tone protection.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0b0b10] border border-white/8 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-950/40 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <Headphones className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-white tracking-tight">DYNAMIC SOUND FOLEY</h4>
              <p className="text-xs text-zinc-400 leading-relaxed font-mono">
                Multi-layer sound design syncing transient impacts, ambient stereo field textures, and low-end cinematic weight.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0b0b10] border border-white/8 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-950/40 border border-amber-500/20 flex items-center justify-center text-amber-400">
                <Layers className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-white tracking-tight">MULTI-RATIO DELIVERY</h4>
              <p className="text-xs text-zinc-400 leading-relaxed font-mono">
                Master files rendered in dual formats: 9:16 high-retention vertical for mobile feeds and 16:9 theatrical widescreen.
              </p>
            </div>
          </div>
        </div>

        {/* 5. Commercial Inquiries & Showreel Banner */}
        <div className="mt-20 p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#0c0c14] to-[#070709] border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 shadow-2xl relative overflow-hidden">
          <div className="absolute right-0 top-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-3 relative z-10">
            <span className="text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase">
              COMMERCIAL INQUIRIES & REEL EDITING
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Need video edits that captivate and convert?
            </h3>
            <p className="text-sm text-zinc-400 max-w-xl leading-relaxed">
              From vertical speed-ramped reels for brand growth to multicam documentary coverage, NEXORA handles shooting, rhythm pacing, sound design, and color grading.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white hover:bg-zinc-200 text-black text-xs font-bold font-mono tracking-widest transition-all shrink-0 shadow-xl relative z-10"
          >
            <span>COMMISSION A VIDEO</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </main>
  );
}
