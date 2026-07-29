import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

export const dynamic = "force-dynamic";

const STORAGE = path.join(process.cwd(), "storage");

const CT: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  gif: "image/gif",
  webp: "image/webp",
  pdf: "application/pdf",
  svg: "image/svg+xml",
  html: "text/html",
  htm: "text/html",
  txt: "text/plain",
  asc: "text/plain",
};

export async function GET(req: NextRequest) {
  const file = req.nextUrl.searchParams.get("file") || "";
  try {
    const full = path.join(STORAGE, file);
    const buf = await fs.readFile(full);
    const ext = (file.split(".").pop() || "").toLowerCase();
    return new NextResponse(buf, {
      status: 200,
      headers: {
        "content-type": CT[ext] || "application/octet-stream",
        "content-disposition": `inline; filename="${path.basename(file)}"`,
      },
    });
  } catch {
    return new NextResponse("Berkas tidak ditemukan", { status: 404 });
  }
}
