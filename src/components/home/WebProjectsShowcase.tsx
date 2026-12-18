"use client";

import Link from "next/link";
import { ArrowUpRight, Cpu } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import ProjectCard from "@/components/ui/ProjectCard";
import SectionHeader from "@/components/ui/SectionHeader";
import ImageMaskReveal from "@/components/ui/ImageMaskReveal";

export default function WebProjectsShowcase() {
  const topWebProjects = PROJECTS.filter((p) => p.category === "WEBSITES").slice(0, 3);

  return (
    <section className="py-20 sm:py-28 bg-[#f1efea] text-[#141519] border-b border-[#141519]/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <SectionHeader
            label="Digital Engineering & Platforms"
            number="05"
            title="WEBSITE PROJECTS"
            subtitle="Full-stack web applications, civic intelligence dashboards, and enterprise ERP systems built with modern code."
            theme="light"
            className="mb-0"
          />

          <Link
            href="/websites"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#141519]/12 text-xs font-mono font-bold tracking-[0.16em] text-[#141519] hover:border-[#1d4ed8] hover:text-[#1d4ed8] transition-colors uppercase shrink-0"
          >
            <span>VIEW ALL WEBSITES (5)</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Asymmetrical Architectural Grid: 7 + 5 top, 12 horizontal bottom */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          {topWebProjects[0] && (
            <ImageMaskReveal className="lg:col-span-7">
              <ProjectCard project={topWebProjects[0]} theme="light" variant="featured" />
            </ImageMaskReveal>
          )}
          {topWebProjects[1] && (
            <ImageMaskReveal className="lg:col-span-5" delay={0.06}>
              <ProjectCard project={topWebProjects[1]} theme="light" />
            </ImageMaskReveal>
          )}
          {topWebProjects[2] && (
            <ImageMaskReveal className="lg:col-span-12" delay={0.1}>
              <ProjectCard project={topWebProjects[2]} theme="light" variant="horizontal" />
            </ImageMaskReveal>
          )}
        </div>

        {/* Tech Stack Banner */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 p-6 rounded-2xl bg-white border border-[#141519]/10">
          <div className="flex items-center gap-3 text-xs font-mono text-[#555863]">
            <Cpu className="w-4 h-4 text-[#1d4ed8] shrink-0" />
            <span>FULL ARCHITECTURE DOCUMENTATION &amp; DELIVERABLES FOR EACH CODEBASE</span>
          </div>
          <Link
            href="/websites"
            className="editorial-btn-cobalt inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-mono font-bold tracking-widest uppercase whitespace-nowrap"
          >
            <span>VIEW TECH SPECS</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
