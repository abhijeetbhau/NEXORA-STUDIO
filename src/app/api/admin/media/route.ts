import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { getAuthenticatedAdmin } from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { getSupabaseAdminClient } from "@/lib/supabase/admin";
import { getProjects } from "@/lib/projects-store";

export interface MediaItem {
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
  usage?: string[]; // e.g. ["thumbnail", "gallery"]
}

function formatBytes(bytes?: number): string {
  if (!bytes || bytes <= 0) return "Unknown";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}

export async function GET(req: Request) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  try {
    const items: MediaItem[] = [];
    const seenUrls = new Set<string>();

    // 1. Supabase Storage files (if configured)
    if (isSupabaseConfigured()) {
      try {
        const client = getSupabaseAdminClient();
        if (client) {
          const { data, error } = await client.storage
            .from("project-media")
            .list("", { limit: 100, sortBy: { column: "created_at", order: "desc" } });

          if (!error && data) {
            for (const file of data) {
              if (file.name === ".emptyFolderPlaceholder") continue;
              const { data: publicUrlData } = client.storage
                .from("project-media")
                .getPublicUrl(file.name);

              const isVid = file.name.endsWith(".mp4") || file.name.endsWith(".webm");
              const url = publicUrlData.publicUrl;
              seenUrls.add(url);
              items.push({
                id: `supabase-${file.id || file.name}`,
                name: file.name,
                url,
                type: isVid ? "video" : "image",
                size: file.metadata?.size || 0,
                formattedSize: formatBytes(file.metadata?.size),
                createdAt: file.created_at || undefined,
                storage: "supabase",
              });
            }
          }
        }
      } catch (err) {
        console.warn("Error fetching Supabase storage media:", err);
      }
    }

    // 2. Local uploads folder: public/uploads
    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    if (fs.existsSync(uploadsDir)) {
      try {
        const files = fs.readdirSync(uploadsDir);
        for (const fileName of files) {
          const fullPath = path.join(uploadsDir, fileName);
          const stat = fs.statSync(fullPath);
          if (stat.isFile()) {
            const isVid = fileName.endsWith(".mp4") || fileName.endsWith(".webm");
            const url = `/uploads/${fileName}`;
            if (!seenUrls.has(url)) {
              seenUrls.add(url);
              items.push({
                id: `upload-${fileName}`,
                name: fileName,
                url,
                type: isVid ? "video" : "image",
                size: stat.size,
                formattedSize: formatBytes(stat.size),
                createdAt: stat.mtime.toISOString(),
                storage: "local",
              });
            }
          }
        }
      } catch (err) {
        console.warn("Error reading local uploads directory:", err);
      }
    }

    // 3. Scan all project media assets so admin can manage existing project media
    const allProjects = await getProjects({ includeDrafts: true });
    for (const p of allProjects) {
      const checkAndAdd = (
        url: string | undefined,
        usage: string,
        customType?: "image" | "video"
      ) => {
        if (!url) return;
        const isVid =
          customType === "video" ||
          url.endsWith(".mp4") ||
          url.endsWith(".webm") ||
          url.includes("/videos/");
        const type: "image" | "video" = isVid ? "video" : "image";

        const existing = items.find((i) => i.url === url);
        if (existing) {
          if (!existing.projectSlug) {
            existing.projectSlug = p.slug;
            existing.projectTitle = p.title;
          }
          if (!existing.usage) existing.usage = [];
          if (!existing.usage.includes(usage)) existing.usage.push(usage);
        } else {
          // Check local file stats if file is in public/
          let size: number | undefined;
          let formattedSize = "Internal Asset";
          if (url.startsWith("/")) {
            try {
              const localPath = path.join(process.cwd(), "public", url);
              if (fs.existsSync(localPath)) {
                const stat = fs.statSync(localPath);
                size = stat.size;
                formattedSize = formatBytes(stat.size);
              }
            } catch {
              // Ignore stat error for dynamic paths
            }
          }

          seenUrls.add(url);
          items.push({
            id: `proj-${p.slug}-${path.basename(url)}`,
            name: path.basename(url),
            url,
            type,
            size,
            formattedSize,
            storage: "local",
            projectSlug: p.slug,
            projectTitle: p.title,
            usage: [usage],
          });
        }
      };

      checkAndAdd(p.thumbnail, "Thumbnail", "image");
      checkAndAdd(p.heroImage, "Hero Image", "image");
      checkAndAdd(p.poster, "Video Poster", "image");
      checkAndAdd(p.video, "Video", "video");
      if (p.gallery && Array.isArray(p.gallery)) {
        for (const g of p.gallery) {
          checkAndAdd(g, "Gallery Item");
        }
      }
    }

    return NextResponse.json({
      success: true,
      count: items.length,
      items,
    });
  } catch (err: any) {
    console.error("Error in GET /api/admin/media:", err);
    return NextResponse.json(
      { error: err.message || "Failed to load media assets" },
      { status: 500 }
    );
  }
}
