"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Upload,
  Image as ImageIcon,
  Film,
  Copy,
  Check,
  Search,
  Filter,
  RefreshCw,
  ExternalLink,
  Layers,
  Sparkles,
  AlertCircle,
  X,
  Play,
  FolderOpen
} from "lucide-react";

interface MediaItem {
  id: string;
  name: string;
  url: string;
  type: "image" | "video";
  size?: number;
  formattedSize?: string;
  createdAt?: string;
  storage: "supabase" | "local";
  projectSlug?: string;
  projectTitle?: string;
  usage?: string[];
}

interface ProjectSummary {
  slug: string;
  title: string;
  category: string;
}

export default function MediaManagementPage() {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [projects, setProjects] = useState<ProjectSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filters
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<"all" | "image" | "video">("all");
  const [storageFilter, setStorageFilter] = useState<"all" | "supabase" | "local">("all");

  // Uploading state
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<string | null>(null);
  const [uploadSuccessMsg, setUploadSuccessMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Copied toast state
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  // Preview Modal
  const [previewItem, setPreviewItem] = useState<MediaItem | null>(null);

  // Associate Modal
  const [associatingItem, setAssociatingItem] = useState<MediaItem | null>(null);
  const [selectedProjectSlug, setSelectedProjectSlug] = useState<string>("");
  const [selectedRole, setSelectedRole] = useState<"thumbnail" | "heroImage" | "video" | "gallery">("thumbnail");
  const [associatingLoading, setAssociatingLoading] = useState(false);
  const [associateMessage, setAssociateMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Load media & projects
  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [mediaRes, projRes] = await Promise.all([
        fetch("/api/admin/media"),
        fetch("/api/admin/projects"),
      ]);

      if (mediaRes.ok) {
        const data = await mediaRes.json();
        setItems(data.items || []);
      } else {
        throw new Error("Failed to load media assets");
      }

      if (projRes.ok) {
        const pData = await projRes.json();
        setProjects(pData.projects || []);
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to load media");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Upload handler
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setUploadProgress(`Uploading ${file.name} (${(file.size / 1024 / 1024).toFixed(1)} MB)...`);
    setUploadSuccessMsg(null);
    setError(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/admin/media/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Upload failed");
      }

      setUploadSuccessMsg(`Successfully uploaded "${file.name}" to ${data.storage === "supabase" ? "Supabase Storage" : "Local Storage"}!`);
      // Reload list
      await loadData();
    } catch (err: any) {
      setError(err.message || "File upload failed");
    } finally {
      setIsUploading(false);
      setUploadProgress(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  // Copy URL to clipboard
  const copyToClipboard = (url: string) => {
    const fullUrl = url.startsWith("http") ? url : `${window.location.origin}${url}`;
    navigator.clipboard.writeText(fullUrl);
    setCopiedUrl(url);
    setTimeout(() => setCopiedUrl(null), 2500);
  };

  // Associate asset with a project
  const handleAssociate = async () => {
    if (!associatingItem || !selectedProjectSlug) return;
    setAssociatingLoading(true);
    setAssociateMessage(null);

    try {
      // First get current project
      const getRes = await fetch(`/api/admin/projects/${selectedProjectSlug}`);
      if (!getRes.ok) throw new Error("Could not find project to update");
      const { project } = await getRes.json();

      const updatedPayload = { ...project };

      if (selectedRole === "thumbnail") {
        updatedPayload.thumbnail = associatingItem.url;
      } else if (selectedRole === "heroImage") {
        updatedPayload.heroImage = associatingItem.url;
      } else if (selectedRole === "video") {
        updatedPayload.video = associatingItem.url;
      } else if (selectedRole === "gallery") {
        const existingGallery = Array.isArray(updatedPayload.gallery) ? updatedPayload.gallery : [];
        if (!existingGallery.includes(associatingItem.url)) {
          updatedPayload.gallery = [...existingGallery, associatingItem.url];
        }
      }

      const updateRes = await fetch(`/api/admin/projects/${selectedProjectSlug}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedPayload),
      });

      if (!updateRes.ok) {
        const data = await updateRes.json();
        throw new Error(data.error || "Failed to update project");
      }

      setAssociateMessage({
        type: "success",
        text: `Successfully associated with "${project.title}" as ${selectedRole}!`,
      });

      setTimeout(() => {
        setAssociatingItem(null);
        setAssociateMessage(null);
        loadData();
      }, 1500);
    } catch (err: any) {
      setAssociateMessage({ type: "error", text: err.message || "Association failed" });
    } finally {
      setAssociatingLoading(false);
    }
  };

  // Filter items
  const filteredItems = items.filter((item) => {
    if (typeFilter !== "all" && item.type !== typeFilter) return false;
    if (storageFilter !== "all" && item.storage !== storageFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      const matchName = item.name.toLowerCase().includes(q);
      const matchProj = item.projectTitle?.toLowerCase().includes(q) || false;
      const matchUrl = item.url.toLowerCase().includes(q);
      if (!matchName && !matchProj && !matchUrl) return false;
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-white/10 pb-5">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Media Management
          </h1>
          <p className="mt-1 text-sm text-neutral-400">
            Upload, preview, associate, and manage persistent images and videos across all NEXORA projects.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/svg+xml,image/avif,video/mp4,video/webm"
            onChange={handleFileUpload}
            className="hidden"
            id="admin-media-upload-input"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
            className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-black shadow-lg shadow-white/5 hover:bg-neutral-200 transition-all active:scale-95 disabled:opacity-50"
          >
            <Upload className="h-4 w-4" />
            {isUploading ? "Uploading..." : "Upload Media"}
          </button>
        </div>
      </div>

      {/* Notifications */}
      {uploadProgress && (
        <div className="flex items-center gap-3 rounded-xl border border-blue-500/30 bg-blue-500/10 p-4 text-sm text-blue-300">
          <RefreshCw className="h-4 w-4 animate-spin text-blue-400" />
          <span>{uploadProgress}</span>
        </div>
      )}

      {uploadSuccessMsg && (
        <div className="flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-300">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-emerald-400" />
            <span>{uploadSuccessMsg}</span>
          </div>
          <button onClick={() => setUploadSuccessMsg(null)} className="text-emerald-400 hover:text-white">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {error && (
        <div className="flex items-center justify-between rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-300">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 text-rose-400" />
            <span>{error}</span>
          </div>
          <button onClick={() => setError(null)} className="text-rose-400 hover:text-white">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="flex flex-col gap-4 rounded-2xl border border-white/5 bg-[#0a0a0a] p-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500" />
          <input
            type="text"
            placeholder="Search by filename, project, or asset path..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#121212] pl-10 pr-4 py-2 text-sm text-white placeholder-neutral-500 focus:border-white/30 focus:outline-none"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Type Filter */}
          <div className="flex rounded-xl border border-white/10 bg-[#121212] p-0.5 text-xs">
            <button
              onClick={() => setTypeFilter("all")}
              className={`rounded-lg px-3 py-1.5 font-medium transition-colors ${
                typeFilter === "all" ? "bg-white text-black" : "text-neutral-400 hover:text-white"
              }`}
            >
              All Types
            </button>
            <button
              onClick={() => setTypeFilter("image")}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-medium transition-colors ${
                typeFilter === "image" ? "bg-white text-black" : "text-neutral-400 hover:text-white"
              }`}
            >
              <ImageIcon className="h-3 w-3" />
              Images
            </button>
            <button
              onClick={() => setTypeFilter("video")}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-medium transition-colors ${
                typeFilter === "video" ? "bg-white text-black" : "text-neutral-400 hover:text-white"
              }`}
            >
              <Film className="h-3 w-3" />
              Videos
            </button>
          </div>

          {/* Storage Filter */}
          <div className="flex rounded-xl border border-white/10 bg-[#121212] p-0.5 text-xs">
            <button
              onClick={() => setStorageFilter("all")}
              className={`rounded-lg px-2.5 py-1.5 font-medium transition-colors ${
                storageFilter === "all" ? "bg-white text-black" : "text-neutral-400 hover:text-white"
              }`}
            >
              All Storage
            </button>
            <button
              onClick={() => setStorageFilter("supabase")}
              className={`rounded-lg px-2.5 py-1.5 font-medium transition-colors ${
                storageFilter === "supabase" ? "bg-white text-black" : "text-neutral-400 hover:text-white"
              }`}
            >
              Supabase
            </button>
            <button
              onClick={() => setStorageFilter("local")}
              className={`rounded-lg px-2.5 py-1.5 font-medium transition-colors ${
                storageFilter === "local" ? "bg-white text-black" : "text-neutral-400 hover:text-white"
              }`}
            >
              Local
            </button>
          </div>

          <button
            onClick={loadData}
            title="Refresh Media"
            className="rounded-xl border border-white/10 bg-[#121212] p-2 text-neutral-400 hover:bg-white/10 hover:text-white transition-colors"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>
      </div>

      {/* Grid of Media */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="aspect-square rounded-2xl bg-neutral-900 animate-pulse border border-white/5" />
          ))}
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#0c0c0c] p-12 text-center">
          <FolderOpen className="mx-auto h-12 w-12 text-neutral-600 mb-3" />
          <h3 className="text-base font-semibold text-white">No media assets found</h3>
          <p className="mt-1 text-sm text-neutral-400 max-w-sm mx-auto">
            {search || typeFilter !== "all" || storageFilter !== "all"
              ? "Try adjusting your filters or search terms."
              : "Upload your first image or video asset using the button above."}
          </p>
          <div className="mt-6">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-white/20 transition-all"
            >
              <Upload className="h-4 w-4" />
              Upload Now
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0c0c0c] hover:border-white/20 transition-all duration-300"
            >
              {/* Thumbnail / Video Preview Area */}
              <div
                className="relative aspect-video w-full bg-black/60 overflow-hidden cursor-pointer"
                onClick={() => setPreviewItem(item)}
              >
                {item.type === "image" ? (
                  <img
                    src={item.url}
                    alt={item.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                ) : (
                  <div className="relative h-full w-full flex items-center justify-center bg-[#050505]">
                    <video
                      src={item.url}
                      className="h-full w-full object-cover opacity-75"
                      muted
                      preload="metadata"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/20 transition-colors">
                      <div className="rounded-full bg-white/90 p-2.5 text-black shadow-lg">
                        <Play className="h-4 w-4 fill-black" />
                      </div>
                    </div>
                  </div>
                )}

                {/* Badges on Top */}
                <div className="absolute top-2 left-2 flex items-center gap-1.5">
                  <span
                    className={`rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                      item.type === "video"
                        ? "bg-purple-500/80 text-white"
                        : "bg-blue-500/80 text-white"
                    }`}
                  >
                    {item.type}
                  </span>
                  {item.storage === "supabase" && (
                    <span className="rounded-md bg-emerald-500/80 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                      Supabase
                    </span>
                  )}
                </div>

                {item.formattedSize && (
                  <div className="absolute bottom-2 right-2 rounded-md bg-black/70 px-2 py-0.5 text-[10px] font-medium text-neutral-300 backdrop-blur-sm">
                    {item.formattedSize}
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="p-3.5 flex flex-col justify-between flex-1">
                <div>
                  <h4
                    className="text-xs font-semibold text-white truncate"
                    title={item.name}
                  >
                    {item.name}
                  </h4>

                  {/* Associated Project info */}
                  {item.projectTitle ? (
                    <div className="mt-1 flex items-center gap-1.5 text-[11px] text-neutral-400">
                      <span className="text-neutral-500">Project:</span>
                      <Link
                        href={`/admin/projects/${item.projectSlug}/edit`}
                        className="truncate text-white/90 hover:underline hover:text-white"
                      >
                        {item.projectTitle}
                      </Link>
                    </div>
                  ) : (
                    <p className="mt-1 text-[11px] text-neutral-500 italic">
                      Unassociated media asset
                    </p>
                  )}

                  {/* Usages (e.g. Thumbnail, Gallery) */}
                  {item.usage && item.usage.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {item.usage.map((u, i) => (
                        <span
                          key={i}
                          className="rounded-md border border-white/10 bg-white/5 px-1.5 py-0.5 text-[10px] text-neutral-300"
                        >
                          {u}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="mt-3.5 flex items-center gap-1.5 border-t border-white/5 pt-2.5">
                  <button
                    onClick={() => copyToClipboard(item.url)}
                    className="flex-1 flex items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/5 py-1.5 text-[11px] font-medium text-white hover:bg-white/10 transition-colors"
                    title="Copy full public URL"
                  >
                    {copiedUrl === item.url ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400" />
                        <span className="text-emerald-400">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3 text-neutral-400" />
                        <span>Copy URL</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => {
                      setAssociatingItem(item);
                      setSelectedProjectSlug(item.projectSlug || (projects[0]?.slug || ""));
                    }}
                    className="flex items-center justify-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-[11px] font-medium text-neutral-300 hover:bg-white/10 hover:text-white transition-colors"
                    title="Associate with Project"
                  >
                    <Layers className="h-3 w-3 text-neutral-400" />
                    <span>Assign</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Preview Modal */}
      {previewItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
          <div className="relative max-h-[90vh] max-w-4xl w-full overflow-hidden rounded-2xl border border-white/20 bg-[#0e0e0e] shadow-2xl">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div className="truncate pr-4">
                <h3 className="text-sm font-semibold text-white truncate">{previewItem.name}</h3>
                <p className="text-xs text-neutral-400">{previewItem.url}</p>
              </div>
              <button
                onClick={() => setPreviewItem(null)}
                className="rounded-lg p-1 text-neutral-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Media Canvas */}
            <div className="flex max-h-[60vh] items-center justify-center bg-black p-4">
              {previewItem.type === "image" ? (
                <img
                  src={previewItem.url}
                  alt={previewItem.name}
                  className="max-h-[55vh] max-w-full rounded-lg object-contain"
                />
              ) : (
                <video
                  src={previewItem.url}
                  controls
                  autoPlay
                  className="max-h-[55vh] max-w-full rounded-lg"
                />
              )}
            </div>

            {/* Footer details */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#121212] px-5 py-3 text-xs">
              <div className="flex items-center gap-4 text-neutral-400">
                <span>Storage: <strong className="text-white capitalize">{previewItem.storage}</strong></span>
                <span>Size: <strong className="text-white">{previewItem.formattedSize || "N/A"}</strong></span>
                {previewItem.projectTitle && (
                  <span>Project: <strong className="text-white">{previewItem.projectTitle}</strong></span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => copyToClipboard(previewItem.url)}
                  className="flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 font-medium text-white hover:bg-white/20 transition-colors"
                >
                  <Copy className="h-3.5 w-3.5" />
                  {copiedUrl === previewItem.url ? "Copied" : "Copy URL"}
                </button>
                <a
                  href={previewItem.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 font-semibold text-black hover:bg-neutral-200 transition-colors"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Open Direct
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Associate Asset Modal */}
      {associatingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
          <div className="relative max-w-lg w-full rounded-2xl border border-white/20 bg-[#121212] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Layers className="h-4 w-4 text-white" />
                Associate Asset with Project
              </h3>
              <button
                onClick={() => setAssociatingItem(null)}
                className="text-neutral-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-xs">
              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/40 p-3">
                <div className="h-12 w-12 rounded-lg overflow-hidden bg-neutral-900 flex-shrink-0">
                  {associatingItem.type === "image" ? (
                    <img src={associatingItem.url} alt="" className="h-full w-full object-cover" />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center text-purple-400">
                      <Film className="h-5 w-5" />
                    </div>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-white truncate">{associatingItem.name}</p>
                  <p className="text-neutral-400 truncate">{associatingItem.url}</p>
                </div>
              </div>

              {/* Select Project */}
              <div>
                <label className="block font-medium text-neutral-300 mb-1.5">
                  Select Project:
                </label>
                <select
                  value={selectedProjectSlug}
                  onChange={(e) => setSelectedProjectSlug(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#1a1a1a] p-2.5 text-white focus:border-white/30 focus:outline-none"
                >
                  <option value="">-- Choose a project --</option>
                  {projects.map((p) => (
                    <option key={p.slug} value={p.slug}>
                      {p.title} ({p.category})
                    </option>
                  ))}
                </select>
              </div>

              {/* Select Assignment Role */}
              <div>
                <label className="block font-medium text-neutral-300 mb-1.5">
                  Assign as:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedRole("thumbnail")}
                    className={`rounded-xl border p-2.5 text-left transition-all ${
                      selectedRole === "thumbnail"
                        ? "border-white bg-white/10 text-white font-semibold"
                        : "border-white/10 bg-white/5 text-neutral-400 hover:text-white"
                    }`}
                  >
                    Project Thumbnail
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedRole("heroImage")}
                    className={`rounded-xl border p-2.5 text-left transition-all ${
                      selectedRole === "heroImage"
                        ? "border-white bg-white/10 text-white font-semibold"
                        : "border-white/10 bg-white/5 text-neutral-400 hover:text-white"
                    }`}
                  >
                    Hero Banner
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedRole("gallery")}
                    className={`rounded-xl border p-2.5 text-left transition-all ${
                      selectedRole === "gallery"
                        ? "border-white bg-white/10 text-white font-semibold"
                        : "border-white/10 bg-white/5 text-neutral-400 hover:text-white"
                    }`}
                  >
                    Add to Gallery
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedRole("video")}
                    className={`rounded-xl border p-2.5 text-left transition-all ${
                      selectedRole === "video"
                        ? "border-white bg-white/10 text-white font-semibold"
                        : "border-white/10 bg-white/5 text-neutral-400 hover:text-white"
                    }`}
                  >
                    Project Video
                  </button>
                </div>
              </div>

              {associateMessage && (
                <div
                  className={`rounded-xl p-3 text-xs ${
                    associateMessage.type === "success"
                      ? "border border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                      : "border border-rose-500/30 bg-rose-500/10 text-rose-300"
                  }`}
                >
                  {associateMessage.text}
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setAssociatingItem(null)}
                  className="rounded-xl border border-white/10 px-4 py-2 text-neutral-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleAssociate}
                  disabled={!selectedProjectSlug || associatingLoading}
                  className="rounded-xl bg-white px-5 py-2 font-semibold text-black hover:bg-neutral-200 transition-colors disabled:opacity-50"
                >
                  {associatingLoading ? "Saving..." : "Confirm Assignment"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
