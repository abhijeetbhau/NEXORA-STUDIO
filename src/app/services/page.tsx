import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SERVICES } from "@/data/services";
import SectionHeader from "@/components/ui/SectionHeader";
import RevealSection from "@/components/ui/RevealSection";

export const metadata: Metadata = {
  title: "Services — Digital, Content, Production & Experiences",
  description:
    "Explore Nexora Studio's 4 core disciplines: Digital Engineering, Video Content, Commercial Production, and Live Experiences.",
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#faf8f4] text-[#141519]">
      {/* Warm Ivory Header */}
      <section className="pt-32 pb-12 border-b border-[#141519]/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <SectionHeader
            label="Our Disciplines"
            number="01"
            title="STUDIO SERVICES"
            subtitle="Four complementary pillars built to take creative projects from raw concepts to memorable executions."
            theme="light"
            className="mb-0"
          />
        </div>
      </section>

      {/* Soft Stone Services List */}
      <section className="py-16 sm:py-20 bg-[#f1efea] border-b border-[#141519]/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-10">
          {SERVICES.map((service, idx) => {
            const isWarm = idx % 2 === 1;
            return (
              <RevealSection
                key={service.id}
                className="p-8 sm:p-12 rounded-3xl bg-white border border-[#141519]/10 hover:border-[#1d4ed8] transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start shadow-[0_14px_40px_-22px_rgba(20,21,25,0.14)]"
              >
                {/* Pillar Number & Title */}
                <div className="lg:col-span-4 space-y-4">
                  <span
                    className={`font-display text-5xl font-black block ${
                      isWarm ? "text-[#d95f2b]" : "text-[#1d4ed8]"
                    }`}
                  >
                    {service.number}
                  </span>
                  <h2 className="font-display text-3xl sm:text-4xl font-black tracking-tight text-[#141519] uppercase">
                    {service.title}
                  </h2>
                  <p className="text-sm font-semibold text-[#555863] font-mono">
                    {service.tagline}
                  </p>
                  <div className="pt-4">
                    <Link
                      href={`/services/${service.slug}`}
                      className="editorial-btn-cobalt inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-mono font-bold tracking-widest uppercase"
                    >
                      <span>SERVICE DEEP DIVE</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>

                {/* Description & Offerings */}
                <div className="lg:col-span-8 space-y-8">
                  <p className="text-base sm:text-lg text-[#141519]/85 leading-relaxed">
                    {service.longDescription}
                  </p>

                  <div className="space-y-4">
                    <span className="text-xs font-mono tracking-widest text-[#555863] uppercase block">
                      Core Capabilities
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {service.capabilities.map((cap) => (
                        <div
                          key={cap.name}
                          className="p-4 rounded-xl bg-[#faf8f4] border border-[#141519]/[0.08] space-y-1.5"
                        >
                          <div className="flex items-center gap-2">
                            <CheckCircle2
                              className={`w-4 h-4 shrink-0 ${
                                isWarm ? "text-[#d95f2b]" : "text-[#1d4ed8]"
                              }`}
                            />
                            <h4 className="font-display text-sm font-bold text-[#141519] tracking-wide">
                              {cap.name}
                            </h4>
                          </div>
                          <p className="text-xs text-[#555863] pl-6 leading-relaxed">
                            {cap.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </RevealSection>
            );
          })}
        </div>
      </section>

      {/* Deep Charcoal CTA */}
      <section className="py-20 bg-[#141519] text-[#faf8f4]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="p-10 sm:p-14 rounded-3xl bg-[#1c1e24] border border-white/10 text-center space-y-6">
            <h3 className="font-display text-3xl sm:text-4xl font-black tracking-tight uppercase">
              NEED A MULTI-DISCIPLINE PRODUCTION<span className="text-[#d95f2b]">?</span>
            </h3>
            <p className="text-base text-[#a6aab5] max-w-xl mx-auto">
              Most client projects combine two or more disciplines—such as website development alongside video showreels or event coordination with full aftermovie coverage.
            </p>
            <div>
              <Link
                href="/contact"
                className="editorial-btn-cobalt inline-flex items-center gap-2 px-8 py-4 rounded-full text-xs font-mono font-bold tracking-widest uppercase"
              >
                <span>TALK TO NEXORA</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
