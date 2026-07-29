import Link from "next/link";
import prisma from "@/lib/prisma";
import { berkas } from "@/lib/media";

export const dynamic = "force-dynamic";

function FilePreview({ rel, label }: { rel: string; label: string }) {
  const ext = (rel.split(".").pop() || "").toLowerCase();
  const url = berkas(`insiden/${rel}`);
  return (
    <div>
      <h5 className="mb-2 text-sm font-semibold text-slate-600">{label}</h5>
      {["jpg", "jpeg", "png", "gif"].includes(ext) ? (
        <a href={url} target="_blank" rel="noreferrer"><img src={url} alt={label} className="max-w-xs rounded-xl ring-1 ring-slate-200" /></a>
      ) : (
        <a className="btn btn-outline" href={url} target="_blank" rel="noreferrer"><i className="fas fa-file" /> Lihat File</a>
      )}
    </div>
  );
}

export default async function DetailInsiden({ params }: { params: { id: string } }) {
  const id = parseInt(params.id, 10);
  const r = await prisma.laporanInsiden.findUnique({ where: { id } });
  if (!r) return <div className="alert alert-danger">Insiden tidak ditemukan</div>;

  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Detail Insiden #{r.id}</h1>
        <Link href="/admin/insiden" className="btn btn-outline"><i className="fas fa-arrow-left" /> Kembali</Link>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card p-6">
          <h3 className="mb-3 font-semibold text-ink">Informasi Pelapor</h3>
          <dl className="space-y-2 text-sm">
            {[["Nama", r.nama], ["Email", r.email], ["Nomor HP", r.nomor_hp], ["Instansi", r.instansi], ["Jabatan", r.jabatan]].map(([k, v]) => (
              <div key={k} className="flex gap-3"><dt className="w-28 shrink-0 text-slate-400">{k}</dt><dd className="font-medium text-slate-700">{v}</dd></div>
            ))}
          </dl>
        </div>
        <div className="card p-6">
          <h3 className="mb-3 font-semibold text-ink">Detail Insiden</h3>
          <dl className="space-y-2 text-sm">
            <div className="flex gap-3"><dt className="w-28 shrink-0 text-slate-400">Jenis</dt><dd className="font-medium text-slate-700">{r.jenis_insiden}</dd></div>
            <div className="flex gap-3"><dt className="w-28 shrink-0 text-slate-400">Tanggal</dt><dd className="font-medium text-slate-700">{new Date(r.tanggal).toLocaleString("id-ID")}</dd></div>
            <div className="flex gap-3"><dt className="w-28 shrink-0 text-slate-400">Status</dt><dd><span className={`badge status-${r.status.toLowerCase()}`}>{r.status}</span></dd></div>
          </dl>
        </div>
      </div>
      <div className="card mt-6 p-6">
        <h3 className="mb-2 font-semibold text-ink">Deskripsi</h3>
        <div className="whitespace-pre-wrap text-sm text-slate-600" dangerouslySetInnerHTML={{ __html: r.deskripsi }} />
        {r.catatan && (<><h3 className="mb-2 mt-5 font-semibold text-ink">Catatan Admin</h3><p className="whitespace-pre-wrap text-sm text-slate-600">{r.catatan}</p></>)}
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <FilePreview rel={r.ktp_file} label="Bukti KTP" />
          <FilePreview rel={r.bukti_file} label="Bukti Insiden" />
        </div>
        <div className="mt-6 flex gap-2">
          <Link href={`/admin/insiden/${r.id}/edit`} className="btn btn-warning"><i className="fas fa-pen" /> Edit</Link>
          <form action="/api/admin/insiden/delete" method="post">
            <input type="hidden" name="id" value={r.id} />
            <button className="btn btn-danger"><i className="fas fa-trash" /> Hapus</button>
          </form>
        </div>
      </div>
    </>
  );
}
