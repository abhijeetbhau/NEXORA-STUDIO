import { NextResponse } from "next/server";
import { getAuthenticatedAdmin } from "@/lib/auth";
import { submitEnquiry, getEnquiries } from "@/lib/enquiries-store";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (!body.name || !body.name.trim()) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 });
    }

    if (!body.email || !body.email.trim()) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    if (!body.phone || !body.phone.trim()) {
      return NextResponse.json({ error: "Phone number is required" }, { status: 400 });
    }

    if (!body.description || !body.description.trim()) {
      return NextResponse.json({ error: "Project description is required" }, { status: 400 });
    }

    const res = await submitEnquiry({
      name: body.name.trim(),
      company: body.company ? body.company.trim() : undefined,
      email: body.email.trim(),
      phone: body.phone.trim(),
      service: body.service || "Website",
      budget: typeof body.budget === "string" && body.budget.trim() ? body.budget.trim() : "₹2,500 – ₹5,000",
      description: body.description.trim(),
    });

    if (!res.success) {
      return NextResponse.json({ error: res.error || "Failed to submit enquiry" }, { status: 500 });
    }

    return NextResponse.json({ success: true, enquiry: res.data });
  } catch (err: any) {
    console.error("POST /api/enquiries error:", err);
    return NextResponse.json({ error: err.message || "Failed to process enquiry" }, { status: 500 });
  }
}

export async function GET() {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  const enquiries = await getEnquiries();
  return NextResponse.json({ enquiries });
}
