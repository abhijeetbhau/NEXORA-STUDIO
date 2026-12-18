import { cookies } from "next/headers";
import { isSupabaseConfigured } from "./supabase/config";
import { getSupabaseServerClient } from "./supabase/server";

export const ADMIN_COOKIE_NAME = "nexora_admin_session";

export interface AdminUser {
  id: string;
  email: string;
  role: "superadmin" | "admin";
  mode: "supabase" | "local";
}

/**
 * Verifies if the current request is authenticated as an administrator.
 */
export async function getAuthenticatedAdmin(): Promise<AdminUser | null> {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(ADMIN_COOKIE_NAME);

  // 1. Try Supabase Auth if configured
  if (isSupabaseConfigured()) {
    try {
      const supabase = await getSupabaseServerClient();
      if (supabase) {
        const { data: { user }, error } = await supabase.auth.getUser();
        if (!error && user) {
          return {
            id: user.id,
            email: user.email || "admin@nexorastudio.com",
            role: "superadmin",
            mode: "supabase",
          };
        }
      }
    } catch (err) {
      console.warn("Supabase auth check error:", err);
    }
  }

  // 2. Check local session cookie
  if (sessionCookie?.value) {
    try {
      const parsed = JSON.parse(Buffer.from(sessionCookie.value, "base64").toString("utf8"));
      if (parsed && parsed.email && parsed.role) {
        // Simple expiry check (24h)
        if (parsed.exp && parsed.exp > Date.now()) {
          return {
            id: parsed.id || "local-admin-1",
            email: parsed.email,
            role: parsed.role,
            mode: "local",
          };
        }
      }
    } catch {
      // Invalid cookie format
    }
  }

  return null;
}
