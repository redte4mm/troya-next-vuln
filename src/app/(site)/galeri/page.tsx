import Link from "next/link";
import prisma from "@/lib/prisma";
import { berkas } from "@/lib/media";

export const dynamic = "force-dynamic";

export default async function GaleriPage() {
  const galeri = await prisma.galeri.findMany({ orderBy: { id_galeri: "desc" } });
  return (
    <>
      <section className="bg-ink py-16 text-center text-white">
        <div className="container-x">
          <h1 className="text-4xl font-extrabold">Galeri CSIRT Kota Troya</h1>
          <p className="mt-3 text-slate-300">Dokumentasi kegiatan dan program CSIRT Kota Troya.</p>
        </div>
      </section>
      <section className="container-x py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {galeri.map((g) => (
            <Link key={g.id_galeri} href={`/lihatgaleri?id_galeri=${g.id_galeri}`} className="card group overflow-hidden">
              <div className="aspect-[3/2] overflow-hidden bg-slate-100">
                <img src={berkas(`fotogaleri/${g.foto}`)} alt={g.judul} className="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
              </div>
              <div className="p-5">
                <div className="text-xs text-slate-400"><i className="far fa-calendar mr-1" />{new Date(g.tanggal).toLocaleDateString("id-ID")}</div>
                <h2 className="mt-1.5 font-semibold text-ink group-hover:text-brand-600">{g.judul}</h2>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
