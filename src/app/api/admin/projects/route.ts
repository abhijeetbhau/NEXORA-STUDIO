import { NextResponse } from "next/server";
import { getAuthenticatedAdmin } from "@/lib/auth";
import { getProjects, saveProject } from "@/lib/projects-store";
import type { ProjectCaseStudy } from "@/data/projects";

export async function GET(req: Request) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const includeDrafts = searchParams.get("drafts") !== "false";

  const projects = await getProjects({ includeDrafts });
  return NextResponse.json({ projects });
}

export async function POST(req: Request) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  try {
    const body = await req.json();

    // Validation
    if (!body.title || !body.title.trim()) {
      return NextResponse.json({ error: "Project title is required" }, { status: 400 });
    }

    if (!body.category) {
      return NextResponse.json({ error: "Category is required" }, { status: 400 });
    }

    if (!body.description || !body.description.trim()) {
      return NextResponse.json({ error: "Project description is required" }, { status: 400 });
    }

    // Auto-generate slug if not provided
    let slug = body.slug ? body.slug.trim().toLowerCase().replace(/[^a-z0-9-]/g, "-") : "";
    if (!slug) {
      slug = body.title
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
    }

    const projectData: ProjectCaseStudy = {
      title: body.title.trim(),
      slug,
      category: body.category,
      projectType: body.projectType || "client",
      year: body.year || new Date().getFullYear().toString(),
      clientType: body.clientType || "",
      description: body.description.trim(),
      services: Array.isArray(body.services) ? body.services : [],
      thumbnail: body.thumbnail || "/branding/nexora-monogram.webp",
      heroImage: body.heroImage || body.thumbnail || "/branding/nexora-monogram.webp",
      video: body.video || undefined,
      poster: body.poster || undefined,
      videoAspectRatio: body.videoAspectRatio || "16/9",
      videoDuration: body.videoDuration || undefined,
      videoResolution: body.videoResolution || undefined,
      videoFps: body.videoFps || undefined,
      images: Array.isArray(body.images) ? body.images : [body.thumbnail || "/branding/nexora-monogram.webp"],
      gallery: Array.isArray(body.gallery) ? body.gallery : [body.thumbnail || "/branding/nexora-monogram.webp"],
      featured: Boolean(body.featured),
      isPublished: body.isPublished !== false,
      projectStatus: body.projectStatus || (body.isPublished ? "completed" : "draft"),
      techStack: Array.isArray(body.techStack) ? body.techStack : undefined,
      liveDemoUrl: body.liveDemoUrl || undefined,
      sourcePath: body.sourcePath || undefined,
      overview: body.overview || body.description.trim(),
      brief: body.brief || undefined,
      approach: body.approach || undefined,
      processSteps: Array.isArray(body.processSteps) ? body.processSteps : undefined,
      deliverables: Array.isArray(body.deliverables) ? body.deliverables : undefined,
    };

    const res = await saveProject(projectData);
    if (!res.success) {
      return NextResponse.json({ error: res.error || "Failed to save project" }, { status: 500 });
    }

    return NextResponse.json({ success: true, project: res.data || projectData });
  } catch (err: any) {
    console.error("POST /api/admin/projects error:", err);
    return NextResponse.json({ error: err.message || "Failed to create project" }, { status: 500 });
  }
}
