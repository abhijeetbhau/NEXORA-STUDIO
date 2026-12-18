import { NextResponse } from "next/server";
import { getAuthenticatedAdmin } from "@/lib/auth";
import { getProjectBySlug, saveProject, deleteProject } from "@/lib/projects-store";
import type { ProjectCaseStudy } from "@/data/projects";

interface RouteParams {
  params: Promise<{ slug: string }>;
}

export async function GET(req: Request, { params }: RouteParams) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  const { slug } = await params;
  const project = await getProjectBySlug(slug, { includeDrafts: true });
  if (!project) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }

  return NextResponse.json({ project });
}

export async function PUT(req: Request, { params }: RouteParams) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  const { slug } = await params;
  const existing = await getProjectBySlug(slug, { includeDrafts: true });
  if (!existing) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }

  try {
    const body = await req.json();

    const updated: ProjectCaseStudy = {
      ...existing,
      ...body,
      slug: existing.slug, // Maintain slug integrity
      title: body.title !== undefined ? body.title : existing.title,
      category: body.category !== undefined ? body.category : existing.category,
      projectType: body.projectType !== undefined ? body.projectType : existing.projectType,
      year: body.year !== undefined ? body.year : existing.year,
      description: body.description !== undefined ? body.description : existing.description,
      featured: body.featured !== undefined ? Boolean(body.featured) : existing.featured,
      isPublished: body.isPublished !== undefined ? Boolean(body.isPublished) : existing.isPublished,
      projectStatus: body.projectStatus !== undefined ? body.projectStatus : existing.projectStatus,
    };

    const res = await saveProject(updated);
    if (!res.success) {
      return NextResponse.json({ error: res.error || "Failed to update project" }, { status: 500 });
    }

    return NextResponse.json({ success: true, project: res.data || updated });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: RouteParams) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  const { slug } = await params;
  const res = await deleteProject(slug);
  if (!res.success) {
    return NextResponse.json({ error: res.error || "Failed to delete project" }, { status: 500 });
  }

  return NextResponse.json({ success: true, message: `Project ${slug} deleted successfully` });
}
