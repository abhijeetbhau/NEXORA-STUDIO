"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { TEAM } from "@/data/team";
import RevealSection from "@/components/ui/RevealSection";
import ImageMaskReveal from "@/components/ui/ImageMaskReveal";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-20 sm:py-28 bg-[#faf8f4] text-[#141519] border-b border-[#141519]/10"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Asymmetrical Studio Philosophy Narrative */}
        <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start pb-16 sm:pb-20 border-b border-[#141519]/10">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3 text-[11px] font-mono tracking-[0.26em] text-[#555863] uppercase">
              <span className="font-bold text-[#1d4ed8]">07 —</span>
              <span className="text-[#141519] font-semibold">About &amp; Team</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-black tracking-[-0.025em] text-[#141519] uppercase leading-[1.0]">
              THREE PEOPLE. <br />
              DIFFERENT SKILLS. <br />
              <span className="text-[#1d4ed8]">ONE STUDIO</span>
              <span className="text-[#d95f2b]">.</span>
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-6 text-lg leading-relaxed">
            <p className="text-[#141519] font-semibold text-xl sm:text-2xl leading-relaxed">
              NEXORA STUDIO is a creative studio combining technology, visual storytelling, production and event execution to help ideas become real experiences.
            </p>
            <p className="text-sm sm:text-base text-[#555863] leading-relaxed">
              We started Nexora because modern brands and creators should not have to juggle four disconnected agencies for their website, their video content, their photography, and their live events. By unifying digital engineering with cinema-grade visual production under a compact, hands-on team, every detail stays sharp, coherent, and true to the original vision.
            </p>

            <div className="pt-2 flex flex-wrap gap-3 text-xs font-mono text-[#141519]">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#141519]/10">
                <span className="w-2 h-2 rounded-full bg-[#1d4ed8]" />
                <span>IN-HOUSE DIGITAL ENGINEERING</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#141519]/10">
                <span className="w-2 h-2 rounded-full bg-[#d95f2b]" />
                <span>CINEMA VIDEO PIPELINE</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#141519]/10">
                <span className="w-2 h-2 rounded-full bg-[#141519]" />
                <span>END-TO-END EVENT EXECUTION</span>
              </div>
            </div>
          </div>
        </RevealSection>

        {/* Studio Team Grid */}
        <div className="pt-16 sm:pt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-[11px] font-mono tracking-[0.26em] text-[#d95f2b] font-bold uppercase block mb-2">
                {"// Leadership & Craft"}
              </span>
              <h3 className="font-display text-2xl sm:text-4xl font-black tracking-tight text-[#141519] uppercase">
                THE STUDIO TEAM
              </h3>
            </div>
            <p className="text-xs font-mono text-[#555863] max-w-sm">
              A focused creative and production team leading every project directly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 sm:gap-8">
            {TEAM.map((member, idx) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group rounded-2xl bg-white border border-[#141519]/10 hover:border-[#1d4ed8] transition-all duration-500 overflow-hidden flex flex-col shadow-[0_14px_40px_-22px_rgba(20,21,25,0.16)] hover:-translate-y-1"
              >
                {/* Visual Avatar with Mask Reveal */}
                <ImageMaskReveal delay={idx * 0.05}>
                  <div className="relative aspect-[4/4.5] w-full bg-[#141519] overflow-hidden">
                    <Image
                      src={member.avatar}
                      alt={member.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#141519]/75 via-transparent to-transparent pointer-events-none" />
                  </div>
                </ImageMaskReveal>

                {/* Team Info */}
                <div className="p-6 sm:p-8 flex flex-col justify-between flex-grow space-y-6">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="font-display text-2xl font-black tracking-tight text-[#141519] uppercase">
                        {member.name}
                      </h4>
                      <span className="text-[11px] font-mono tracking-wider text-[#555863] uppercase">
                        {member.role}
                      </span>
                    </div>

                    <p className="text-xs font-bold tracking-[0.14em] text-[#1d4ed8] mt-1.5 uppercase font-mono">
                      {member.title}
                    </p>

                    <p className="text-xs text-[#555863] leading-relaxed mt-3">
                      {member.bio}
                    </p>
                  </div>

                  {/* Responsibilities list */}
                  <div className="pt-4 border-t border-[#141519]/[0.08] space-y-2">
                    <span className="text-[10px] font-mono tracking-widest text-[#555863] uppercase block">
                      Core Responsibilities
                    </span>
                    <ul className="space-y-1.5">
                      {member.responsibilities.map((resp) => (
                        <li
                          key={resp}
                          className="text-xs font-mono text-[#141519]/85 flex items-center gap-2"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#d95f2b]" />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
