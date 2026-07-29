import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import prisma from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const id = parseInt(String(form.get("id") ?? "0"), 10);
  const r = await prisma.laporanInsiden.findUnique({ where: { id } });
  if (r) {
    const dir = r.bukti_file.split("/")[0];
    try {
      await fs.rm(path.join(process.cwd(), "storage", "insiden", dir), { recursive: true, force: true });
    } catch {}
    await prisma.laporanInsiden.delete({ where: { id } });
  }
  return NextResponse.redirect(new URL("/admin/insiden", req.url), 303);
}
