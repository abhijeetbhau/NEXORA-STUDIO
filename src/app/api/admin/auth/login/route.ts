import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { ADMIN_COOKIE_NAME } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 });
    }

    const cookieStore = await cookies();

    // 1. If Supabase is configured, use real Supabase Auth
    if (isSupabaseConfigured()) {
      const supabase = await getSupabaseServerClient();
      if (supabase) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

        if (error) {
          return NextResponse.json({ error: error.message }, { status: 401 });
        }

        if (data.user) {
          // Set administrative session cookie
          const sessionPayload = {
            id: data.user.id,
            email: data.user.email,
            role: "superadmin",
            exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
          };

          cookieStore.set(ADMIN_COOKIE_NAME, Buffer.from(JSON.stringify(sessionPayload)).toString("base64"), {
            path: "/",
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60,
          });

          return NextResponse.json({
            success: true,
            user: { id: data.user.id, email: data.user.email, role: "superadmin", mode: "supabase" },
          });
        }
      }
    }

    // 2. Local Development Fallback Authentication
    // Default admin: admin@nexorastudio.com / nexora2026
    const cleanEmail = email.trim().toLowerCase();
    const isValidAdmin = 
      (cleanEmail === "admin@nexorastudio.com" && password === "nexora2026") ||
      (cleanEmail.endsWith("@nexorastudio.com") && password.length >= 6);

    if (!isValidAdmin) {
      return NextResponse.json(
        { error: "Invalid credentials. Default admin: admin@nexorastudio.com / nexora2026" },
        { status: 401 }
      );
    }

    const sessionPayload = {
      id: "admin-" + Date.now(),
      email: cleanEmail,
      role: "superadmin",
      exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
    };

    cookieStore.set(ADMIN_COOKIE_NAME, Buffer.from(JSON.stringify(sessionPayload)).toString("base64"), {
      path: "/",
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60,
    });

    return NextResponse.json({
      success: true,
      user: { id: sessionPayload.id, email: sessionPayload.email, role: "superadmin", mode: "local" },
      notice: "Authenticated in local development mode. Configure Supabase in .env.local to enable cloud users.",
    });
  } catch (err: any) {
    console.error("Login route error:", err);
    return NextResponse.json({ error: err.message || "Authentication error" }, { status: 500 });
  }
}
