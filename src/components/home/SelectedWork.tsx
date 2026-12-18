"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  PROJECTS,
  CATEGORIES,
  type ProjectCategory,
  type ProjectCaseStudy,
} from "@/data/projects";
import ProjectCard from "@/components/ui/ProjectCard";
import SectionHeader from "@/components/ui/SectionHeader";
import ImageMaskReveal from "@/components/ui/ImageMaskReveal";

export default function SelectedWork() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("ALL");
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

  const filteredProjects = projectsList.filter((p) => {
    if (activeCategory === "ALL") return p.featured;
    return p.category === activeCategory;
  });

  return (
    <section
      id="work"
      className="py-20 sm:py-28 bg-[#f1efea] text-[#141519] border-b border-[#141519]/10"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-10">
          <SectionHeader
            label="Selected Portfolio"
            number="02"
            title="SELECTED WORK"
            subtitle="Curated projects spanning cinema edits, heritage pre-weddings, cultural documentary, and engineered web platforms."
            theme="light"
            className="mb-0"
          />

          <Link
            href="/work"
            className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#141519]/12 text-xs font-mono font-bold tracking-[0.16em] text-[#141519] hover:border-[#1d4ed8] hover:text-[#1d4ed8] transition-colors uppercase shrink-0"
          >
            <span>VIEW ALL ARCHIVE</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`relative px-4 py-2 rounded-full text-xs font-mono tracking-[0.16em] uppercase transition-colors duration-200 whitespace-nowrap focus:outline-none cursor-pointer ${
                  isActive
                    ? "text-white font-bold"
                    : "text-[#555863] hover:text-[#141519] bg-white border border-[#141519]/10 hover:border-[#141519]/30"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="active-work-pill"
                    className="absolute inset-0 rounded-full bg-[#1d4ed8]"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Asymmetrical Editorial Portfolio Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 sm:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              // Asymmetrical composition:
              // Row 1: 7 cols (featured) + 5 cols
              // Subsequent rows: 4 cols each (3-up), or 6 cols if only 2 items
              let spanClass = "lg:col-span-4";
              let variant: "default" | "featured" = "default";

              if (filteredProjects.length >= 2) {
                if (idx === 0) {
                  spanClass = "md:col-span-2 lg:col-span-7";
                  variant = "featured";
                } else if (idx === 1) {
                  spanClass = "md:col-span-2 lg:col-span-5";
                }
              } else {
                spanClass = "md:col-span-2 lg:col-span-12";
                variant = "featured";
              }

              return (
                <motion.div
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.25) }}
                  className={spanClass}
                >
                  <ImageMaskReveal className="h-full" delay={Math.min(idx * 0.05, 0.2)}>
                    <ProjectCard project={project} theme="light" variant={variant} />
                  </ImageMaskReveal>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Mobile View All link */}
        <div className="mt-12 text-center md:hidden">
          <Link
            href="/work"
            className="editorial-btn-cobalt inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs font-mono font-bold tracking-widest uppercase"
          >
            <span>VIEW FULL ARCHIVE ({projectsList.length})</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
