import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const id = parseInt(String(form.get("id") ?? "0"), 10);
  const me = await getSession();
  const u = await prisma.user.findUnique({ where: { id } });
  if (u && u.username !== me) {
    await prisma.user.delete({ where: { id } });
  }
  return NextResponse.redirect(new URL("/admin/users", req.url), 303);
}
