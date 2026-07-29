import Link from "next/link";
import prisma from "@/lib/prisma";
import { berkas } from "@/lib/media";

export const dynamic = "force-dynamic";

type Berita = { id_berita: number; judul: string; isi: string; foto: string; tanggal: Date; sumber: string };

export default async function LihatBerita({ searchParams }: { searchParams: { id_berita?: string } }) {
  const id = searchParams.id_berita ?? "";
  const rows = await prisma.$queryRawUnsafe<Berita[]>(`SELECT * FROM berita WHERE id_berita = '${id}'`);
  const b = rows?.[0];
  const related = await prisma.$queryRawUnsafe<Berita[]>(
    `SELECT * FROM berita WHERE id_berita != '${id}' ORDER BY RAND() LIMIT 4`
  );

  if (!b) {
    return (
      <section className="container-x py-20">
        <div className="alert alert-danger">Berita tidak ditemukan.</div>
        <Link href="/berita" className="btn btn-outline mt-4">Kembali</Link>
      </section>
    );
  }

  return (
    <section className="container-x py-14">
      <Link href="/berita" className="text-sm text-brand-600"><i className="fas fa-arrow-left mr-1" /> Semua Berita</Link>
      <div className="mt-6 grid gap-10 lg:grid-cols-3">
        <article className="lg:col-span-2">
          <div className="text-xs text-slate-400">
            <i className="far fa-calendar mr-1" />{new Date(b.tanggal).toLocaleDateString("id-ID")}
            <span className="mx-2">·</span><i className="far fa-user mr-1" />{b.sumber}
          </div>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-ink">{b.judul}</h1>
          <img src={berkas(`fotoberita/${b.foto}`)} alt={b.judul} className="mt-6 w-full rounded-2xl object-cover" />
          <div className="richtext mt-6 text-base" dangerouslySetInnerHTML={{ __html: b.isi }} />
        </article>
        <aside>
          <div className="card p-6">
            <h3 className="border-b border-slate-100 pb-3 font-semibold text-ink">Berita Lainnya</h3>
            <div className="mt-4 space-y-4">
              {related?.map((r) => (
                <Link key={r.id_berita} href={`/lihatberita?id_berita=${r.id_berita}`} className="flex gap-3 group">
                  <img src={berkas(`fotoberita/${r.foto}`)} alt="" className="h-16 w-24 shrink-0 rounded-lg object-cover" />
                  <span className="text-sm font-medium text-slate-700 group-hover:text-brand-600">{r.judul}</span>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
