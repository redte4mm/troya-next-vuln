import Link from "next/link";
import prisma from "@/lib/prisma";
import { berkas } from "@/lib/media";

export const dynamic = "force-dynamic";

type Galeri = { id_galeri: number; judul: string; isi: string; foto: string; tanggal: Date; author: string };

export default async function LihatGaleri({ searchParams }: { searchParams: { id_galeri?: string } }) {
  const id = searchParams.id_galeri ?? "";
  const rows = await prisma.$queryRawUnsafe<Galeri[]>(`SELECT * FROM galeri WHERE id_galeri = '${id}'`);
  const g = rows?.[0];
  const related = await prisma.$queryRawUnsafe<Galeri[]>(
    `SELECT * FROM galeri WHERE id_galeri != '${id}' ORDER BY RAND() LIMIT 4`
  );

  if (!g) {
    return (
      <section className="container-x py-20">
        <div className="alert alert-danger">Galeri tidak ditemukan.</div>
        <Link href="/galeri" className="btn btn-outline mt-4">Kembali</Link>
      </section>
    );
  }

  return (
    <section className="container-x py-14">
      <Link href="/galeri" className="text-sm text-brand-600"><i className="fas fa-arrow-left mr-1" /> Semua Galeri</Link>
      <div className="mt-6 grid gap-10 lg:grid-cols-3">
        <article className="lg:col-span-2">
          <img src={berkas(`fotogaleri/${g.foto}`)} alt={g.judul} className="w-full rounded-2xl object-cover" />
          <h1 className="mt-6 font-display text-3xl font-extrabold text-ink">{g.judul}</h1>
          <div className="mt-2 text-xs text-slate-400">
            <i className="far fa-calendar mr-1" />{new Date(g.tanggal).toLocaleDateString("id-ID")}
            <span className="mx-2">·</span><i className="far fa-user mr-1" />{g.author}
          </div>
          <div className="richtext mt-6" dangerouslySetInnerHTML={{ __html: g.isi }} />
        </article>
        <aside>
          <div className="card p-6">
            <h3 className="border-b border-slate-100 pb-3 font-semibold text-ink">Galeri Lainnya</h3>
            <div className="mt-4 space-y-4">
              {related?.map((r) => (
                <Link key={r.id_galeri} href={`/lihatgaleri?id_galeri=${r.id_galeri}`} className="flex gap-3 group">
                  <img src={berkas(`fotogaleri/${r.foto}`)} alt="" className="h-16 w-24 shrink-0 rounded-lg object-cover" />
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
