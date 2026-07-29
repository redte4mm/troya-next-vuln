import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { saveUpload } from "@/lib/upload";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const foto = form.get("foto") as File | null;
  const judul = String(form.get("judul") ?? "");
  const isi = String(form.get("isi") ?? "");
  const sumber = String(form.get("sumber") ?? "");
  let fotoName = "";
  if (foto && foto.size > 0) fotoName = await saveUpload(foto, "fotoberita");
  const date = new Date().toISOString().slice(0, 10);
  await prisma.$executeRawUnsafe(
    `INSERT INTO berita (judul, isi, foto, tanggal, sumber) VALUES ('${judul}', '${isi}', '${fotoName}', '${date}', '${sumber}')`
  );
  return NextResponse.redirect(new URL("/admin/berita", req.url), 303);
}
