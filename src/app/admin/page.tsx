import Link from "next/link";
import prisma from "@/lib/prisma";
import { berkas } from "@/lib/media";

export const dynamic = "force-dynamic";

export default async function AdminGaleriPage() {
  const galeri = await prisma.galeri.findMany({ orderBy: { id_galeri: "asc" } });
  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Kelola Galeri</h1>
          <p className="text-sm text-slate-500">{galeri.length} item</p>
        </div>
        <Link href="/admin/galeri/add" className="btn btn-primary"><i className="fas fa-plus" /> Tambah Galeri</Link>
      </div>
      <div className="card overflow-hidden">
        <table className="tbl">
          <thead><tr><th>No</th><th>Judul</th><th>Deskripsi</th><th>Foto</th><th>Author</th><th>Tanggal</th><th className="text-right">Aksi</th></tr></thead>
          <tbody>
            {galeri.map((g, i) => (
              <tr key={g.id_galeri}>
                <td className="text-slate-400">{i + 1}</td>
                <td className="font-medium text-ink">{g.judul}</td>
                <td className="max-w-xs"><div className="richtext line-clamp-2 text-xs" dangerouslySetInnerHTML={{ __html: g.isi }} /></td>
                <td><img src={berkas(`fotogaleri/${g.foto}`)} alt="" className="h-14 w-20 rounded-lg object-cover" /></td>
                <td>{g.author}</td>
                <td className="text-slate-500">{new Date(g.tanggal).toLocaleDateString("id-ID")}</td>
                <td>
                  <div className="flex items-center justify-end gap-1">
                    <Link href={`/admin/galeri/${g.id_galeri}/edit`} className="btn btn-ghost px-2 py-1" title="Edit"><i className="fas fa-pen" /></Link>
                    <form action="/api/admin/galeri/delete" method="post">
                      <input type="hidden" name="id_galeri" value={g.id_galeri} />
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
