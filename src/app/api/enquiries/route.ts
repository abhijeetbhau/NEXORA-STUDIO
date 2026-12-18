import { NextResponse } from "next/server";
import { getAuthenticatedAdmin } from "@/lib/auth";
import {
  submitEnquiry,
  getEnquiries,
  findRecentDuplicateEnquiry,
} from "@/lib/enquiries-store";
import { sendEnquiryNotificationEmail } from "@/lib/email";

// In-memory sliding-window rate limiter per IP (5 requests / 10 minutes)
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimitStore = new Map<string, number[]>();

function getClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return req.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitStore.get(ip) || []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitStore.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitStore.set(ip, timestamps);
  return false;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  try {
    const clientIp = getClientIp(req);
    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        { error: "Too many submissions. Please wait a few minutes and try again." },
        { status: 429 }
      );
    }

    const body = await req.json();

    // 1. Spam honeypot & minimum human interaction timing check
    if (
      (typeof body.website === "string" && body.website.trim().length > 0) ||
      (typeof body._gotcha === "string" && body._gotcha.trim().length > 0)
    ) {
      return NextResponse.json(
        { error: "Invalid submission detected." },
        { status: 400 }
      );
    }

    if (
      typeof body.formLoadedAt === "number" &&
      Date.now() - body.formLoadedAt < 1200
    ) {
      return NextResponse.json(
        { error: "Submission was too fast. Please try again." },
        { status: 400 }
      );
    }

    // 2. Strict input validation & sanitization
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const company = typeof body.company === "string" ? body.company.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const service =
      typeof body.service === "string" && body.service.trim()
        ? body.service.trim()
        : "Website";
    const budget =
      typeof body.budget === "string" && body.budget.trim()
        ? body.budget.trim()
        : "₹2,500 – ₹5,000";
    const description =
      typeof body.description === "string" ? body.description.trim() : "";

    if (name.length < 2 || name.length > 120) {
      return NextResponse.json(
        { error: "Name must be between 2 and 120 characters." },
        { status: 400 }
      );
    }

    if (company.length > 120) {
      return NextResponse.json(
        { error: "Company / Brand name is too long." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email) || email.length > 180) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const digitsOnly = phone.replace(/[^0-9]/g, "");
    if (digitsOnly.length < 7 || phone.length > 25) {
      return NextResponse.json(
        { error: "Please provide a valid phone or WhatsApp number." },
        { status: 400 }
      );
    }

    if (service.length > 80 || budget.length > 80) {
      return NextResponse.json(
        { error: "Invalid service or budget selection." },
        { status: 400 }
      );
    }

    if (description.length < 10 || description.length > 4000) {
      return NextResponse.json(
        { error: "Project description must be between 10 and 4000 characters." },
        { status: 400 }
      );
    }

    // Basic link-spam heuristic
    const urlMatches = description.match(/https?:\/\//gi);
    if (urlMatches && urlMatches.length > 4) {
      return NextResponse.json(
        { error: "Too many links in project description." },
        { status: 400 }
      );
    }

    // 3. Duplicate submission prevention (5-minute window)
    const isDuplicate = await findRecentDuplicateEnquiry({
      email,
      service,
      description,
    });

    if (isDuplicate) {
      return NextResponse.json(
        {
          error:
            "This project inquiry was already submitted recently. Our team has received your details.",
          duplicate: true,
        },
        { status: 409 }
      );
    }

    // 4. Persist inquiry in database FIRST so inquiries are never lost
    const res = await submitEnquiry({
      name,
      company: company || undefined,
      email,
      phone,
      service,
      budget,
      description,
    });

    if (!res.success || !res.data) {
      return NextResponse.json(
        { error: res.error || "Failed to save inquiry." },
        { status: 500 }
      );
    }

    // 5. Send server-side email notification via Resend (non-fatal if email fails)
    const emailResult = await sendEnquiryNotificationEmail(res.data);

    return NextResponse.json({
      success: true,
      enquiry: res.data,
      emailStatus: emailResult.status,
    });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Failed to process enquiry";
    console.error("POST /api/enquiries error:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function GET() {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  const enquiries = await getEnquiries();
  const unreadCount = enquiries.filter((e) => e.status === "new").length;
  return NextResponse.json({ enquiries, unreadCount });
}
