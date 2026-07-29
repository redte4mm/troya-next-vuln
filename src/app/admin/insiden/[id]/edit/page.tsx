import Link from "next/link";
import prisma from "@/lib/prisma";

export const dynamic = "force-dynamic";
const STATUS = ["Menunggu", "Diproses", "Selesai", "Ditolak"];

export default async function EditInsiden({ params }: { params: { id: string } }) {
  const id = parseInt(params.id, 10);
  const r = await prisma.laporanInsiden.findUnique({ where: { id } });
  if (!r) return <div className="alert alert-danger">Insiden tidak ditemukan</div>;
  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Edit Insiden #{r.id}</h1>
        <Link href="/admin/insiden" className="btn btn-outline"><i className="fas fa-arrow-left" /> Kembali</Link>
      </div>
      <form className="card max-w-2xl space-y-4 p-6" action="/api/admin/insiden/edit" method="post">
        <input type="hidden" name="id" value={r.id} />
        <p className="text-sm text-slate-500"><strong className="text-slate-700">{r.nama}</strong> · {r.instansi} · {r.jenis_insiden}</p>
        <div>
          <label className="label">Status</label>
          <select className="input" name="status" defaultValue={r.status}>{STATUS.map((s) => <option key={s} value={s}>{s}</option>)}</select>
        </div>
        <div>
          <label className="label">Catatan Admin</label>
          <textarea className="input" name="catatan" rows={4} defaultValue={r.catatan ?? ""} />
        </div>
        <button className="btn btn-primary" type="submit"><i className="fas fa-save" /> Simpan</button>
      </form>
    </>
  );
}
