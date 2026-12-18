"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, type ProjectCaseStudy } from "@/data/projects";
import ProjectCard from "@/components/ui/ProjectCard";
import SectionHeader from "@/components/ui/SectionHeader";

export default function WebsitesPortfolioPage() {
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

  const webProjects = projectsList.filter(
    (p) => p.category === "WEBSITES" || p.category === "WEBSITE"
  );

  return (
    <main className="min-h-screen bg-[#faf8f4] text-[#141519]">
      {/* Warm Ivory Header */}
      <section className="pt-32 pb-12 border-b border-[#141519]/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <SectionHeader
            label="Software & Web Architecture"
            number="01"
            title="WEBSITE PROJECTS & ARCHITECTURE"
            subtitle="Explore full-stack platforms, municipal GIS engines, enterprise ERP solutions, and modern responsive frontends built with Next.js, React, and Node.js."
            theme="light"
            className="mb-0"
          />
        </div>
      </section>

      {/* Soft Stone Showcase */}
      <section className="py-14 pb-20 bg-[#f1efea] border-b border-[#141519]/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          {/* Technical Highlights Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 p-6 rounded-2xl bg-white border border-[#141519]/10 text-xs font-mono">
            <div className="space-y-1">
              <span className="text-[#555863] block uppercase">TOTAL CODEBASES</span>
              <span className="font-display text-2xl font-black text-[#141519]">
                {webProjects.length} PROJECTS
              </span>
            </div>
            <div className="space-y-1">
              <span className="text-[#555863] block uppercase">FRAMEWORKS</span>
              <span className="font-display text-lg sm:text-xl font-bold text-[#1d4ed8]">
                NEXT.JS &amp; REACT 19
              </span>
            </div>
            <div className="space-y-1">
              <span className="text-[#555863] block uppercase">DATABASES</span>
              <span className="font-display text-lg sm:text-xl font-bold text-[#d95f2b]">
                SQLITE, SUPABASE, MYSQL
              </span>
            </div>
            <div className="space-y-1">
              <span className="text-[#555863] block uppercase">DEPLOYMENT STATUS</span>
              <span className="font-display text-lg sm:text-xl font-bold text-[#141519]">
                READY FOR HOSTING
              </span>
            </div>
          </div>

          {/* Asymmetrical Projects Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 sm:gap-8"
          >
            <AnimatePresence mode="popLayout">
              {webProjects.map((project, idx) => {
                let spanClass = "lg:col-span-4";
                let variant: "default" | "featured" = "default";
                if (webProjects.length >= 2 && idx === 0) {
                  spanClass = "md:col-span-2 lg:col-span-7";
                  variant = "featured";
                } else if (webProjects.length >= 2 && idx === 1) {
                  spanClass = "md:col-span-2 lg:col-span-5";
                }

                return (
                  <motion.div
                    key={project.slug}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.3, delay: idx * 0.04 }}
                    className={spanClass}
                  >
                    <ProjectCard project={project} theme="light" variant={variant} />
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Deep Charcoal Engineering Banner */}
      <section className="py-20 bg-[#141519] text-[#faf8f4]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="p-8 sm:p-12 rounded-3xl bg-[#1c1e24] border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold tracking-widest text-[#d95f2b] uppercase">
                CUSTOM DIGITAL PRODUCT ENGINEERING
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#faf8f4]">
                Looking to build high-performance web systems?
              </h3>
              <p className="text-sm text-[#a6aab5] max-w-xl">
                We design and engineer bespoke web solutions—from modern landing pages to multi-tenant dashboards with robust REST and relational data architecture.
              </p>
            </div>
            <Link
              href="/contact"
              className="editorial-btn-cobalt inline-flex items-center gap-2 px-8 py-4 rounded-full text-xs font-mono font-bold tracking-widest uppercase shrink-0"
            >
              <span>DISCUSS ARCHITECTURE</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
