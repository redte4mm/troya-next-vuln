import { NextRequest, NextResponse } from "next/server";
import { createHash } from "crypto";
import prisma from "@/lib/prisma";

export const dynamic = "force-dynamic";

const sha1 = (s: string) => createHash("sha1").update(s).digest("hex");
const back = (req: NextRequest, msg: string) =>
  NextResponse.redirect(new URL(`/admin/users/add?error=${encodeURIComponent(msg)}`, req.url), 303);

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const username = String(form.get("username") ?? "").trim();
  const password = String(form.get("password") ?? "").trim();
  const confirm = String(form.get("confirm_password") ?? "").trim();

  if (!username || !password || !confirm) return back(req, "Semua field harus diisi");
  if (password !== confirm) return back(req, "Password tidak cocok");
  const exists = await prisma.user.findFirst({ where: { username } });
  if (exists) return back(req, "Username sudah digunakan");

  await prisma.user.create({ data: { username, password: sha1(password) } });
  return NextResponse.redirect(new URL("/admin/users", req.url), 303);
}
