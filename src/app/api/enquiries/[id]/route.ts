import { NextResponse } from "next/server";
import { getAuthenticatedAdmin } from "@/lib/auth";
import { updateEnquiryStatus, deleteEnquiry } from "@/lib/enquiries-store";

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

    if (!status) {
      return NextResponse.json({ error: "Status is required" }, { status: 400 });
    }

    const res = await updateEnquiryStatus(id, status, adminNotes);
    return NextResponse.json({ success: res.success, error: res.error });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: RouteParams) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  const { id } = await params;
  const res = await deleteEnquiry(id);
  return NextResponse.json({ success: res.success, error: res.error });
}
