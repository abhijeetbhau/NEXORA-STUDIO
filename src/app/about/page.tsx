import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, Cpu, Film, Sparkles } from "lucide-react";
import { TEAM } from "@/data/team";
import SectionHeader from "@/components/ui/SectionHeader";
import RevealSection from "@/components/ui/RevealSection";
import ImageMaskReveal from "@/components/ui/ImageMaskReveal";

export const metadata: Metadata = {
  title: "About — Three People. Different Skills. One Studio.",
  description:
    "Learn about the Nexora Studio team: Abhijeet (Digital Lead), Aryan (Client & Events Lead), and Shrushti (Event Manager & Choreographer).",
};

const PRINCIPLES = [
  {
    icon: Film,
    title: "Cinematic Over Commercial",
    description:
      "We believe visual content should evoke visceral emotion rather than look like lifeless corporate advertising.",
  },
  {
    icon: Cpu,
    title: "Code As Creative Medium",
    description:
      "We don't use cookie-cutter website builders. Every web experience is hand-crafted with modern TypeScript and reactive motion.",
  },
  {
    icon: Sparkles,
    title: "Zero Artificial Claims",
    description:
      "No fake vanity metrics, no fake testimonials, and no stock mockups. We let our actual craft and transparent process speak for itself.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#faf8f4] text-[#141519]">
      {/* Warm Ivory Ethos Header */}
      <section className="pt-32 pb-20 border-b border-[#141519]/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <SectionHeader
            label="The Studio Ethos"
            number="01"
            title="THREE PEOPLE. DIFFERENT SKILLS. ONE STUDIO."
            subtitle="NEXORA STUDIO is a creative studio combining technology, visual storytelling, production and event execution to help ideas become real experiences."
            theme="light"
          />

          {/* Studio Philosophy Grid */}
          <RevealSection className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mt-12">
            {PRINCIPLES.map((p, idx) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className="p-8 rounded-2xl bg-white border border-[#141519]/10 space-y-4 shadow-[0_14px_38px_-22px_rgba(20,21,25,0.14)]"
                >
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                      idx === 1
                        ? "bg-[#d95f2b]/10 text-[#d95f2b]"
                        : "bg-[#1d4ed8]/10 text-[#1d4ed8]"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-xl font-bold uppercase tracking-tight text-[#141519]">
                    {p.title}
                  </h3>
                  <p className="text-sm text-[#555863] leading-relaxed">
                    {p.description}
                  </p>
                </div>
              );
            })}
          </RevealSection>
        </div>
      </section>

      {/* Soft Stone Team Showcase */}
      <section className="py-20 sm:py-24 bg-[#f1efea] border-b border-[#141519]/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="space-y-4 mb-14">
            <span className="text-[11px] font-mono tracking-[0.26em] text-[#d95f2b] font-bold uppercase">
              {"// The Team"}
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-black tracking-tight uppercase text-[#141519]">
              MEET THE MAKERS
            </h2>
            <p className="text-base text-[#555863] max-w-xl">
              When you partner with Nexora Studio, you work directly with the 3-person team who conceptualize, build, manage, and deliver your project.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TEAM.map((member, idx) => (
              <div
                key={member.name}
                className="group rounded-2xl bg-white border border-[#141519]/10 hover:border-[#1d4ed8] transition-all duration-500 overflow-hidden flex flex-col shadow-[0_14px_40px_-22px_rgba(20,21,25,0.16)] hover:-translate-y-1"
              >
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

                <div className="p-8 flex flex-col justify-between flex-grow space-y-6">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-2xl font-black tracking-tight text-[#141519] uppercase">
                        {member.name}
                      </h3>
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
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deep Charcoal CTA */}
      <section className="py-20 bg-[#141519] text-[#faf8f4]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="p-10 sm:p-14 rounded-3xl bg-[#1c1e24] border border-white/10 text-center space-y-6">
            <h3 className="font-display text-3xl sm:text-4xl font-black tracking-tight uppercase">
              LET&apos;S CREATE SOMETHING TOGETHER<span className="text-[#d95f2b]">.</span>
            </h3>
            <p className="text-base text-[#a6aab5] max-w-xl mx-auto">
              Ready to bring your next idea to life with Abhijeet, Aryan, and Shrushti?
            </p>
            <div>
              <Link
                href="/contact"
                className="editorial-btn-cobalt inline-flex items-center gap-2 px-8 py-4 rounded-full text-xs font-mono font-bold tracking-widest uppercase"
              >
                <span>START A PROJECT</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
