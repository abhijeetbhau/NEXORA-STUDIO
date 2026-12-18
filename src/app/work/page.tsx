"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";
import {
  PROJECTS,
  CATEGORIES,
  type ProjectCategory,
  type ProjectCaseStudy,
} from "@/data/projects";
import ProjectCard from "@/components/ui/ProjectCard";
import SectionHeader from "@/components/ui/SectionHeader";

export default function WorkArchivePage() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("ALL");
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

  const filteredProjects = projectsList.filter((p) => {
    const matchesCategory = activeCategory === "ALL" || p.category === activeCategory;
    const matchesSearch =
      searchQuery === "" ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.clientType.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.services.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-[#faf8f4] text-[#141519]">
      {/* Warm Ivory Header */}
      <section className="pt-32 pb-10 border-b border-[#141519]/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <SectionHeader
            label="Portfolio & Case Studies"
            number="01"
            title="SELECTED WORK"
            subtitle="Explore our complete collection of digital products, cinema edits, commercial photography series, and event recaps."
            theme="light"
            className="mb-0"
          />
        </div>
      </section>

      {/* Soft Stone Portfolio Grid */}
      <section className="py-12 sm:py-16 pb-24 bg-[#f1efea]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          {/* Filter Controls Bar */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-6 mb-10 pb-8 border-b border-[#141519]/10">
            {/* Category tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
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
                        layoutId="work-page-pill"
                        className="absolute inset-0 rounded-full bg-[#1d4ed8]"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>

            {/* Search box */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-[#555863] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects or skills..."
                className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-[#141519]/12 text-xs font-mono text-[#141519] placeholder-[#555863]/70 focus:outline-none focus:border-[#1d4ed8] transition-colors"
              />
            </div>
          </div>

          {/* Asymmetrical Projects Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 sm:gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => {
                let spanClass = "lg:col-span-4";
                let variant: "default" | "featured" = "default";
                if (filteredProjects.length >= 2 && idx === 0) {
                  spanClass = "md:col-span-2 lg:col-span-7";
                  variant = "featured";
                } else if (filteredProjects.length >= 2 && idx === 1) {
                  spanClass = "md:col-span-2 lg:col-span-5";
                }

                return (
                  <motion.div
                    key={project.slug}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.25) }}
                    className={spanClass}
                  >
                    <ProjectCard project={project} theme="light" variant={variant} />
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20 border border-[#141519]/10 rounded-2xl bg-white space-y-3">
              <p className="text-base font-mono text-[#555863]">
                No projects found matching your criteria.
              </p>
              <button
                onClick={() => {
                  setActiveCategory("ALL");
                  setSearchQuery("");
                }}
                className="text-xs font-mono font-bold tracking-wider text-[#1d4ed8] underline hover:text-[#141519] cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
