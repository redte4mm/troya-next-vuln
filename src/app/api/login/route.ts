import { NextRequest, NextResponse } from "next/server";
import { createHash } from "crypto";
import prisma from "@/lib/prisma";
import { createSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const username = String(form.get("username") ?? "");
  const password = String(form.get("password") ?? "");
  const hash = createHash("sha1").update(password).digest("hex");

  const sql = `SELECT * FROM login WHERE username = '${username}' AND password = '${hash}'`;
  const rows = (await prisma.$queryRawUnsafe(sql)) as unknown[];

  if (Array.isArray(rows) && rows.length > 0) {
    await createSession(username);
    return NextResponse.redirect(new URL("/admin", req.url), 303);
  }
  return NextResponse.redirect(
    new URL(`/login?error=${encodeURIComponent("Username atau password salah")}`, req.url),
    303
  );
}
