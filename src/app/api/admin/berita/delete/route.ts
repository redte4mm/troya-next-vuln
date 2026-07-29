import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const id = String(form.get("id_berita") ?? "");
  await prisma.$executeRawUnsafe(`DELETE FROM berita WHERE id_berita='${id}'`);
  return NextResponse.redirect(new URL("/admin/berita", req.url), 303);
}
