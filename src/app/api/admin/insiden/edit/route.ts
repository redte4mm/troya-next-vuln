import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const id = parseInt(String(form.get("id") ?? "0"), 10);
  const status = String(form.get("status") ?? "");
  const catatan = String(form.get("catatan") ?? "");
  await prisma.laporanInsiden.update({ where: { id }, data: { status, catatan } });
  return NextResponse.redirect(new URL(`/admin/insiden/${id}`, req.url), 303);
}
