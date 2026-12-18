import fs from "fs";
import path from "path";
import { isSupabaseConfigured } from "./supabase/config";
import { getSupabaseAdminClient } from "./supabase/admin";
import { getSupabaseServerClient } from "./supabase/server";

export type EnquiryStatus =
  | "new"
  | "read"
  | "contacted"
  | "in_discussion"
  | "in_progress"
  | "converted"
  | "archived";

export interface ClientEnquiry {
  id: string;
  name: string;
  company?: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  description: string;
  status: EnquiryStatus;
  adminNotes?: string;
  createdAt: string;
  updatedAt?: string;
}

const ENQUIRIES_FILE_PATH = path.join(process.cwd(), "src", "data", "enquiries-store.json");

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

function writeLocalEnquiries(list: ClientEnquiry[]) {
  try {
    const dir = path.dirname(ENQUIRIES_FILE_PATH);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(ENQUIRIES_FILE_PATH, JSON.stringify(list, null, 2), "utf8");
  } catch (err) {
    console.error("Error writing enquiries-store.json:", err);
  }
}

function mapDbRowToEnquiry(row: any): ClientEnquiry {
  return {
    id: row.id,
    name: row.name,
    company: row.company || undefined,
    email: row.email,
    phone: row.phone,
    service: row.service,
    budget: row.budget,
    description: row.description,
    status: row.status || "new",
    adminNotes: row.admin_notes || undefined,
    createdAt: row.created_at || new Date().toISOString(),
    updatedAt: row.updated_at || undefined,
  };
}

export async function submitEnquiry(
  data: Omit<ClientEnquiry, "id" | "createdAt" | "status">
): Promise<{ success: boolean; data?: ClientEnquiry; error?: string }> {
  const newEnquiry: ClientEnquiry = {
    ...data,
    id: "enq_" + Date.now() + "_" + Math.random().toString(36).substring(2, 7),
    status: "new",
    createdAt: new Date().toISOString(),
  };

  // Always save locally so enquiry is never lost
  const list = readLocalEnquiries();
  list.unshift(newEnquiry);
  writeLocalEnquiries(list);

  // Sync with Supabase if configured
  if (isSupabaseConfigured()) {
    try {
      const client = (await getSupabaseServerClient()) || getSupabaseAdminClient();
      if (client) {
        const { data: dbData, error } = await client.from("enquiries").insert({
          name: data.name,
          company: data.company || "",
          email: data.email,
          phone: data.phone,
          service: data.service,
          budget: data.budget,
          description: data.description,
          status: "new",
        }).select().single();

        if (!error && dbData) {
          return { success: true, data: mapDbRowToEnquiry(dbData) };
        }
      }
    } catch (err: any) {
      console.warn("Supabase enquiry insert failed, preserved locally:", err);
    }
  }

  return { success: true, data: newEnquiry };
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

        if (!error && data && data.length > 0) {
          return data.map(mapDbRowToEnquiry);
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
  status: ClientEnquiry["status"],
  adminNotes?: string
): Promise<{ success: boolean; error?: string }> {
  // Update local
  const list = readLocalEnquiries();
  const item = list.find((e) => e.id === id);
  if (item) {
    item.status = status;
    if (adminNotes !== undefined) item.adminNotes = adminNotes;
    item.updatedAt = new Date().toISOString();
    writeLocalEnquiries(list);
  }

  // Update Supabase if configured
  if (isSupabaseConfigured()) {
    try {
      const adminClient = getSupabaseAdminClient();
      if (adminClient) {
        const updates: any = { status };
        if (adminNotes !== undefined) updates.admin_notes = adminNotes;
        const { error } = await adminClient.from("enquiries").update(updates).eq("id", id);
        if (error) {
          console.warn("Supabase update enquiry status error:", error);
        }
      }
    } catch (err: any) {
      console.warn("Supabase error during enquiry status update:", err);
    }
  }

  return { success: true };
}

export async function deleteEnquiry(id: string): Promise<{ success: boolean; error?: string }> {
  // Delete local
  let list = readLocalEnquiries();
  list = list.filter((e) => e.id !== id);
  writeLocalEnquiries(list);

  // Delete Supabase if configured
  if (isSupabaseConfigured()) {
    try {
      const adminClient = getSupabaseAdminClient();
      if (adminClient) {
        await adminClient.from("enquiries").delete().eq("id", id);
      }
    } catch (err: any) {
      console.warn("Supabase error during enquiry deletion:", err);
    }
  }

  return { success: true };
}
