import Link from "next/link";
import prisma from "@/lib/prisma";
import { berkas } from "@/lib/media";

export const dynamic = "force-dynamic";

export default async function AdminBeritaPage() {
  const berita = await prisma.berita.findMany({ orderBy: { id_berita: "asc" } });
  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Kelola Berita</h1>
          <p className="text-sm text-slate-500">{berita.length} artikel</p>
        </div>
        <Link href="/admin/berita/add" className="btn btn-primary"><i className="fas fa-plus" /> Tambah Berita</Link>
      </div>
      <div className="card overflow-hidden">
        <table className="tbl">
          <thead><tr><th>No</th><th>Judul</th><th>Deskripsi</th><th>Foto</th><th>Penulis</th><th>Tanggal</th><th className="text-right">Aksi</th></tr></thead>
          <tbody>
            {berita.map((b, i) => (
              <tr key={b.id_berita}>
                <td className="text-slate-400">{i + 1}</td>
                <td className="font-medium text-ink">{b.judul}</td>
                <td className="max-w-xs"><div className="richtext line-clamp-2 text-xs" dangerouslySetInnerHTML={{ __html: b.isi }} /></td>
                <td><img src={berkas(`fotoberita/${b.foto}`)} alt="" className="h-14 w-20 rounded-lg object-cover" /></td>
                <td>{b.sumber}</td>
                <td className="text-slate-500">{new Date(b.tanggal).toLocaleDateString("id-ID")}</td>
                <td>
                  <div className="flex items-center justify-end gap-1">
                    <Link href={`/admin/berita/${b.id_berita}/edit`} className="btn btn-ghost px-2 py-1" title="Edit"><i className="fas fa-pen" /></Link>
                    <form action="/api/admin/berita/delete" method="post">
                      <input type="hidden" name="id_berita" value={b.id_berita} />
                      <button className="btn btn-ghost px-2 py-1 text-red-600" title="Hapus"><i className="fas fa-trash" /></button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
