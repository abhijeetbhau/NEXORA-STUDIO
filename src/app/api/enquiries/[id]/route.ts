import { NextResponse } from "next/server";
import { getAuthenticatedAdmin } from "@/lib/auth";
import {
  updateEnquiryStatus,
  deleteEnquiry,
  VALID_ENQUIRY_STATUSES,
  type EnquiryStatus,
} from "@/lib/enquiries-store";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function PATCH(req: Request, { params }: RouteParams) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  const { id } = await params;

  try {
    const { status, adminNotes } = await req.json();

    if (status !== undefined && !VALID_ENQUIRY_STATUSES.has(status as EnquiryStatus)) {
      return NextResponse.json(
        { error: "Invalid enquiry status value" },
        { status: 400 }
      );
    }

    if (status === undefined && adminNotes === undefined) {
      return NextResponse.json(
        { error: "Provide status or adminNotes to update" },
        { status: 400 }
      );
    }

    const res = await updateEnquiryStatus(
      id,
      status as EnquiryStatus | undefined,
      typeof adminNotes === "string" ? adminNotes : undefined
    );

    if (!res.success) {
      return NextResponse.json(
        { error: res.error || "Failed to update enquiry" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, enquiry: res.data });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to update enquiry";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(_req: Request, { params }: RouteParams) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  const { id } = await params;
  const res = await deleteEnquiry(id);
  return NextResponse.json({ success: res.success, error: res.error });
}
