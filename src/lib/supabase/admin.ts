import { createClient } from "@supabase/supabase-js";
import { isSupabaseServiceRoleConfigured } from "./config";

export function getSupabaseAdminClient() {
  if (!isSupabaseServiceRoleConfigured()) {
    return null;
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

  return createClient(url, serviceKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
