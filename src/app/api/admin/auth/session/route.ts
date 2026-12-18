import { NextResponse } from "next/server";
import { getAuthenticatedAdmin } from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export async function GET() {
  const admin = await getAuthenticatedAdmin();
  return NextResponse.json({
    authenticated: Boolean(admin),
    user: admin || null,
    isSupabaseConfigured: isSupabaseConfigured(),
  });
}
