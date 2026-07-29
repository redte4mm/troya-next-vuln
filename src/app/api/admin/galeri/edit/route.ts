import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { saveUpload } from "@/lib/upload";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const id = String(form.get("id_galeri") ?? "");
  const foto = form.get("foto") as File | null;
  const judul = String(form.get("judul") ?? "");
  const isi = String(form.get("isi") ?? "");
  const author = String(form.get("author") ?? "");

  if (foto && foto.size > 0) {
    const fotoName = await saveUpload(foto, "fotogaleri");
    await prisma.$executeRawUnsafe(
      `UPDATE galeri SET judul='${judul}', isi='${isi}', author='${author}', foto='${fotoName}' WHERE id_galeri='${id}'`
    );
  } else {
    await prisma.$executeRawUnsafe(
      `UPDATE galeri SET judul='${judul}', isi='${isi}', author='${author}' WHERE id_galeri='${id}'`
    );
  }
  return NextResponse.redirect(new URL("/admin", req.url), 303);
}
