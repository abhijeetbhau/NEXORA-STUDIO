"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Search, 
  Plus, 
  Filter, 
  Star, 
  Eye, 
  EyeOff, 
  Edit, 
  Trash2, 
  ExternalLink, 
  AlertTriangle,
  RefreshCw,
  CheckCircle2,
  FolderKanban,
  X
} from "lucide-react";
import type { ProjectCaseStudy } from "@/data/projects";
import AdminHeader from "@/components/admin/AdminHeader";

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<ProjectCaseStudy[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState<"ALL" | "PUBLISHED" | "DRAFT" | "FEATURED">("ALL");
  const [deleteModalSlug, setDeleteModalSlug] = useState<string | null>(null);
  const [actionLoadingSlug, setActionLoadingSlug] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/projects");
      const data = await res.json();
      if (data.projects) {
        setProjects(data.projects);
      }
    } catch (err) {
      console.error("Failed to load projects:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Toggle Publish / Unpublish
  const handleTogglePublish = async (project: ProjectCaseStudy) => {
    setActionLoadingSlug(project.slug);
    const nextPublished = project.isPublished === false ? true : false;

    try {
      const res = await fetch(`/api/admin/projects/${project.slug}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isPublished: nextPublished }),
      });

      if (res.ok) {
        setProjects((prev) =>
          prev.map((p) =>
            p.slug === project.slug ? { ...p, isPublished: nextPublished } : p
          )
        );
        showToast(
          nextPublished
            ? `"${project.title}" published to live portfolio`
            : `"${project.title}" set to draft (hidden from public)`
        );
      }
    } catch {
      showToast("Error updating publication status");
    } finally {
      setActionLoadingSlug(null);
    }
  };

  // Toggle Featured on Homepage
  const handleToggleFeatured = async (project: ProjectCaseStudy) => {
    setActionLoadingSlug(project.slug);
    const nextFeatured = !project.featured;

    try {
      const res = await fetch(`/api/admin/projects/${project.slug}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ featured: nextFeatured }),
      });

      if (res.ok) {
        setProjects((prev) =>
          prev.map((p) =>
            p.slug === project.slug ? { ...p, featured: nextFeatured } : p
          )
        );
        showToast(
          nextFeatured
            ? `Featured on homepage: "${project.title}"`
            : `Removed from featured: "${project.title}"`
        );
      }
    } catch {
      showToast("Error updating featured status");
    } finally {
      setActionLoadingSlug(null);
    }
  };

  // Confirm and Execute Delete
  const handleExecuteDelete = async () => {
    if (!deleteModalSlug) return;
    const slugToDelete = deleteModalSlug;
    setActionLoadingSlug(slugToDelete);

    try {
      const res = await fetch(`/api/admin/projects/${slugToDelete}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setProjects((prev) => prev.filter((p) => p.slug !== slugToDelete));
        showToast(`Project "${slugToDelete}" deleted successfully`);
      } else {
        showToast("Failed to delete project");
      }
    } catch {
      showToast("Error deleting project");
    } finally {
      setDeleteModalSlug(null);
      setActionLoadingSlug(null);
    }
  };

  // Filtered List
  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      // Category filter
      if (categoryFilter !== "ALL") {
        const cat = p.category.toUpperCase();
        if (cat !== categoryFilter.toUpperCase()) {
          // Normalize WEBSITE vs WEBSITES
          if (
            !(
              (cat === "WEBSITE" || cat === "WEBSITES") &&
              (categoryFilter === "WEBSITE" || categoryFilter === "WEBSITES")
            )
          ) {
            return false;
          }
        }
      }

      // Status filter
      if (statusFilter === "PUBLISHED" && p.isPublished === false) return false;
      if (statusFilter === "DRAFT" && p.isPublished !== false) return false;
      if (statusFilter === "FEATURED" && !p.featured) return false;

      // Search query
      if (search.trim()) {
        const q = search.toLowerCase();
        const matches =
          p.title.toLowerCase().includes(q) ||
          p.slug.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.services.some((s) => s.toLowerCase().includes(q));
        if (!matches) return false;
      }

      return true;
    });
  }, [projects, categoryFilter, statusFilter, search]);

  const categories = [
    "ALL",
    "VIDEO",
    "WEBSITES",
    "PHOTOGRAPHY",
    "PRE-WEDDING",
    "SHOOTS",
    "EVENTS",
    "BRANDING",
    "OTHER",
  ];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <AdminHeader
        title="PORTFOLIO PROJECTS"
        subtitle="Manage, publish, edit, or feature projects across your public website."
        actionText="Add New Project"
        actionHref="/admin/projects/new"
      />

      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl bg-black/90 border border-cyan-400 text-white text-xs font-mono shadow-2xl flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-cyan-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Filter & Search Bar */}
      <div className="p-5 rounded-2xl bg-[#0b0b10] border border-white/8 space-y-4">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by title, slug, services..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#121218] border border-white/10 text-xs font-mono text-white placeholder-zinc-500 focus:outline-none focus:border-cyan-400"
            />
          </div>

          {/* Status Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
            {(["ALL", "PUBLISHED", "DRAFT", "FEATURED"] as const).map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono tracking-wider transition-colors ${
                  statusFilter === st
                    ? "bg-white text-black font-bold"
                    : "bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10"
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pt-2 border-t border-white/5 no-scrollbar">
          <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest shrink-0">
            CATEGORY:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-2.5 py-1 rounded-md text-[11px] font-mono whitespace-nowrap transition-colors ${
                categoryFilter === cat
                  ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold"
                  : "text-zinc-400 hover:text-white hover:bg-white/5"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Table */}
      <div className="rounded-2xl border border-white/8 bg-[#0b0b10] overflow-hidden">
        {loading ? (
          <div className="p-16 text-center text-xs font-mono text-zinc-500 space-y-2">
            <RefreshCw className="w-5 h-5 animate-spin mx-auto text-cyan-400" />
            <span>Loading portfolio projects...</span>
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="p-16 text-center space-y-3">
            <FolderKanban className="w-10 h-10 text-zinc-600 mx-auto" />
            <h4 className="text-sm font-bold text-white">No projects found</h4>
            <p className="text-xs font-mono text-zinc-400">
              No projects match your current search and filter criteria.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/8 text-[10px] font-mono text-zinc-500 uppercase tracking-wider bg-white/[0.01]">
                  <th className="py-3.5 px-4">Project</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Type / Year</th>
                  <th className="py-3.5 px-4 text-center">Featured</th>
                  <th className="py-3.5 px-4 text-center">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-xs font-mono">
                {filteredProjects.map((project) => {
                  const isPublished = project.isPublished !== false;
                  const isOperating = actionLoadingSlug === project.slug;

                  return (
                    <tr
                      key={project.slug}
                      className="hover:bg-white/[0.02] transition-colors group"
                    >
                      {/* Title & Thumbnail */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-lg bg-black shrink-0 relative overflow-hidden border border-white/10">
                            <Image
                              src={project.thumbnail}
                              alt={project.title}
                              fill
                              sizes="48px"
                              className="object-cover"
                            />
                          </div>
                          <div className="min-w-0">
                            <span className="font-bold text-white block truncate max-w-xs group-hover:text-cyan-200 transition-colors">
                              {project.title}
                            </span>
                            <span className="text-[10px] text-zinc-500 block truncate">
                              /{project.slug}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="py-3.5 px-4">
                        <span className="px-2.5 py-1 rounded-full text-[10px] bg-white/5 border border-white/10 text-cyan-300 uppercase">
                          {project.category}
                        </span>
                      </td>

                      {/* Type & Year */}
                      <td className="py-3.5 px-4 text-zinc-400">
                        <span className="uppercase block">{project.projectType}</span>
                        <span className="text-[10px] text-zinc-500">{project.year}</span>
                      </td>

                      {/* Featured Toggle */}
                      <td className="py-3.5 px-4 text-center">
                        <button
                          onClick={() => handleToggleFeatured(project)}
                          disabled={isOperating}
                          title={project.featured ? "Featured on Homepage (Click to remove)" : "Click to feature on Homepage"}
                          className={`p-1.5 rounded-lg border transition-all ${
                            project.featured
                              ? "bg-amber-950/40 border-amber-500/40 text-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.2)]"
                              : "bg-white/5 border-white/10 text-zinc-600 hover:text-zinc-300"
                          }`}
                        >
                          <Star className={`w-4 h-4 ${project.featured ? "fill-amber-400" : ""}`} />
                        </button>
                      </td>

                      {/* Publication Status Toggle */}
                      <td className="py-3.5 px-4 text-center">
                        <button
                          onClick={() => handleTogglePublish(project)}
                          disabled={isOperating}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase border transition-all cursor-pointer ${
                            isPublished
                              ? "bg-emerald-950/40 border-emerald-500/30 text-emerald-300 hover:bg-rose-950/30 hover:border-rose-500/30 hover:text-rose-300"
                              : "bg-zinc-900 border-zinc-700 text-zinc-400 hover:bg-emerald-950/30 hover:border-emerald-500/30 hover:text-emerald-300"
                          }`}
                          title={isPublished ? "Published (Click to Unpublish / save as Draft)" : "Draft (Click to Publish)"}
                        >
                          {isPublished ? (
                            <>
                              <Eye className="w-3 h-3 text-emerald-400" />
                              <span>LIVE</span>
                            </>
                          ) : (
                            <>
                              <EyeOff className="w-3 h-3 text-zinc-500" />
                              <span>DRAFT</span>
                            </>
                          )}
                        </button>
                      </td>

                      {/* Action Buttons */}
                      <td className="py-3.5 px-4 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          {/* View live public detail */}
                          <Link
                            href={`/work/${project.slug}`}
                            target="_blank"
                            title="Preview on Public Website"
                            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </Link>

                          {/* Edit Project */}
                          <Link
                            href={`/admin/projects/${project.slug}/edit`}
                            title="Edit Project"
                            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-cyan-400 hover:text-cyan-300 transition-colors"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </Link>

                          {/* Delete Project */}
                          <button
                            onClick={() => setDeleteModalSlug(project.slug)}
                            title="Delete Project"
                            className="p-2 rounded-lg bg-white/5 hover:bg-rose-950/40 text-zinc-400 hover:text-rose-400 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteModalSlug && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="max-w-md w-full p-6 sm:p-8 rounded-3xl bg-[#0e0e16] border border-white/15 space-y-6 shadow-2xl">
            <div className="flex items-center gap-3 text-rose-400">
              <div className="w-10 h-10 rounded-xl bg-rose-950/40 border border-rose-500/30 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Delete Project</h3>
                <p className="text-xs font-mono text-zinc-400">This action requires confirmation.</p>
              </div>
            </div>

            <p className="text-xs font-mono text-zinc-300 leading-relaxed">
              Are you sure you want to remove <span className="text-white font-bold">&quot;{deleteModalSlug}&quot;</span> from the portfolio? This project will be removed from public view and archive lists.
            </p>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setDeleteModalSlug(null)}
                className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-mono text-zinc-300 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleExecuteDelete}
                className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-xs font-mono font-bold text-white transition-colors shadow-lg shadow-rose-900/30"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
