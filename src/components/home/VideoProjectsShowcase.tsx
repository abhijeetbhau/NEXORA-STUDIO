"use client";

import Link from "next/link";
import { ArrowUpRight, Volume2 } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import ProjectCard from "@/components/ui/ProjectCard";
import SectionHeader from "@/components/ui/SectionHeader";
import ImageMaskReveal from "@/components/ui/ImageMaskReveal";

export default function VideoProjectsShowcase() {
  const topVideoProjects = PROJECTS.filter((p) => p.category === "VIDEO").slice(0, 3);

  return (
    <section className="py-20 sm:py-28 bg-white text-[#141519] border-b border-[#141519]/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <SectionHeader
            label="Motion & Sound Design"
            number="04"
            title="VIDEO PROJECTS"
            subtitle="Vertical cinematic edits, travel reels, and widescreen narratives driven by rhythm-synced sound design."
            theme="light"
            className="mb-0"
          />

          <Link
            href="/video"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#faf8f4] border border-[#141519]/12 text-xs font-mono font-bold tracking-[0.16em] text-[#141519] hover:border-[#1d4ed8] hover:text-[#1d4ed8] transition-colors uppercase shrink-0"
          >
            <span>VIEW ALL VIDEOS (10)</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Asymmetrical Video Showcase: Lead Featured + 2 Secondary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          {topVideoProjects[0] && (
            <ImageMaskReveal className="lg:col-span-7">
              <ProjectCard project={topVideoProjects[0]} theme="light" variant="featured" />
            </ImageMaskReveal>
          )}

          <div className="lg:col-span-5 flex flex-col gap-6 sm:gap-8">
            {topVideoProjects.slice(1, 3).map((project, idx) => (
              <ImageMaskReveal key={project.slug} delay={(idx + 1) * 0.06} className="flex-1">
                <ProjectCard project={project} theme="light" />
              </ImageMaskReveal>
            ))}
          </div>
        </div>

        {/* Audio notice & CTA */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 p-6 rounded-2xl bg-[#f1efea] border border-[#141519]/10">
          <div className="flex items-center gap-3 text-xs font-mono text-[#555863]">
            <Volume2 className="w-4 h-4 text-[#1d4ed8] shrink-0" />
            <span>HOVER FOR LOOPED VIDEO PREVIEW • CLICK ANY PROJECT FOR FULL AUDIO MASTER</span>
          </div>
          <Link
            href="/video"
            className="editorial-btn-charcoal inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-mono font-bold tracking-widest uppercase whitespace-nowrap"
          >
            <span>EXPLORE VIDEO ARCHIVE</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
