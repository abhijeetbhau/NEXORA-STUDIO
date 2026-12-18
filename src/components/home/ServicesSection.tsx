"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import SectionHeader from "@/components/ui/SectionHeader";

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="py-20 sm:py-28 bg-[#141519] text-[#faf8f4] border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left 4 Cols: Editorial Intro */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <SectionHeader
              label="Capabilities"
              number="06"
              title="SERVICES"
              subtitle="Four specialized creative disciplines engineered to bring vision into reality."
              theme="dark"
              className="mb-0"
            />

            <div className="pt-2">
              <Link
                href="/services"
                className="editorial-btn-ivory inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs font-mono font-bold tracking-[0.16em] uppercase"
              >
                <span>EXPLORE ALL SERVICES</span>
                <ArrowUpRight className="w-4 h-4 text-[#1d4ed8]" />
              </Link>
            </div>
          </div>

          {/* Right 8 Cols: 2x2 Architectural Disciplines Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {SERVICES.map((service, idx) => {
              const isWarmAccent = idx % 2 === 1;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    href={`/services/${service.slug}`}
                    className="group h-full rounded-2xl bg-[#1c1e24] border border-white/10 hover:border-[#1d4ed8] p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 focus:outline-none"
                  >
                    <div>
                      <div className="flex items-center justify-between pb-6 border-b border-white/10">
                        <span
                          className={`font-display text-3xl font-black tracking-tight ${
                            isWarmAccent ? "text-[#d95f2b]" : "text-[#2563eb]"
                          }`}
                        >
                          {service.number}
                        </span>
                        <div className="w-9 h-9 rounded-full bg-white/[0.06] border border-white/15 flex items-center justify-center text-[#faf8f4] group-hover:bg-[#1d4ed8] group-hover:border-[#1d4ed8] transition-all duration-300">
                          <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </div>
                      </div>

                      <div className="mt-6 space-y-3">
                        <h3 className="font-display text-2xl font-black tracking-tight text-[#faf8f4] uppercase group-hover:text-white transition-colors">
                          {service.title}
                        </h3>
                        <p className="text-sm text-[#a6aab5] leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                    </div>

                    <div className="mt-8 pt-5 border-t border-white/10">
                      <span className="text-[10px] font-mono tracking-[0.22em] text-[#a6aab5]/70 uppercase block mb-3">
                        {"// Deliverables"}
                      </span>
                      <ul className="space-y-2">
                        {service.items.map((item) => (
                          <li
                            key={item}
                            className="text-xs font-mono text-[#faf8f4]/85 flex items-center gap-2.5"
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                isWarmAccent ? "bg-[#d95f2b]" : "bg-[#2563eb]"
                              }`}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
