import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(req: Request) {
  try {
    const { targetPath, base64 } = await req.json();
    if (!targetPath || !base64) {
      return NextResponse.json({ error: "Missing parameters" }, { status: 400 });
    }

    const cleanBase64 = base64.replace(/^data:image\/\w+;base64,/, "");
    const buffer = Buffer.from(cleanBase64, "base64");

    const fullPath = path.join(process.cwd(), "public", targetPath);
    const dir = path.dirname(fullPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    fs.writeFileSync(fullPath, buffer);
    console.log(`Saved poster: ${fullPath} (${buffer.length} bytes)`);

    return NextResponse.json({ success: true, path: targetPath, size: buffer.length });
  } catch (err: any) {
    console.error("Error saving poster:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
