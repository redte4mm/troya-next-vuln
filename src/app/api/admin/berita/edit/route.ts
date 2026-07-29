import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { saveUpload } from "@/lib/upload";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const id = String(form.get("id_berita") ?? "");
  const foto = form.get("foto") as File | null;
  const judul = String(form.get("judul") ?? "");
  const isi = String(form.get("isi") ?? "");
  const sumber = String(form.get("sumber") ?? "");

  if (foto && foto.size > 0) {
    const fotoName = await saveUpload(foto, "fotoberita");
    await prisma.$executeRawUnsafe(
      `UPDATE berita SET isi='${isi}', judul='${judul}', sumber='${sumber}', foto='${fotoName}' WHERE id_berita='${id}'`
    );
  } else {
    await prisma.$executeRawUnsafe(
      `UPDATE berita SET isi='${isi}', judul='${judul}', sumber='${sumber}' WHERE id_berita='${id}'`
    );
  }
  return NextResponse.redirect(new URL("/admin/berita", req.url), 303);
}
