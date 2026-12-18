import Link from "next/link";
import Image from "next/image";
import { 
  FolderKanban, 
  CheckCircle2, 
  FileEdit, 
  Video as VideoIcon, 
  Code2, 
  Camera, 
  MessageSquare, 
  Plus, 
  ArrowUpRight, 
  Upload, 
  Sparkles,
  Database,
  ExternalLink,
  Clock
} from "lucide-react";
import { getProjects } from "@/lib/projects-store";
import { getEnquiries } from "@/lib/enquiries-store";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import AdminHeader from "@/components/admin/AdminHeader";
import StatCard from "@/components/admin/StatCard";

export default async function AdminDashboardPage() {
  const [projects, enquiries] = await Promise.all([
    getProjects({ includeDrafts: true }),
    getEnquiries(),
  ]);

  const totalProjects = projects.length;
  const publishedProjects = projects.filter((p) => p.isPublished !== false).length;
  const draftProjects = projects.filter((p) => p.isPublished === false).length;
  const videoProjects = projects.filter(
    (p) => p.category === "VIDEO" || p.category === "SHOOTS"
  ).length;
  const websiteProjects = projects.filter(
    (p) => p.category === "WEBSITES" || p.category === "WEBSITE"
  ).length;
  const photographyProjects = projects.filter(
    (p) => p.category === "PHOTOGRAPHY" || p.category === "PRE-WEDDING"
  ).length;
  const totalEnquiries = enquiries.length;
  const newEnquiries = enquiries.filter((e) => e.status === "new").length;

  const supabaseActive = isSupabaseConfigured();
  const recentProjects = projects.slice(0, 5);
  const recentEnquiries = enquiries.slice(0, 4);

  return (
    <div className="space-y-10">
      {/* Page Header */}
      <AdminHeader
        title="DASHBOARD OVERVIEW"
        subtitle="Real-time studio metrics, project statuses, and incoming client requests."
        actionText="Add New Project"
        actionHref="/admin/projects/new"
      />

      {/* 1. Real Statistics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <StatCard
          label="Total Projects"
          value={totalProjects}
          icon={FolderKanban}
          subtitle="Portfolio records"
          accent="cyan"
        />
        <StatCard
          label="Published Projects"
          value={publishedProjects}
          icon={CheckCircle2}
          subtitle="Live on public website"
          accent="emerald"
        />
        <StatCard
          label="Draft Projects"
          value={draftProjects}
          icon={FileEdit}
          subtitle="Unpublished / WIP"
          accent="zinc"
        />
        <StatCard
          label="Client Enquiries"
          value={totalEnquiries}
          icon={MessageSquare}
          subtitle={newEnquiries > 0 ? `${newEnquiries} unread request(s)` : "All reviewed"}
          accent={newEnquiries > 0 ? "rose" : "indigo"}
        />
      </div>

      {/* Category Breakdown Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
        <StatCard
          label="Video & Shoots"
          value={videoProjects}
          icon={VideoIcon}
          subtitle="Reels & live productions"
          accent="cyan"
        />
        <StatCard
          label="Website Projects"
          value={websiteProjects}
          icon={Code2}
          subtitle="Web apps & platforms"
          accent="indigo"
        />
        <StatCard
          label="Photography & Pre-Wedding"
          value={photographyProjects}
          icon={Camera}
          subtitle="Galleries & series"
          accent="amber"
        />
      </div>

      {/* 2. Database Status Banner & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions Card */}
        <div className="p-6 rounded-2xl bg-[#0b0b10] border border-white/8 space-y-4">
          <span className="text-xs font-mono font-bold tracking-widest text-zinc-400 uppercase block">
            QUICK ACTIONS
          </span>

          <div className="grid grid-cols-1 gap-2.5">
            <Link
              href="/admin/projects/new"
              className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/8 transition-colors text-xs font-mono text-white"
            >
              <span className="flex items-center gap-2.5">
                <Plus className="w-4 h-4 text-cyan-400" />
                <span>Create New Project</span>
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
            </Link>

            <Link
              href="/admin/media"
              className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/8 transition-colors text-xs font-mono text-white"
            >
              <span className="flex items-center gap-2.5">
                <Upload className="w-4 h-4 text-indigo-400" />
                <span>Upload Media Assets</span>
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
            </Link>

            <Link
              href="/admin/enquiries"
              className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/8 transition-colors text-xs font-mono text-white"
            >
              <span className="flex items-center gap-2.5">
                <MessageSquare className="w-4 h-4 text-emerald-400" />
                <span>Manage Client Enquiries</span>
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
            </Link>

            <Link
              href="/"
              target="_blank"
              className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/8 transition-colors text-xs font-mono text-white"
            >
              <span className="flex items-center gap-2.5">
                <ExternalLink className="w-4 h-4 text-amber-400" />
                <span>View Live Portfolio</span>
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
            </Link>
          </div>
        </div>

        {/* Database & Cloud Storage Card (2 cols) */}
        <div className="lg:col-span-2 p-6 sm:p-7 rounded-2xl bg-gradient-to-br from-[#0b0b12] to-[#070709] border border-white/10 flex flex-col justify-between space-y-4 shadow-xl">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Database className={`w-4 h-4 ${supabaseActive ? "text-emerald-400" : "text-amber-400"}`} />
                <span className="text-xs font-mono font-bold tracking-widest uppercase text-white">
                  {supabaseActive ? "SUPABASE POSTGRESQL & STORAGE CONNECTED" : "DATABASE: LOCAL PERSISTENT MODE"}
                </span>
              </div>
              <p className="text-xs text-zinc-400 font-mono leading-relaxed pt-1">
                {supabaseActive
                  ? "Production database connected. Row Level Security policies active. Image & video uploads persist to Supabase Storage bucket 'project-media'."
                  : "All project edits, new additions, and enquiries are currently persisting safely to your local filesystem. To enable cloud database sync, add your Supabase credentials to .env.local."}
              </p>
            </div>

            <span
              className={`px-3 py-1 rounded-full text-[10px] font-mono font-bold tracking-widest shrink-0 ${
                supabaseActive
                  ? "bg-emerald-950/60 text-emerald-300 border border-emerald-500/30"
                  : "bg-amber-950/60 text-amber-300 border border-amber-500/30"
              }`}
            >
              {supabaseActive ? "ONLINE" : "READY TO SYNC"}
            </span>
          </div>

          {!supabaseActive && (
            <div className="p-4 rounded-xl bg-black/40 border border-white/5 text-[11px] font-mono text-zinc-400 space-y-1.5">
              <span className="text-white font-semibold block">Supabase Connection Checklist:</span>
              <div className="space-y-1 text-zinc-500">
                <div>1. Run SQL migration from <code className="text-cyan-400">supabase/migrations/20261016_initial_schema.sql</code></div>
                <div>2. Add <code className="text-cyan-400">NEXT_PUBLIC_SUPABASE_URL</code> & <code className="text-cyan-400">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to <code className="text-white">.env.local</code></div>
                <div>3. Optional: Run <code className="text-emerald-400">node scripts/seed-supabase.mjs</code> to cloud-seed all existing projects</div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 3. Recent Projects & Enquiries Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Recent Projects Table (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-white/8">
            <span className="text-xs font-mono font-bold tracking-widest text-zinc-400 uppercase">
              RECENT PORTFOLIO PROJECTS
            </span>
            <Link
              href="/admin/projects"
              className="text-xs font-mono text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              View All ({totalProjects}) →
            </Link>
          </div>

          <div className="rounded-2xl border border-white/8 bg-[#0b0b10] overflow-hidden">
            <div className="divide-y divide-white/5">
              {recentProjects.map((project) => (
                <div
                  key={project.slug}
                  className="p-4 flex items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-12 h-12 rounded-lg overflow-hidden bg-black shrink-0 relative border border-white/10">
                      <Image
                        src={project.thumbnail}
                        alt={project.title}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-white truncate">
                        {project.title}
                      </h4>
                      <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-400 mt-0.5">
                        <span className="text-cyan-400 uppercase">{project.category}</span>
                        <span>•</span>
                        <span>{project.year}</span>
                        {project.featured && (
                          <>
                            <span>•</span>
                            <span className="text-amber-400 flex items-center gap-0.5">
                              ★ Featured
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                        project.isPublished !== false
                          ? "bg-emerald-950/40 text-emerald-400 border border-emerald-500/20"
                          : "bg-zinc-800 text-zinc-400 border border-zinc-700"
                      }`}
                    >
                      {project.isPublished !== false ? "PUBLISHED" : "DRAFT"}
                    </span>
                    <Link
                      href={`/admin/projects/${project.slug}/edit`}
                      className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white transition-colors"
                      title="Edit Project"
                    >
                      <FileEdit className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Recent Enquiries Table (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-white/8">
            <span className="text-xs font-mono font-bold tracking-widest text-zinc-400 uppercase">
              LATEST CLIENT ENQUIRIES
            </span>
            <Link
              href="/admin/enquiries"
              className="text-xs font-mono text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              View All ({totalEnquiries}) →
            </Link>
          </div>

          <div className="rounded-2xl border border-white/8 bg-[#0b0b10] overflow-hidden">
            {recentEnquiries.length === 0 ? (
              <div className="p-8 text-center space-y-2">
                <MessageSquare className="w-8 h-8 text-zinc-600 mx-auto" />
                <p className="text-xs font-mono text-zinc-400">No client enquiries received yet.</p>
                <p className="text-[11px] font-mono text-zinc-600">Submissions from the contact form appear here.</p>
              </div>
            ) : (
              <div className="divide-y divide-white/5">
                {recentEnquiries.map((enq) => (
                  <div key={enq.id} className="p-4 space-y-2 hover:bg-white/[0.02] transition-colors">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white">
                        {enq.name}
                        {enq.company && <span className="text-zinc-500 font-normal"> ({enq.company})</span>}
                      </span>
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                            enq.status === "new"
                              ? "bg-rose-950/40 text-rose-300 border border-rose-500/20"
                              : "bg-white/5 text-zinc-400 border border-white/10"
                          }`}
                        >
                          {enq.status.replace("_", " ")}
                        </span>
                      </div>

                      <p className="text-xs text-zinc-400 line-clamp-1 font-mono">
                        {enq.service} • {enq.budget}
                      </p>

                      <div className="flex items-center justify-between pt-1 text-[10px] font-mono text-zinc-500">
                        <span>
                          {enq.email} •{" "}
                          {new Date(enq.createdAt).toLocaleDateString(undefined, {
                            month: "short",
                            day: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                        <Link
                          href="/admin/enquiries"
                          className="text-cyan-400 hover:text-cyan-300 transition-colors"
                        >
                          Details →
                        </Link>
                      </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
