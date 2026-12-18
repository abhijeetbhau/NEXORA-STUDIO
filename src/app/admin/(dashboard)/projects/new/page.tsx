import ProjectForm from "@/components/admin/ProjectForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "New Project | NEXORA Admin",
  description: "Create and publish a new project to the NEXORA STUDIO portfolio.",
};

export default function NewProjectPage() {
  return (
    <div className="space-y-6">
      <div className="border-b border-white/10 pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Add New Project
        </h1>
        <p className="mt-1 text-sm text-neutral-400">
          Upload media, define project details, and publish to the public portfolio or save as a draft.
        </p>
      </div>

      <ProjectForm isEditing={false} />
    </div>
  );
}
