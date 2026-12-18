"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { 
  Upload, 
  CheckCircle2, 
  AlertCircle, 
  ArrowLeft, 
  Save, 
  Trash2, 
  Video as VideoIcon, 
  Plus, 
  Sparkles,
  RefreshCw,
  Film
} from "lucide-react";
import type { ProjectCaseStudy, ProjectCategory, ProjectType } from "@/data/projects";

interface ProjectFormProps {
  initialData?: ProjectCaseStudy;
  isEditing?: boolean;
}

export default function ProjectForm({ initialData, isEditing = false }: ProjectFormProps) {
  const router = useRouter();

  // Form State
  const [title, setTitle] = useState(initialData?.title || "");
  const [slug, setSlug] = useState(initialData?.slug || "");
  const [category, setCategory] = useState<string>(initialData?.category || "WEBSITES");
  const [projectType, setProjectType] = useState<string>(initialData?.projectType || "client");
  const [year, setYear] = useState(initialData?.year || new Date().getFullYear().toString());
  const [clientType, setClientType] = useState(initialData?.clientType || "");
  const [description, setDescription] = useState(initialData?.description || "");
  const [servicesInput, setServicesInput] = useState(initialData?.services ? initialData.services.join(", ") : "");
  
  // Media Fields
  const [thumbnail, setThumbnail] = useState(initialData?.thumbnail || "");
  const [heroImage, setHeroImage] = useState(initialData?.heroImage || "");
  const [galleryInput, setGalleryInput] = useState(initialData?.gallery ? initialData.gallery.join("\n") : "");
  
  // Video Fields
  const [video, setVideo] = useState(initialData?.video || "");
  const [poster, setPoster] = useState(initialData?.poster || "");
  const [videoAspectRatio, setVideoAspectRatio] = useState<"16/9" | "9/16">(initialData?.videoAspectRatio || "16/9");
  const [videoDuration, setVideoDuration] = useState(initialData?.videoDuration || "");
  const [videoResolution, setVideoResolution] = useState(initialData?.videoResolution || "");
  const [videoFps, setVideoFps] = useState(initialData?.videoFps || "30 FPS");

  // Extras
  const [liveDemoUrl, setLiveDemoUrl] = useState(initialData?.liveDemoUrl || "");
  const [featured, setFeatured] = useState(Boolean(initialData?.featured));
  const [isPublished, setIsPublished] = useState(initialData?.isPublished !== false);
  const [overview, setOverview] = useState(initialData?.overview || "");

  // Status & Error
  const [uploadingField, setUploadingField] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Auto-generate slug from title if new
  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!isEditing) {
      const generated = val
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
      setSlug(generated);
    }
  };

  // Upload handler
  const handleFileUpload = async (file: File, targetField: "thumbnail" | "heroImage" | "video" | "poster") => {
    setUploadingField(targetField);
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

      if (targetField === "thumbnail") {
        setThumbnail(data.url);
        if (!heroImage) setHeroImage(data.url);
      } else if (targetField === "heroImage") {
        setHeroImage(data.url);
      } else if (targetField === "video") {
        setVideo(data.url);
      } else if (targetField === "poster") {
        setPoster(data.url);
      }
    } catch (err: any) {
      setError(err.message || "Failed to upload file");
    } finally {
      setUploadingField(null);
    }
  };

  // Form Submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!title.trim()) {
      setError("Project title is required.");
      return;
    }

    if (!slug.trim()) {
      setError("Project slug is required.");
      return;
    }

    if (!description.trim()) {
      setError("Project description is required.");
      return;
    }

    setSaving(true);

    const services = servicesInput
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const gallery = galleryInput
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    const payload: ProjectCaseStudy = {
      title: title.trim(),
      slug: slug.trim().toLowerCase(),
      category: category as any,
      projectType: projectType as any,
      year: year.trim() || new Date().getFullYear().toString(),
      clientType: clientType.trim() || undefined as any,
      description: description.trim(),
      services,
      thumbnail: thumbnail.trim() || "/branding/nexora-monogram.webp",
      heroImage: heroImage.trim() || thumbnail.trim() || "/branding/nexora-monogram.webp",
      video: video.trim() || undefined,
      poster: poster.trim() || undefined,
      videoAspectRatio,
      videoDuration: videoDuration.trim() || undefined,
      videoResolution: videoResolution.trim() || undefined,
      videoFps: videoFps.trim() || undefined,
      images: gallery.length > 0 ? gallery : [thumbnail || "/branding/nexora-monogram.webp"],
      gallery: gallery.length > 0 ? gallery : [thumbnail || "/branding/nexora-monogram.webp"],
      featured,
      isPublished,
      projectStatus: isPublished ? "completed" : "draft",
      liveDemoUrl: liveDemoUrl.trim() || undefined,
      overview: overview.trim() || description.trim(),
    };

    try {
      const url = isEditing ? `/api/admin/projects/${initialData!.slug}` : "/api/admin/projects";
      const method = isEditing ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const resData = await res.json();

      if (!res.ok) {
        throw new Error(resData.error || "Failed to save project.");
      }

      setSuccess(isEditing ? "Project updated successfully!" : "Project created successfully!");
      setTimeout(() => {
        router.push("/admin/projects");
        router.refresh();
      }, 1000);
    } catch (err: any) {
      setError(err.message || "Failed to save project.");
    } finally {
      setSaving(false);
    }
  };

  const categories = [
    "VIDEO",
    "WEBSITE",
    "WEBSITES",
    "PHOTOGRAPHY",
    "PRE-WEDDING",
    "SHOOTS",
    "EVENTS",
    "BRANDING",
    "OTHER",
  ];

  const projectTypes = [
    "client",
    "personal",
    "college",
    "concept",
    "internal",
    "documentary",
    "production",
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Alert Notices */}
      {error && (
        <div className="p-4 rounded-xl bg-rose-950/40 border border-rose-500/30 flex items-start gap-3 text-xs text-rose-300">
          <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/30 flex items-start gap-3 text-xs text-emerald-300">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          <span>{success}</span>
        </div>
      )}

      {/* Grid: 2 Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column (8 cols): Primary Details */}
        <div className="lg:col-span-8 space-y-6">
          {/* Card: Core Information */}
          <div className="p-6 sm:p-7 rounded-2xl bg-[#0b0b10] border border-white/8 space-y-5">
            <span className="text-xs font-mono font-bold tracking-widest text-zinc-400 uppercase block">
              1. CORE DETAILS
            </span>

            {/* Title */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-zinc-300 uppercase tracking-wider block">
                Project Title <span className="text-rose-400">*</span>
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="e.g. MONOLITH INTERACTIVE"
                required
                className="w-full px-4 py-2.5 rounded-xl bg-[#121218] border border-white/10 text-sm font-mono text-white placeholder-zinc-600 focus:outline-none focus:border-cyan-400"
              />
            </div>

            {/* Slug */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-zinc-300 uppercase tracking-wider block">
                URL Slug <span className="text-rose-400">*</span>
              </label>
              <div className="flex items-center">
                <span className="px-3 py-2.5 bg-white/5 border border-r-0 border-white/10 rounded-l-xl text-xs font-mono text-zinc-500">
                  /work/
                </span>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="monolith-interactive"
                  required
                  disabled={isEditing}
                  className="w-full px-4 py-2.5 rounded-r-xl bg-[#121218] border border-white/10 text-xs font-mono text-white placeholder-zinc-600 focus:outline-none focus:border-cyan-400 disabled:opacity-60"
                />
              </div>
              <p className="text-[10px] font-mono text-zinc-500">
                Unique identifier used in URLs. Auto-generated from title.
              </p>
            </div>

            {/* Category & Project Type */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-mono text-zinc-300 uppercase tracking-wider block">
                  Category <span className="text-rose-400">*</span>
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#121218] border border-white/10 text-xs font-mono text-white focus:outline-none focus:border-cyan-400 cursor-pointer"
                >
                  {categories.map((c) => (
                    <option key={c} value={c} className="bg-[#121218] text-white">
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-zinc-300 uppercase tracking-wider block">
                  Project Type <span className="text-rose-400">*</span>
                </label>
                <select
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#121218] border border-white/10 text-xs font-mono text-white focus:outline-none focus:border-cyan-400 cursor-pointer uppercase"
                >
                  {projectTypes.map((t) => (
                    <option key={t} value={t} className="bg-[#121218] text-white uppercase">
                      {t.toUpperCase()}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Year & Client Tag */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-mono text-zinc-300 uppercase tracking-wider block">
                  Year <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  placeholder="2026"
                  required
                  className="w-full px-4 py-2.5 rounded-xl bg-[#121218] border border-white/10 text-xs font-mono text-white focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-zinc-300 uppercase tracking-wider block">
                  Client / Genre Tag
                </label>
                <input
                  type="text"
                  value={clientType}
                  onChange={(e) => setClientType(e.target.value)}
                  placeholder="e.g. TRAVEL & ADVENTURE CINEMATICS"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#121218] border border-white/10 text-xs font-mono text-white focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>

            {/* Description */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-zinc-300 uppercase tracking-wider block">
                Short Description <span className="text-rose-400">*</span>
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="A high-level summary that appears on project cards and search results..."
                rows={3}
                required
                className="w-full px-4 py-2.5 rounded-xl bg-[#121218] border border-white/10 text-xs font-mono text-white placeholder-zinc-600 focus:outline-none focus:border-cyan-400 resize-y"
              />
            </div>

            {/* Services */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-zinc-300 uppercase tracking-wider block">
                Services (Comma-separated)
              </label>
              <input
                type="text"
                value={servicesInput}
                onChange={(e) => setServicesInput(e.target.value)}
                placeholder="Cinematography, Color Grading, Sound Design, Web App"
                className="w-full px-4 py-2.5 rounded-xl bg-[#121218] border border-white/10 text-xs font-mono text-white placeholder-zinc-600 focus:outline-none focus:border-cyan-400"
              />
            </div>

            {/* Live Demo URL */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-zinc-300 uppercase tracking-wider block">
                Live Demo / External URL (Optional)
              </label>
              <input
                type="url"
                value={liveDemoUrl}
                onChange={(e) => setLiveDemoUrl(e.target.value)}
                placeholder="https://client-demo.com"
                className="w-full px-4 py-2.5 rounded-xl bg-[#121218] border border-white/10 text-xs font-mono text-white placeholder-zinc-600 focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          {/* Card: Video Specs & Footage (Optional) */}
          <div className="p-6 sm:p-7 rounded-2xl bg-[#0b0b10] border border-white/8 space-y-5">
            <span className="text-xs font-mono font-bold tracking-widest text-zinc-400 uppercase block">
              2. CINEMATOGRAPHY & VIDEO (IF APPLICABLE)
            </span>

            {/* Video File / URL */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-zinc-300 uppercase tracking-wider block">
                Video Asset (MP4 / WebM)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={video}
                  onChange={(e) => setVideo(e.target.value)}
                  placeholder="/videos/video-edit-1.mp4 or URL"
                  className="flex-1 px-4 py-2.5 rounded-xl bg-[#121218] border border-white/10 text-xs font-mono text-white focus:outline-none focus:border-cyan-400"
                />
                <label className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-mono text-white cursor-pointer transition-colors flex items-center gap-1.5 shrink-0">
                  <Upload className="w-3.5 h-3.5" />
                  <span>{uploadingField === "video" ? "Uploading..." : "Upload Video"}</span>
                  <input
                    type="file"
                    accept="video/mp4,video/webm"
                    className="hidden"
                    onChange={(e) => {
                      if (e.target.files?.[0]) handleFileUpload(e.target.files[0], "video");
                    }}
                  />
                </label>
              </div>
            </div>

            {/* Video Poster */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-zinc-300 uppercase tracking-wider block">
                Video Poster Image (Displayed before play)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={poster}
                  onChange={(e) => setPoster(e.target.value)}
                  placeholder="/videos/posters/video-edit-1.jpg"
                  className="flex-1 px-4 py-2.5 rounded-xl bg-[#121218] border border-white/10 text-xs font-mono text-white focus:outline-none focus:border-cyan-400"
                />
                <label className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-mono text-white cursor-pointer transition-colors flex items-center gap-1.5 shrink-0">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Poster</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      if (e.target.files?.[0]) handleFileUpload(e.target.files[0], "poster");
                    }}
                  />
                </label>
              </div>
            </div>

            {/* Aspect Ratio, Duration, Resolution */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-mono text-zinc-300 uppercase tracking-wider block">
                  Aspect Ratio
                </label>
                <select
                  value={videoAspectRatio}
                  onChange={(e) => setVideoAspectRatio(e.target.value as any)}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#121218] border border-white/10 text-xs font-mono text-white focus:outline-none focus:border-cyan-400"
                >
                  <option value="16/9">16:9 (Theatrical Widescreen)</option>
                  <option value="9/16">9:16 (Vertical Social Reel)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-zinc-300 uppercase tracking-wider block">
                  Duration (mm:ss)
                </label>
                <input
                  type="text"
                  value={videoDuration}
                  onChange={(e) => setVideoDuration(e.target.value)}
                  placeholder="00:33"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#121218] border border-white/10 text-xs font-mono text-white focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-zinc-300 uppercase tracking-wider block">
                  FPS / Frame Rate
                </label>
                <input
                  type="text"
                  value={videoFps}
                  onChange={(e) => setVideoFps(e.target.value)}
                  placeholder="30 FPS"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#121218] border border-white/10 text-xs font-mono text-white focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (4 cols): Media Thumbnails & Publishing Settings */}
        <div className="lg:col-span-4 space-y-6">
          {/* Card: Publishing Controls */}
          <div className="p-6 rounded-2xl bg-[#0b0b10] border border-white/8 space-y-4">
            <span className="text-xs font-mono font-bold tracking-widest text-zinc-400 uppercase block">
              PUBLISHING & STATUS
            </span>

            {/* Is Published Toggle */}
            <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#121218] border border-white/5">
              <div>
                <span className="text-xs font-mono font-bold text-white block">
                  Publication Status
                </span>
                <span className="text-[11px] font-mono text-zinc-400">
                  {isPublished ? "Visible on public website" : "Hidden / Draft mode"}
                </span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={isPublished}
                  onChange={(e) => setIsPublished(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-zinc-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500" />
              </label>
            </div>

            {/* Featured on Homepage */}
            <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#121218] border border-white/5">
              <div>
                <span className="text-xs font-mono font-bold text-white block">
                  Featured on Homepage
                </span>
                <span className="text-[11px] font-mono text-zinc-400">
                  Pin to Selected Work showcase
                </span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-zinc-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-500" />
              </label>
            </div>

            {/* Save Button */}
            <button
              type="submit"
              disabled={saving}
              className="w-full py-3.5 px-6 rounded-xl bg-white hover:bg-zinc-200 text-black text-xs font-bold font-mono tracking-widest transition-all duration-300 shadow-xl flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
            >
              {saving ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>SAVING PROJECT...</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>{isEditing ? "UPDATE PROJECT" : "PUBLISH PROJECT"}</span>
                </>
              )}
            </button>
          </div>

          {/* Card: Thumbnail Uploader */}
          <div className="p-6 rounded-2xl bg-[#0b0b10] border border-white/8 space-y-4">
            <span className="text-xs font-mono font-bold tracking-widest text-zinc-400 uppercase block">
              PROJECT THUMBNAIL
            </span>

            {/* Preview Box */}
            <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#121218] border border-white/10 flex items-center justify-center">
              {thumbnail ? (
                <Image
                  src={thumbnail}
                  alt="Thumbnail Preview"
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="text-center p-4 text-xs font-mono text-zinc-500 space-y-1">
                  <Upload className="w-6 h-6 mx-auto opacity-50" />
                  <span>No thumbnail selected</span>
                </div>
              )}
            </div>

            {/* Input & Upload Button */}
            <div className="space-y-2">
              <input
                type="text"
                value={thumbnail}
                onChange={(e) => setThumbnail(e.target.value)}
                placeholder="/photography/pre-wedding/pre-wedding-01.jpg"
                className="w-full px-3 py-2 rounded-lg bg-[#121218] border border-white/10 text-[11px] font-mono text-white focus:outline-none focus:border-cyan-400"
              />

              <label className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-zinc-300 hover:text-white transition-colors cursor-pointer flex items-center justify-center gap-2">
                <Upload className="w-3.5 h-3.5 text-cyan-400" />
                <span>{uploadingField === "thumbnail" ? "Uploading..." : "Upload New Thumbnail"}</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    if (e.target.files?.[0]) handleFileUpload(e.target.files[0], "thumbnail");
                  }}
                />
              </label>
            </div>
          </div>

          {/* Card: Hero Image */}
          <div className="p-6 rounded-2xl bg-[#0b0b10] border border-white/8 space-y-4">
            <span className="text-xs font-mono font-bold tracking-widest text-zinc-400 uppercase block">
              HERO / MAIN IMAGE
            </span>

            <input
              type="text"
              value={heroImage}
              onChange={(e) => setHeroImage(e.target.value)}
              placeholder="Hero Image URL (Defaults to thumbnail)"
              className="w-full px-3 py-2 rounded-lg bg-[#121218] border border-white/10 text-[11px] font-mono text-white focus:outline-none focus:border-cyan-400"
            />

            <label className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-zinc-300 hover:text-white transition-colors cursor-pointer flex items-center justify-center gap-2">
              <Upload className="w-3.5 h-3.5 text-indigo-400" />
              <span>{uploadingField === "heroImage" ? "Uploading..." : "Upload Main Hero"}</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  if (e.target.files?.[0]) handleFileUpload(e.target.files[0], "heroImage");
                }}
              />
            </label>
          </div>
        </div>
      </div>
    </form>
  );
}
