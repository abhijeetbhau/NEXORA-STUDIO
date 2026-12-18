import { NextResponse } from "next/server";
import { getProjects } from "@/lib/projects-store";

export async function GET() {
  const projects = await getProjects({ includeDrafts: false });
  return NextResponse.json({ projects });
}
