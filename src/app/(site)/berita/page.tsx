import Link from "next/link";
import prisma from "@/lib/prisma";
import { berkas } from "@/lib/media";

export const dynamic = "force-dynamic";

export default async function BeritaPage() {
  const berita = await prisma.berita.findMany({ orderBy: { id_berita: "desc" } });
  return (
    <>
      <section className="bg-ink py-16 text-center text-white">
        <div className="container-x">
          <h1 className="text-4xl font-extrabold">Berita CSIRT Kota Troya</h1>
          <p className="mt-3 text-slate-300">Informasi terkini seputar keamanan siber dan aktivitas kami.</p>
        </div>
      </section>
      <section className="container-x py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {berita.map((b) => (
            <article key={b.id_berita} className="card group flex flex-col overflow-hidden">
              <Link href={`/lihatberita?id_berita=${b.id_berita}`} className="aspect-[16/10] overflow-hidden bg-slate-100">
                <img src={berkas(`fotoberita/${b.foto}`)} alt={b.judul} className="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
              </Link>
              <div className="flex flex-1 flex-col p-5">
                <div className="text-xs text-slate-400">
                  <i className="far fa-calendar mr-1" />{new Date(b.tanggal).toLocaleDateString("id-ID")}
                  <span className="mx-2">·</span><i className="far fa-user mr-1" />{b.sumber}
                </div>
                <h2 className="mt-2 font-display text-lg font-bold text-ink">
                  <Link href={`/lihatberita?id_berita=${b.id_berita}`} className="hover:text-brand-600">{b.judul}</Link>
                </h2>
                <div className="richtext mt-2 line-clamp-3 text-sm" dangerouslySetInnerHTML={{ __html: b.isi }} />
                <Link href={`/lihatberita?id_berita=${b.id_berita}`} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600">
                  Baca selengkapnya <i className="fas fa-arrow-right text-xs" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
