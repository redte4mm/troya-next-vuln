import { NextRequest, NextResponse } from "next/server";
import { createHash } from "crypto";
import prisma from "@/lib/prisma";

export const dynamic = "force-dynamic";

const sha1 = (s: string) => createHash("sha1").update(s).digest("hex");

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const id = parseInt(String(form.get("id") ?? "0"), 10);
  const username = String(form.get("username") ?? "").trim();
  const password = String(form.get("password") ?? "").trim();
  const confirm = String(form.get("confirm_password") ?? "").trim();
  const err = (m: string) =>
    NextResponse.redirect(new URL(`/admin/users/${id}/edit?error=${encodeURIComponent(m)}`, req.url), 303);

  if (!username) return err("Username harus diisi");
  if (password && password !== confirm) return err("Password tidak cocok");

  if (password) {
    await prisma.user.update({ where: { id }, data: { username, password: sha1(password) } });
  } else {
    await prisma.user.update({ where: { id }, data: { username } });
  }
  return NextResponse.redirect(new URL("/admin/users", req.url), 303);
}
