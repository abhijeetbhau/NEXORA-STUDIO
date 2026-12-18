import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { PROJECTS, type ProjectCategory } from "@/data/projects";
import ProjectCard from "@/components/ui/ProjectCard";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found | NEXORA STUDIO",
    };
  }

  return {
    title: `${service.title} — Studio Services`,
    description: service.description,
    openGraph: {
      title: `${service.title} Services | NEXORA STUDIO`,
      description: service.longDescription,
    },
  };
}

const CATEGORY_MAP: Record<string, ProjectCategory> = {
  digital: "WEBSITES",
  content: "VIDEO",
  production: "SHOOTS",
  events: "PHOTOGRAPHY",
};

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const mappedCategory = CATEGORY_MAP[slug] || "ALL";
  const relevantProjects = PROJECTS.filter((p) => p.category === mappedCategory);

  return (
    <main className="min-h-screen bg-[#faf8f4] text-[#141519]">
      {/* Warm Ivory Hero Section */}
      <section className="pt-28 pb-16 border-b border-[#141519]/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="mb-8">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-[#555863] hover:text-[#141519] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>ALL SERVICES</span>
            </Link>
          </div>

          <div className="space-y-6 max-w-4xl">
            <div className="flex items-center gap-3 text-xs font-mono tracking-[0.25em] text-[#555863] uppercase">
              <span className="font-bold text-[#1d4ed8]">
                {service.number} {"—"}
              </span>
              <span>STUDIO DISCIPLINE</span>
            </div>

            <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight uppercase leading-[0.95] text-[#141519]">
              {service.title}
            </h1>

            <p className="text-xl sm:text-2xl text-[#141519] font-medium leading-relaxed">
              {service.tagline}
            </p>

            <p className="text-base sm:text-lg text-[#555863] leading-relaxed font-normal pt-2">
              {service.longDescription}
            </p>

            <div className="pt-4 flex items-center gap-4">
              <Link
                href="/contact"
                className="editorial-btn-cobalt inline-flex items-center gap-2 px-8 py-4 rounded-full text-xs font-mono font-bold tracking-widest uppercase"
              >
                <span>INQUIRE ABOUT {service.title}</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Soft Stone Capabilities & Workflow */}
      <section className="bg-[#f1efea] py-20 border-b border-[#141519]/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-20">
          <div>
            <div className="space-y-4 mb-12">
              <span className="text-xs font-mono tracking-[0.25em] text-[#d95f2b] font-bold uppercase">
                {"// What We Offer"}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-black tracking-tight uppercase text-[#141519]">
                CAPABILITIES &amp; DELIVERABLES
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {service.capabilities.map((cap) => (
                <div
                  key={cap.name}
                  className="p-6 rounded-2xl bg-white border border-[#141519]/10 space-y-3"
                >
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#1d4ed8] shrink-0" />
                    <h3 className="font-display text-base font-bold text-[#141519] uppercase tracking-wide">
                      {cap.name}
                    </h3>
                  </div>
                  <p className="text-sm text-[#555863] leading-relaxed">
                    {cap.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-12 border-t border-[#141519]/10">
            <div className="space-y-4 mb-12">
              <span className="text-xs font-mono tracking-[0.25em] text-[#1d4ed8] font-bold uppercase">
                {"// Execution Blueprint"}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-black tracking-tight uppercase text-[#141519]">
                OUR {service.title} WORKFLOW
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {service.workflow.map((wf) => (
                <div
                  key={wf.step}
                  className="p-6 rounded-2xl bg-white border border-[#141519]/10 space-y-3"
                >
                  <span className="font-display text-3xl font-black text-[#1d4ed8]">
                    {wf.step}
                  </span>
                  <h3 className="font-display text-base font-bold text-[#141519] tracking-tight uppercase">
                    {wf.title}
                  </h3>
                  <p className="text-sm text-[#555863] leading-relaxed">
                    {wf.details}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Relevant Portfolio Projects on Clean White */}
      {relevantProjects.length > 0 && (
        <section className="bg-white py-20 border-b border-[#141519]/10">
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div className="space-y-2">
                <span className="text-xs font-mono tracking-[0.25em] text-[#d95f2b] font-bold uppercase">
                  {"// Selected Case Studies"}
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-black tracking-tight uppercase text-[#141519]">
                  FEATURED {service.title} WORK
                </h2>
              </div>

              <Link
                href="/work"
                className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-[#141519] hover:text-[#1d4ed8] transition-colors"
              >
                <span>VIEW FULL ARCHIVE</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {relevantProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} theme="light" />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Deep Charcoal CTA */}
      <section className="py-20 bg-[#141519] text-[#faf8f4]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="p-10 sm:p-14 rounded-3xl bg-[#1c1e24] border border-white/10 text-center space-y-6">
            <span className="text-xs font-mono tracking-[0.3em] text-[#d95f2b] uppercase font-bold">
              START YOUR NEXT PROJECT
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-black tracking-tight uppercase">
              LET&apos;S BRING YOUR {service.title} VISION TO LIFE.
            </h2>
            <p className="text-base text-[#a6aab5] max-w-lg mx-auto">
              Direct collaboration with our 3-person studio team. No account managers, no delays.
            </p>
            <div>
              <Link
                href="/contact"
                className="editorial-btn-cobalt inline-flex items-center gap-2 px-8 py-4 rounded-full text-xs font-mono font-bold tracking-widest uppercase"
              >
                <span>GET A QUOTE</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
