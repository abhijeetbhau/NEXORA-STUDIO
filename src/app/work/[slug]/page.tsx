import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Code2, FolderGit2, Play, Volume2, VolumeX, Maximize2, ExternalLink } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { getProjectBySlug, getProjects } from "@/lib/projects-store";
import ProjectGallery from "@/components/ui/ProjectGallery";
import CinematicVideoPlayer from "@/components/video/CinematicVideoPlayer";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const allProjects = await getProjects({ includeDrafts: false });
  return allProjects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug, { includeDrafts: false });

  if (!project) {
    return {
      title: "Project Not Found | NEXORA STUDIO",
    };
  }

  return {
    title: `${project.title} — ${project.category} | NEXORA STUDIO`,
    description: project.description,
    openGraph: {
      title: `${project.title} | NEXORA STUDIO`,
      description: project.description,
      images: [project.heroImage || project.thumbnail],
    },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug, { includeDrafts: false });

  if (!project || project.isPublished === false) {
    notFound();
  }

  const allProjects = await getProjects({ includeDrafts: false });
  // Find next project
  const currentIndex = allProjects.findIndex((p) => p.slug === slug);
  const nextProject = allProjects[(currentIndex + 1) % allProjects.length] || project;

  const isVideo = Boolean(project.video || project.heroImage.endsWith(".mp4"));
  const isVertical = project.videoAspectRatio === "9/16";

  return (
    <main className="min-h-screen bg-[#141519] pt-32 pb-24 text-[#faf8f4]">
      {/* Top Back Navigation Bar */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 mb-8">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-zinc-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>BACK TO WORK</span>
        </Link>
      </div>

      {/* Hero Header */}
      <article className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="space-y-6 mb-12">
          {/* Metadata Badges */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3.5 py-1 rounded-full text-xs font-mono font-bold tracking-widest bg-white/10 text-white border border-white/15">
              {project.category}
            </span>
            <span className="text-xs font-mono text-zinc-400 font-semibold px-2 py-1">
              YEAR: {project.year}
            </span>
            {project.videoDuration && (
              <span className="text-xs font-mono text-cyan-400 font-semibold px-2 py-1 border border-cyan-500/20 bg-cyan-950/30 rounded-full">
                DURATION: {project.videoDuration}
              </span>
            )}
            <span className="text-xs font-mono text-zinc-500 font-semibold uppercase">
              {"// "}{project.clientType}
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight uppercase leading-[0.95]">
            {project.title}
          </h1>

          <p className="text-lg sm:text-xl text-zinc-300 max-w-3xl leading-relaxed">
            {project.description}
          </p>

          {/* Action links */}
          <div className="flex flex-wrap gap-4 pt-2">
            {project.liveDemoUrl ? (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-500 text-black text-xs font-bold tracking-widest hover:bg-emerald-400 transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)]"
              >
                <span>LIVE DEMO</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            ) : null}

            {project.sourcePath && (
              <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-zinc-400">
                <FolderGit2 className="w-3.5 h-3.5 text-zinc-300" />
                <span>SOURCE: {project.sourcePath}</span>
              </div>
            )}
          </div>
        </div>

        {/* Cinematic Media Showcase Container */}
        {isVideo ? (
          <div className="mb-16">
            <CinematicVideoPlayer
              videoSrc={project.video || project.heroImage}
              poster={project.poster || project.heroImage || project.thumbnail}
              title={project.title}
              category={project.category}
              aspectRatio={project.videoAspectRatio || (isVertical ? "9/16" : "16/9")}
              duration={project.videoDuration}
              resolution={project.videoResolution}
              fps={project.videoFps}
              autoPlay={false}
            />
            <p className="text-center text-xs font-mono text-zinc-500 mt-4">
              HD MASTER PLAYBACK • ALL NATIVE AUDIO TRACKS PRESERVED
            </p>
          </div>
        ) : (
          <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-[#0e0e14] border border-white/10 shadow-2xl mb-16">
            <Image
              src={project.heroImage || project.thumbnail}
              alt={project.title}
              fill
              sizes="100vw"
              className="object-contain sm:object-cover bg-[#0d0d14]"
              priority
            />
          </div>
        )}

        {/* Case Study Grid Information */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-20 border-b border-white/8">
          {/* Left Column: Services & Meta */}
          <div className="lg:col-span-4 space-y-8">
            <div className="p-6 rounded-2xl bg-[#0b0b10] border border-white/8 space-y-6">
              <div>
                <span className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase block mb-3">
                  Services Provided
                </span>
                <div className="flex flex-wrap gap-2">
                  {project.services.map((srv) => (
                    <span
                      key={srv}
                      className="text-xs font-mono text-zinc-300 bg-white/5 px-3 py-1 rounded-full border border-white/10"
                    >
                      {srv}
                    </span>
                  ))}
                </div>
              </div>

              {project.techStack && (
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase block mb-3">
                    Technologies & Frameworks
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono text-cyan-300 bg-cyan-950/30 px-3 py-1 rounded-full border border-cyan-800/40"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-white/5 space-y-3 text-xs font-mono">
                <div className="flex justify-between">
                  <span className="text-zinc-500">CLIENT / TYPE:</span>
                  <span className="text-zinc-200">{project.clientType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">RELEASE YEAR:</span>
                  <span className="text-zinc-200">{project.year}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">PROJECT STATUS:</span>
                  <span className="text-emerald-400">
                    {project.projectStatus.toUpperCase()}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Inquiry Box */}
            <div className="p-6 rounded-2xl bg-[#0b0b10] border border-white/8 space-y-4">
              <span className="text-xs font-mono tracking-wider text-zinc-400 block">
                INTERESTED IN A SIMILAR PROJECT?
              </span>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Connect with our team to discuss project scope, production timeline, and custom creative direction.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black text-xs font-bold tracking-widest hover:bg-zinc-200 transition-all"
              >
                <span>START A PROJECT</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right Column: Case Study Narrative */}
          <div className="lg:col-span-8 space-y-12">
            {/* Overview */}
            {project.overview && (
              <div className="space-y-4">
                <span className="text-xs font-mono tracking-[0.25em] text-zinc-500 uppercase">
                  {"// Overview"}
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  The Vision & Architecture
                </h2>
                <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
                  {project.overview}
                </p>
              </div>
            )}

            {/* The Brief & Approach */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4">
              {project.brief && (
                <div className="space-y-3 p-6 rounded-xl bg-[#09090e] border border-white/5">
                  <span className="text-xs font-mono tracking-widest text-zinc-500 uppercase">
                    The Brief
                  </span>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {project.brief}
                  </p>
                </div>
              )}

              {project.approach && (
                <div className="space-y-3 p-6 rounded-xl bg-[#09090e] border border-white/5">
                  <span className="text-xs font-mono tracking-widest text-zinc-500 uppercase">
                    Our Approach
                  </span>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {project.approach}
                  </p>
                </div>
              )}
            </div>

            {/* Interactive Photo Gallery with Lightbox */}
            {project.images && project.images.filter((img) => !img.endsWith(".mp4")).length > 1 && (
              <ProjectGallery images={project.images} title={project.title} />
            )}

            {/* Video Demos if available in gallery */}
            {project.gallery && project.gallery.some((item) => item.endsWith(".mp4") && item !== project.heroImage && item !== project.video) && (
              <div className="space-y-6 pt-4">
                <span className="text-xs font-mono tracking-[0.25em] text-zinc-500 uppercase">
                  {"// Demonstration Video Walkthrough"}
                </span>
                <div className="rounded-2xl overflow-hidden bg-black border border-white/10 aspect-video">
                  <video
                    src={project.gallery.find((item) => item.endsWith(".mp4") && item !== project.heroImage && item !== project.video)}
                    controls
                    playsInline
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            )}

            {/* Process Steps */}
            {project.processSteps && project.processSteps.length > 0 && (
              <div className="space-y-6 pt-4">
                <span className="text-xs font-mono tracking-[0.25em] text-zinc-500 uppercase">
                  {"// Implementation Process"}
                </span>
                <div className="space-y-4">
                  {project.processSteps.map((step) => (
                    <div
                      key={step.step}
                      className="p-5 rounded-xl bg-[#09090e] border border-white/5 space-y-1.5"
                    >
                      <h4 className="text-sm font-mono font-bold text-white uppercase tracking-wider">
                        {step.step}
                      </h4>
                      <p className="text-sm text-zinc-400 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Deliverables */}
            {project.deliverables && project.deliverables.length > 0 && (
              <div className="space-y-4 pt-4">
                <span className="text-xs font-mono tracking-[0.25em] text-zinc-500 uppercase">
                  {"// Scope of Work & Deliverables"}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                  Verified Deliverables
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {project.deliverables.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 p-4 rounded-xl bg-[#09090e] border border-white/5 text-sm font-mono text-zinc-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Next Project Footer Bar */}
        <div className="pt-16 flex flex-col sm:flex-row items-center justify-between gap-8">
          <div className="space-y-1 text-center sm:text-left">
            <span className="text-xs font-mono tracking-widest text-zinc-500 uppercase">
              NEXT PROJECT
            </span>
            <h4 className="text-2xl sm:text-3xl font-black tracking-tight text-white uppercase">
              {nextProject.title}
            </h4>
          </div>

          <Link
            href={`/work/${nextProject.slug}`}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-black text-xs font-bold tracking-widest hover:bg-zinc-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)]"
          >
            <span>VIEW CASE STUDY</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </article>
    </main>
  );
}
