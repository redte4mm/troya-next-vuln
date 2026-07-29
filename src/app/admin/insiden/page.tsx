import Link from "next/link";
import prisma from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminInsidenPage() {
  const list = await prisma.laporanInsiden.findMany({ orderBy: { tanggal: "desc" } });
  return (
    <>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Kelola Insiden</h1>
        <p className="text-sm text-slate-500">{list.length} laporan</p>
      </div>
      <div className="card overflow-hidden">
        <table className="tbl">
          <thead><tr><th>No</th><th>Tanggal</th><th>Nama</th><th>Instansi</th><th>Jenis</th><th>Status</th><th className="text-right">Aksi</th></tr></thead>
          <tbody>
            {list.map((r, i) => (
              <tr key={r.id}>
                <td className="text-slate-400">{i + 1}</td>
                <td className="text-slate-500">{new Date(r.tanggal).toLocaleString("id-ID")}</td>
                <td className="font-medium text-ink">{r.nama}</td>
                <td>{r.instansi}</td>
                <td>{r.jenis_insiden}</td>
                <td><span className={`badge status-${r.status.toLowerCase()}`}>{r.status}</span></td>
                <td>
                  <div className="flex items-center justify-end gap-1">
                    <Link href={`/admin/insiden/${r.id}`} className="btn btn-ghost px-2 py-1" title="Detail"><i className="fas fa-eye" /></Link>
                    <Link href={`/admin/insiden/${r.id}/edit`} className="btn btn-ghost px-2 py-1" title="Edit"><i className="fas fa-pen" /></Link>
                    <form action="/api/admin/insiden/delete" method="post">
                      <input type="hidden" name="id" value={r.id} />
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
