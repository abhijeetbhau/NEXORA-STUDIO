import fs from "fs";
import path from "path";
import { PROJECTS as STATIC_PROJECTS, type ProjectCaseStudy } from "@/data/projects";
import { isSupabaseConfigured } from "./supabase/config";
import { getSupabaseAdminClient } from "./supabase/admin";
import { getSupabaseServerClient } from "./supabase/server";

const OVERRIDE_FILE_PATH = path.join(process.cwd(), "src", "data", "projects-override.json");

interface OverridesData {
  overrides: Record<string, Partial<ProjectCaseStudy>>;
  created: ProjectCaseStudy[];
  deleted: string[];
}

function readLocalOverrides(): OverridesData {
  try {
    if (fs.existsSync(OVERRIDE_FILE_PATH)) {
      const content = fs.readFileSync(OVERRIDE_FILE_PATH, "utf8");
      return JSON.parse(content) as OverridesData;
    }
  } catch (err) {
    console.error("Error reading projects-override.json:", err);
  }
  return { overrides: {}, created: [], deleted: [] };
}

function writeLocalOverrides(data: OverridesData) {
  try {
    const dir = path.dirname(OVERRIDE_FILE_PATH);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(OVERRIDE_FILE_PATH, JSON.stringify(data, null, 2), "utf8");
  } catch (err) {
    console.error("Error writing projects-override.json:", err);
  }
}

function mapDbRowToProject(row: any): ProjectCaseStudy {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    category: row.category,
    projectType: row.project_type,
    year: row.year,
    clientType: row.client_type || "",
    description: row.description,
    services: row.services || [],
    thumbnail: row.thumbnail,
    heroImage: row.hero_image,
    video: row.video || undefined,
    poster: row.poster || undefined,
    videoAspectRatio: row.video_aspect_ratio || "16/9",
    videoDuration: row.video_duration || undefined,
    videoResolution: row.video_resolution || undefined,
    videoFps: row.video_fps || undefined,
    images: row.images || [],
    gallery: row.gallery || [],
    featured: Boolean(row.featured),
    isPublished: row.is_published !== false,
    projectStatus: row.project_status || "completed",
    techStack: row.tech_stack || undefined,
    liveDemoUrl: row.live_demo_url || undefined,
    sourcePath: row.source_path || undefined,
    overview: row.overview || undefined,
    brief: row.brief || undefined,
    approach: row.approach || undefined,
    processSteps: row.process_steps || undefined,
    deliverables: row.deliverables || undefined,
  };
}

function mapProjectToDbRow(p: ProjectCaseStudy): any {
  return {
    slug: p.slug,
    title: p.title,
    category: p.category,
    project_type: p.projectType,
    year: p.year,
    client_type: p.clientType || "",
    description: p.description,
    services: p.services || [],
    thumbnail: p.thumbnail,
    hero_image: p.heroImage,
    video: p.video || null,
    poster: p.poster || null,
    video_aspect_ratio: p.videoAspectRatio || "16/9",
    video_duration: p.videoDuration || null,
    video_resolution: p.videoResolution || null,
    video_fps: p.videoFps || null,
    images: p.images || [],
    gallery: p.gallery || [],
    featured: Boolean(p.featured),
    is_published: p.isPublished !== false,
    project_status: p.projectStatus || "completed",
    tech_stack: p.techStack || [],
    live_demo_url: p.liveDemoUrl || null,
    source_path: p.sourcePath || null,
    overview: p.overview || "",
    brief: p.brief || "",
    approach: p.approach || "",
    process_steps: p.processSteps || [],
    deliverables: p.deliverables || [],
  };
}

export function getLocalMergedProjects(options?: { includeDrafts?: boolean }): ProjectCaseStudy[] {
  const overrides = readLocalOverrides();
  const deletedSet = new Set(overrides.deleted || []);

  // 1. Process static projects
  const staticProcessed: ProjectCaseStudy[] = STATIC_PROJECTS
    .filter((p) => !deletedSet.has(p.slug))
    .map((p) => {
      const override = overrides.overrides[p.slug];
      if (override) {
        return {
          ...p,
          ...override,
          isPublished: override.isPublished !== undefined ? override.isPublished : true,
        };
      }
      return {
        ...p,
        isPublished: true, // Default to published for initial projects
      };
    });

  // 2. Process created projects
  const createdProcessed = (overrides.created || []).filter((p) => !deletedSet.has(p.slug));

  // Merge (created items can override or add)
  const allProjects = [...staticProcessed];
  for (const item of createdProcessed) {
    const idx = allProjects.findIndex((p) => p.slug === item.slug);
    if (idx >= 0) {
      allProjects[idx] = item;
    } else {
      allProjects.unshift(item);
    }
  }

  if (options?.includeDrafts) {
    return allProjects;
  }

  // Filter only published projects for public visitors
  return allProjects.filter((p) => p.isPublished !== false);
}

/**
 * Fetch all projects from Supabase if configured, otherwise from local store.
 */
export async function getProjects(options?: { includeDrafts?: boolean }): Promise<ProjectCaseStudy[]> {
  if (isSupabaseConfigured()) {
    try {
      const client = (await getSupabaseServerClient()) || getSupabaseAdminClient();
      if (client) {
        let query = client.from("projects").select("*").order("created_at", { ascending: false });
        if (!options?.includeDrafts) {
          query = query.eq("is_published", true);
        }
        const { data, error } = await query;
        if (!error && data && data.length > 0) {
          return data.map(mapDbRowToProject);
        }
      }
    } catch (err) {
      console.warn("Supabase query failed, falling back to local store:", err);
    }
  }

  return getLocalMergedProjects(options);
}

/**
 * Fetch single project by slug.
 */
export async function getProjectBySlug(
  slug: string,
  options?: { includeDrafts?: boolean }
): Promise<ProjectCaseStudy | null> {
  if (isSupabaseConfigured()) {
    try {
      const client = (await getSupabaseServerClient()) || getSupabaseAdminClient();
      if (client) {
        let query = client.from("projects").select("*").eq("slug", slug);
        if (!options?.includeDrafts) {
          query = query.eq("is_published", true);
        }
        const { data, error } = await query.single();
        if (!error && data) {
          return mapDbRowToProject(data);
        }
      }
    } catch (err) {
      console.warn("Supabase single project query failed, falling back to local:", err);
    }
  }

  const all = getLocalMergedProjects(options);
  return all.find((p) => p.slug === slug) || null;
}

/**
 * Save / Upsert a project.
 */
export async function saveProject(
  projectData: ProjectCaseStudy
): Promise<{ success: boolean; data?: ProjectCaseStudy; error?: string }> {
  // Always update local storage so data is never lost
  const localData = readLocalOverrides();
  const existingIdx = localData.created.findIndex((p) => p.slug === projectData.slug);
  const staticExists = STATIC_PROJECTS.some((p) => p.slug === projectData.slug);

  // Remove from deleted set if it was previously deleted
  localData.deleted = localData.deleted.filter((s) => s !== projectData.slug);

  if (existingIdx >= 0) {
    localData.created[existingIdx] = projectData;
  } else if (!staticExists) {
    localData.created.unshift(projectData);
  } else {
    localData.overrides[projectData.slug] = projectData;
  }
  writeLocalOverrides(localData);

  // If Supabase is configured, save to Supabase
  if (isSupabaseConfigured()) {
    try {
      const adminClient = getSupabaseAdminClient();
      if (adminClient) {
        const row = mapProjectToDbRow(projectData);
        const { data, error } = await adminClient
          .from("projects")
          .upsert(row, { onConflict: "slug" })
          .select()
          .single();

        if (error) {
          console.error("Supabase upsert error:", error);
          return { success: true, data: projectData, error: "Saved locally, Supabase sync failed: " + error.message };
        }
        return { success: true, data: mapDbRowToProject(data) };
      }
    } catch (err: any) {
      console.error("Supabase error during saveProject:", err);
      return { success: true, data: projectData, error: "Saved locally, Supabase error: " + err.message };
    }
  }

  return { success: true, data: projectData };
}

/**
 * Delete a project.
 */
export async function deleteProject(slug: string): Promise<{ success: boolean; error?: string }> {
  // Update local
  const localData = readLocalOverrides();
  if (!localData.deleted.includes(slug)) {
    localData.deleted.push(slug);
  }
  localData.created = localData.created.filter((p) => p.slug !== slug);
  delete localData.overrides[slug];
  writeLocalOverrides(localData);

  // Supabase delete if configured
  if (isSupabaseConfigured()) {
    try {
      const adminClient = getSupabaseAdminClient();
      if (adminClient) {
        const { error } = await adminClient.from("projects").delete().eq("slug", slug);
        if (error) {
          return { success: true, error: "Deleted locally, Supabase sync error: " + error.message };
        }
      }
    } catch (err: any) {
      return { success: true, error: "Deleted locally, Supabase error: " + err.message };
    }
  }

  return { success: true };
}

/**
 * Toggle publication status.
 */
export async function toggleProjectPublish(
  slug: string,
  isPublished: boolean
): Promise<{ success: boolean; error?: string }> {
  const project = await getProjectBySlug(slug, { includeDrafts: true });
  if (!project) return { success: false, error: "Project not found" };

  project.isPublished = isPublished;
  project.projectStatus = isPublished ? "completed" : "draft";

  const res = await saveProject(project);
  return { success: res.success, error: res.error };
}

/**
 * Toggle featured status.
 */
export async function toggleProjectFeatured(
  slug: string,
  featured: boolean
): Promise<{ success: boolean; error?: string }> {
  const project = await getProjectBySlug(slug, { includeDrafts: true });
  if (!project) return { success: false, error: "Project not found" };

  project.featured = featured;

  const res = await saveProject(project);
  return { success: res.success, error: res.error };
}
