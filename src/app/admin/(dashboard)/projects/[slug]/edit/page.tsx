import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ProjectForm from "@/components/admin/ProjectForm";
import { getProjectBySlug } from "@/lib/projects-store";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug, { includeDrafts: true });
  return {
    title: project ? `Edit: ${project.title} | NEXORA Admin` : "Project Not Found",
  };
}

export default async function EditProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug, { includeDrafts: true });

  if (!project) {
    return (
      <div className="rounded-2xl border border-white/10 bg-[#0c0c0c] p-12 text-center">
        <h2 className="text-xl font-bold text-white">Project Not Found</h2>
        <p className="mt-2 text-sm text-neutral-400">
          The project with slug &ldquo;{slug}&rdquo; does not exist or may have been removed.
        </p>
        <div className="mt-6">
          <Link
            href="/admin/projects"
            className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-white/20 transition-all"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/projects"
            className="rounded-lg p-1.5 text-neutral-400 hover:bg-white/5 hover:text-white transition-colors"
            title="Back to Projects"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Edit Project
            </h1>
            <p className="mt-1 text-sm text-neutral-400">
              Modifying: <span className="text-white font-medium">{project.title}</span> ({project.slug})
            </p>
          </div>
        </div>
      </div>

      <ProjectForm initialData={project} isEditing={true} />
    </div>
  );
}
