/**
 * NEXORA STUDIO - Supabase Seeding Script
 * 
 * Run with: node scripts/seed-supabase.mjs
 * 
 * Seeds all existing portfolio projects into your Supabase database table `projects`.
 */

import { createClient } from "@supabase/supabase-js";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";

// Load .env.local if present
const envPath = path.resolve(process.cwd(), ".env.local");
if (fs.existsSync(envPath)) {
  dotenv.config({ path: envPath });
} else {
  dotenv.config();
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !serviceKey || supabaseUrl.includes("your-project-url")) {
  console.error("❌ Error: NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY must be set in .env.local");
  console.log("Please add your Supabase credentials to .env.local and re-run.");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceKey);

async function seed() {
  console.log("Connecting to Supabase at:", supabaseUrl);
  
  // Dynamic import of projects from data
  // Read projects from src/data/projects.ts
  const projectsModule = await import("../src/data/projects.ts");
  const projects = projectsModule.PROJECTS;

  console.log(`Found ${projects.length} existing projects to seed...`);

  let inserted = 0;
  let errors = 0;

  for (const p of projects) {
    const row = {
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
      is_published: true, // Existing projects are published by default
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

    const { error } = await supabase
      .from("projects")
      .upsert(row, { onConflict: "slug" });

    if (error) {
      console.error(`❌ Failed to seed ${p.slug}:`, error.message);
      errors++;
    } else {
      console.log(`✅ Seeded: ${p.title} (${p.slug})`);
      inserted++;
    }
  }

  console.log(`\n🎉 Seeding completed! Success: ${inserted}, Errors: ${errors}`);
}

seed().catch((err) => {
  console.error("Fatal seeding error:", err);
  process.exit(1);
});
