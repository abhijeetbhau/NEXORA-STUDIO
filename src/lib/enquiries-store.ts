import fs from "fs";
import path from "path";
import { isSupabaseConfigured, isSupabaseServiceRoleConfigured } from "./supabase/config";
import { getSupabaseAdminClient } from "./supabase/admin";
import { getSupabaseServerClient } from "./supabase/server";
import {
  VALID_ENQUIRY_STATUSES,
  type ClientEnquiry,
  type EnquiryStatus,
} from "./enquiry-types";

export {
  ENQUIRY_STATUS_OPTIONS,
  VALID_ENQUIRY_STATUSES,
  type ClientEnquiry,
  type EnquiryStatus,
} from "./enquiry-types";

const ENQUIRIES_FILE_PATH = path.join(process.cwd(), "src", "data", "enquiries-store.json");
const DUPLICATE_WINDOW_MS = 5 * 60 * 1000;

function readLocalEnquiries(): ClientEnquiry[] {
  try {
    if (fs.existsSync(ENQUIRIES_FILE_PATH)) {
      const content = fs.readFileSync(ENQUIRIES_FILE_PATH, "utf8");
      return JSON.parse(content) as ClientEnquiry[];
    }
  } catch (err) {
    console.error("Error reading enquiries-store.json:", err);
  }
  return [];
}

function writeLocalEnquiries(list: ClientEnquiry[]): boolean {
  try {
    const dir = path.dirname(ENQUIRIES_FILE_PATH);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(ENQUIRIES_FILE_PATH, JSON.stringify(list, null, 2), "utf8");
    return true;
  } catch (err) {
    console.warn("Local enquiries-store.json write skipped/failed:", err);
    return false;
  }
}

interface DbEnquiryRow {
  id: string;
  name: string;
  company?: string | null;
  email: string;
  phone: string;
  service: string;
  budget: string;
  description: string;
  status?: string | null;
  admin_notes?: string | null;
  created_at?: string | null;
  updated_at?: string | null;
}

function mapDbRowToEnquiry(row: DbEnquiryRow): ClientEnquiry {
  const status = (row.status || "new") as EnquiryStatus;
  return {
    id: row.id,
    name: row.name,
    company: row.company || undefined,
    email: row.email,
    phone: row.phone,
    service: row.service,
    budget: row.budget,
    description: row.description,
    status: VALID_ENQUIRY_STATUSES.has(status) ? status : "new",
    adminNotes: row.admin_notes || undefined,
    createdAt: row.created_at || new Date().toISOString(),
    updatedAt: row.updated_at || undefined,
  };
}

export async function findRecentDuplicateEnquiry(params: {
  email: string;
  service: string;
  description: string;
}): Promise<boolean> {
  const normalizedEmail = params.email.trim().toLowerCase();
  const normalizedService = params.service.trim().toLowerCase();
  const normalizedDesc = params.description.trim().toLowerCase();
  const cutoffIso = new Date(Date.now() - DUPLICATE_WINDOW_MS).toISOString();

  if (isSupabaseServiceRoleConfigured()) {
    try {
      const adminClient = getSupabaseAdminClient();
      if (adminClient) {
        const { data, error } = await adminClient
          .from("enquiries")
          .select("email, service, description, created_at")
          .gte("created_at", cutoffIso)
          .limit(25);

        if (!error && Array.isArray(data)) {
          const dup = data.some(
            (row) =>
              String(row.email || "").trim().toLowerCase() === normalizedEmail &&
              String(row.service || "").trim().toLowerCase() === normalizedService &&
              String(row.description || "").trim().toLowerCase() === normalizedDesc
          );
          if (dup) return true;
        }
      }
    } catch (err) {
      console.warn("Supabase duplicate check failed:", err);
    }
  }

  const localList = readLocalEnquiries();
  const cutoffMs = Date.now() - DUPLICATE_WINDOW_MS;
  return localList.some((item) => {
    const createdMs = new Date(item.createdAt).getTime();
    return (
      createdMs >= cutoffMs &&
      item.email.trim().toLowerCase() === normalizedEmail &&
      item.service.trim().toLowerCase() === normalizedService &&
      item.description.trim().toLowerCase() === normalizedDesc
    );
  });
}

export async function submitEnquiry(
  data: Omit<ClientEnquiry, "id" | "createdAt" | "status">
): Promise<{ success: boolean; data?: ClientEnquiry; error?: string }> {
  const nowIso = new Date().toISOString();
  const newEnquiry: ClientEnquiry = {
    ...data,
    id: "enq_" + Date.now() + "_" + Math.random().toString(36).substring(2, 7),
    status: "new",
    createdAt: nowIso,
    updatedAt: nowIso,
  };

  let savedToDb = false;
  let dbEnquiry: ClientEnquiry | undefined;

  if (isSupabaseConfigured()) {
    try {
      const adminClient = isSupabaseServiceRoleConfigured()
        ? getSupabaseAdminClient()
        : null;

      if (adminClient) {
        const { data: dbData, error } = await adminClient
          .from("enquiries")
          .insert({
            name: data.name,
            company: data.company || "",
            email: data.email,
            phone: data.phone,
            service: data.service,
            budget: data.budget,
            description: data.description,
            status: "new",
          })
          .select()
          .single();

        if (!error && dbData) {
          savedToDb = true;
          dbEnquiry = mapDbRowToEnquiry(dbData as DbEnquiryRow);
        } else if (error) {
          console.warn("Supabase admin enquiry insert error:", error.message);
        }
      } else {
        // Fallback to anon server client: RLS allows INSERT without SELECT
        const serverClient = await getSupabaseServerClient();
        if (serverClient) {
          const { error } = await serverClient.from("enquiries").insert({
            name: data.name,
            company: data.company || "",
            email: data.email,
            phone: data.phone,
            service: data.service,
            budget: data.budget,
            description: data.description,
            status: "new",
          });
          if (!error) {
            savedToDb = true;
          } else {
            console.warn("Supabase anon enquiry insert error:", error.message);
          }
        }
      }
    } catch (err: unknown) {
      console.warn("Supabase enquiry insert threw error:", err);
    }
  }

  // Persist locally as well (handles local development & hybrid fallback)
  const list = readLocalEnquiries();
  list.unshift(dbEnquiry || newEnquiry);
  const savedLocally = writeLocalEnquiries(list);

  if (!savedToDb && !savedLocally) {
    return {
      success: false,
      error: "Unable to persist enquiry. Please configure Supabase or check storage.",
    };
  }

  return { success: true, data: dbEnquiry || newEnquiry };
}

export async function getEnquiries(): Promise<ClientEnquiry[]> {
  if (isSupabaseConfigured()) {
    try {
      const adminClient = getSupabaseAdminClient();
      if (adminClient) {
        const { data, error } = await adminClient
          .from("enquiries")
          .select("*")
          .order("created_at", { ascending: false });

        if (!error && Array.isArray(data)) {
          return data.map((row) => mapDbRowToEnquiry(row as DbEnquiryRow));
        }
      }
    } catch (err) {
      console.warn("Supabase getEnquiries failed, using local store:", err);
    }
  }

  return readLocalEnquiries();
}

export async function updateEnquiryStatus(
  id: string,
  status?: ClientEnquiry["status"],
  adminNotes?: string
): Promise<{ success: boolean; data?: ClientEnquiry; error?: string }> {
  const nowIso = new Date().toISOString();
  let updatedLocal: ClientEnquiry | undefined;

  const list = readLocalEnquiries();
  const item = list.find((e) => e.id === id);
  if (item) {
    if (status) item.status = status;
    if (adminNotes !== undefined) item.adminNotes = adminNotes;
    item.updatedAt = nowIso;
    writeLocalEnquiries(list);
    updatedLocal = item;
  }

  if (isSupabaseConfigured()) {
    try {
      const adminClient = getSupabaseAdminClient();
      if (adminClient) {
        const updates: Record<string, string> = {};
        if (status) updates.status = status;
        if (adminNotes !== undefined) updates.admin_notes = adminNotes;

        const { data: dbRow, error } = await adminClient
          .from("enquiries")
          .update(updates)
          .eq("id", id)
          .select()
          .single();

        if (error) {
          console.warn("Supabase update enquiry status error:", error.message);
          if (!updatedLocal) {
            return { success: false, error: error.message };
          }
        } else if (dbRow) {
          return { success: true, data: mapDbRowToEnquiry(dbRow as DbEnquiryRow) };
        }
      }
    } catch (err: unknown) {
      console.warn("Supabase error during enquiry status update:", err);
    }
  }

  return { success: true, data: updatedLocal };
}

export async function deleteEnquiry(id: string): Promise<{ success: boolean; error?: string }> {
  let list = readLocalEnquiries();
  list = list.filter((e) => e.id !== id);
  writeLocalEnquiries(list);

  if (isSupabaseConfigured()) {
    try {
      const adminClient = getSupabaseAdminClient();
      if (adminClient) {
        const { error } = await adminClient.from("enquiries").delete().eq("id", id);
        if (error) {
          console.warn("Supabase delete enquiry error:", error.message);
        }
      }
    } catch (err: unknown) {
      console.warn("Supabase error during enquiry deletion:", err);
    }
  }

  return { success: true };
}
