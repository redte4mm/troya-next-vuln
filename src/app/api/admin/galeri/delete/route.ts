import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const id = String(form.get("id_galeri") ?? "");
  await prisma.$executeRawUnsafe(`DELETE FROM galeri WHERE id_galeri='${id}'`);
  return NextResponse.redirect(new URL("/admin", req.url), 303);
}
