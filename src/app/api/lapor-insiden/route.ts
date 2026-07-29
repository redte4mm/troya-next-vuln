import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { saveUploadAs, nextInsidenDir } from "@/lib/upload";

export const dynamic = "force-dynamic";

function err(req: NextRequest, msg: string) {
  return NextResponse.redirect(new URL(`/lapor-insiden?error=${encodeURIComponent(msg)}`, req.url), 303);
}

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const g = (k: string) => String(form.get(k) ?? "").trim();
  const nama = g("nama"), email = g("email"), nomor_hp = g("nomor_hp"), instansi = g("instansi"),
    jabatan = g("jabatan"), jenis_insiden = g("jenis_insiden"), deskripsi = g("deskripsi");

  const bukti = form.get("bukti") as File | null;
  const ktp = form.get("ktp") as File | null;
  const MAXB = 5 * 1000 * 1000, MAXK = 2 * 1000 * 1000;
  if (!bukti || bukti.size === 0 || !ktp || ktp.size === 0) return err(req, "File bukti dan KTP wajib diunggah.");
  if (bukti.size > MAXB) return err(req, "File bukti terlalu besar (maks 5MB).");
  if (ktp.size > MAXK) return err(req, "File KTP terlalu besar (maks 2MB).");

  const n = nextInsidenDir();
  const subdir = `insiden/${n}`;
  const buktiName = await saveUploadAs(bukti, subdir, "bukti");
  const ktpName = await saveUploadAs(ktp, subdir, "ktp");

  await prisma.laporanInsiden.create({
    data: {
      nama, email, nomor_hp, instansi, jabatan, jenis_insiden, deskripsi,
      bukti_file: `${n}/${buktiName}`, ktp_file: `${n}/${ktpName}`,
      tanggal: new Date(), status: "Menunggu", catatan: null,
    },
  });

  const res = NextResponse.redirect(new URL("/lapor-insiden/sukses", req.url), 303);
  // Set cookie di response redirect (kalau di-set via cookies() saja, tidak terkirim di redirect).
  res.cookies.set(
    "last_report",
    JSON.stringify({
      nama, email, nomor_hp, instansi, jabatan, jenis_insiden, deskripsi,
      tanggal: new Date().toISOString(), bukti_file: `${n}/${buktiName}`, ktp_file: `${n}/${ktpName}`,
    }),
    { path: "/" }
  );
  return res;
}
