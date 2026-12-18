"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Play,
  Video as VideoIcon,
  Code,
  Lock,
  Camera,
  Heart,
  Film,
  Images,
} from "lucide-react";
import type { ProjectCaseStudy } from "@/data/projects";

interface ProjectCardProps {
  project: ProjectCaseStudy;
  priority?: boolean;
  theme?: "dark" | "light";
  variant?: "default" | "featured" | "horizontal";
}

function getCategoryStyle(category: ProjectCaseStudy["category"]) {
  switch (category) {
    case "VIDEO":
      return {
        badge: "bg-[#1d4ed8] text-white border-[#1d4ed8]",
        icon: <VideoIcon className="w-3 h-3 text-white" />,
      };
    case "SHOOTS":
      return {
        badge: "bg-[#d95f2b] text-white border-[#d95f2b]",
        icon: <Film className="w-3 h-3 text-white" />,
      };
    case "WEBSITES":
    case "WEBSITE":
      return {
        badge: "bg-[#141519] text-[#faf8f4] border-[#141519]",
        icon: <Code className="w-3 h-3 text-[#faf8f4]" />,
      };
    case "PHOTOGRAPHY":
      return {
        badge: "bg-[#faf8f4] text-[#141519] border-[#141519]/15",
        icon: <Camera className="w-3 h-3 text-[#d95f2b]" />,
      };
    case "PRE-WEDDING":
      return {
        badge: "bg-[#faf8f4] text-[#141519] border-[#141519]/15",
        icon: <Heart className="w-3 h-3 text-[#d95f2b] fill-[#d95f2b]/20" />,
      };
    default:
      return {
        badge: "bg-[#141519] text-[#faf8f4] border-white/15",
        icon: <Camera className="w-3 h-3 text-[#faf8f4]" />,
      };
  }
}

export default function ProjectCard({
  project,
  priority = false,
  theme = "light",
  variant = "default",
}: ProjectCardProps) {
  const isDark = theme === "dark";
  const isFeatured = variant === "featured";
  const isHorizontal = variant === "horizontal";
  const isComingSoon = project.projectStatus === "in-production";
  const isVideo = Boolean(project.video || project.thumbnail.endsWith(".mp4"));
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const categoryStyle = getCategoryStyle(project.category);

  const handleMouseEnter = () => {
    if (isVideo && videoRef.current) {
      videoRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    if (isVideo && videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
      setIsPlaying(false);
    }
  };

  return (
    <Link href={`/work/${project.slug}`} className="block h-full cursor-pointer focus:outline-none">
      <article
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className={`group relative rounded-2xl overflow-hidden transition-all duration-500 flex ${
          isHorizontal ? "flex-col md:flex-row" : "flex-col"
        } h-full hover:-translate-y-1 ${
          isDark
            ? "bg-[#1c1e24] border border-white/10 hover:border-[#1d4ed8]"
            : "bg-white border border-[#141519]/10 hover:border-[#1d4ed8] shadow-[0_14px_40px_-22px_rgba(20,21,25,0.18)]"
        }`}
      >
        {/* Media Frame */}
        <div
          className={`relative overflow-hidden bg-[#141519] shrink-0 ${
            isHorizontal
              ? "w-full md:w-[52%] aspect-[16/10] md:aspect-auto md:min-h-[300px]"
              : isFeatured
                ? "aspect-[16/10] w-full"
                : "aspect-[16/10] w-full"
          }`}
        >
          {isVideo ? (
            <div className="relative w-full h-full bg-black">
              <video
                ref={videoRef}
                src={project.video}
                poster={project.poster || project.thumbnail}
                muted
                playsInline
                loop
                preload="none"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div
                  className={`w-12 h-12 rounded-full bg-[#141519]/80 border border-white/25 backdrop-blur-sm flex items-center justify-center text-[#faf8f4] transition-all duration-300 ${
                    isPlaying ? "opacity-0 scale-75" : "opacity-95 group-hover:scale-110 group-hover:bg-[#1d4ed8] group-hover:border-[#1d4ed8]"
                  }`}
                >
                  <Play className="w-5 h-5 fill-current translate-x-0.5" />
                </div>
              </div>
              {project.videoAspectRatio && (
                <div className="absolute bottom-3 right-3 px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[#141519]/80 backdrop-blur-sm text-[#faf8f4] border border-white/15 pointer-events-none z-10">
                  {project.videoAspectRatio === "16/9" ? "16:9 Cinema" : "9:16 Reel"}
                </div>
              )}
            </div>
          ) : (
            <Image
              src={project.thumbnail}
              alt={project.title}
              fill
              sizes={
                isFeatured || isHorizontal
                  ? "(max-width: 768px) 100vw, 60vw"
                  : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              }
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              priority={priority}
            />
          )}

          {/* Subtle Editorial Vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#141519]/45 via-transparent to-[#141519]/25 pointer-events-none" />

          {/* Distinct Category & Year Badges */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none z-10">
            <div className="flex items-center gap-1.5">
              <span
                className={`px-3 py-1 rounded-full text-[10px] font-mono font-bold tracking-[0.16em] uppercase border flex items-center gap-1.5 shadow-sm ${categoryStyle.badge}`}
              >
                {categoryStyle.icon}
                {project.category}
              </span>
              {project.videoDuration && (
                <span className="px-2.5 py-1 rounded-full text-[10px] font-mono text-[#faf8f4] bg-[#141519]/75 backdrop-blur-sm border border-white/15">
                  {project.videoDuration}
                </span>
              )}
              {project.images && project.images.length > 1 && !isVideo && (
                <span className="px-2.5 py-1 rounded-full text-[10px] font-mono text-[#faf8f4] bg-[#141519]/75 backdrop-blur-sm border border-white/15 flex items-center gap-1">
                  <Images className="w-2.5 h-2.5" />
                  {project.images.length}
                </span>
              )}
            </div>

            <span className="text-[11px] font-mono text-[#faf8f4] font-semibold bg-[#141519]/75 px-2.5 py-0.5 rounded-full backdrop-blur-sm border border-white/15">
              {project.year}
            </span>
          </div>

          {/* Coming Soon Indicator */}
          {isComingSoon && (
            <div className="absolute inset-0 bg-[#141519]/65 backdrop-blur-xs flex items-center justify-center pointer-events-none z-20">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 border border-white/25 backdrop-blur-md">
                <Lock className="w-3.5 h-3.5 text-[#faf8f4]" />
                <span className="text-xs font-mono font-bold tracking-widest text-white uppercase">
                  In Production
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Info Container */}
        <div
          className={`flex flex-col justify-between flex-grow ${
            isFeatured || isHorizontal ? "p-6 sm:p-8" : "p-6"
          }`}
        >
          <div className="space-y-2.5">
            <div className="flex items-start justify-between gap-3">
              <h3
                className={`font-display font-bold tracking-tight transition-colors ${
                  isFeatured || isHorizontal ? "text-xl sm:text-2xl" : "text-lg sm:text-xl"
                } ${
                  isDark
                    ? "text-[#faf8f4] group-hover:text-[#2563eb]"
                    : "text-[#141519] group-hover:text-[#1d4ed8]"
                }`}
              >
                {project.title}
              </h3>
              <div
                className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 ${
                  isDark
                    ? "bg-white/[0.06] border-white/15 text-[#faf8f4] group-hover:bg-[#1d4ed8] group-hover:border-[#1d4ed8]"
                    : "bg-[#f1efea] border-[#141519]/10 text-[#141519] group-hover:bg-[#1d4ed8] group-hover:text-white group-hover:border-[#1d4ed8]"
                }`}
              >
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </div>

            <p
              className={`text-[11px] font-mono tracking-[0.16em] uppercase ${
                isDark ? "text-[#d95f2b]" : "text-[#d95f2b] font-semibold"
              }`}
            >
              {project.clientType}
            </p>

            <p
              className={`text-sm leading-relaxed ${
                isFeatured || isHorizontal ? "line-clamp-3" : "line-clamp-2"
              } ${isDark ? "text-[#a6aab5]" : "text-[#555863]"}`}
            >
              {project.description}
            </p>
          </div>

          {/* Tech Stack or Services tags */}
          <div
            className={`flex flex-wrap gap-1.5 pt-4 mt-5 border-t ${
              isDark ? "border-white/10" : "border-[#141519]/[0.08]"
            }`}
          >
            {(project.techStack || project.services).slice(0, isFeatured ? 4 : 3).map((tag) => (
              <span
                key={tag}
                className={`text-[11px] font-mono px-2.5 py-0.5 rounded-md border ${
                  isDark
                    ? "text-[#faf8f4]/80 bg-white/[0.04] border-white/10"
                    : "text-[#141519]/80 bg-[#f1efea] border-[#141519]/[0.07]"
                }`}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </article>
    </Link>
  );
}
