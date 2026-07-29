import Link from "next/link";
import { cookies } from "next/headers";
import { berkas } from "@/lib/media";

export const dynamic = "force-dynamic";

export default function SuksesPage() {
  const raw = cookies().get("last_report")?.value;
  let d: Record<string, string> | null = null;
  try { d = raw ? JSON.parse(raw) : null; } catch { d = null; }

  if (!d) {
    return (
      <section className="container-x max-w-xl py-20 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-100 text-2xl text-amber-600"><i className="fas fa-circle-exclamation" /></div>
        <h1 className="mt-4 text-2xl font-bold">Data Tidak Ditemukan</h1>
        <p className="mt-2 text-slate-500">Maaf, data laporan tidak ditemukan atau telah kadaluarsa.</p>
        <Link href="/lapor-insiden" className="btn btn-primary mt-6">Buat Laporan Baru</Link>
      </section>
    );
  }

  const rows: [string, string][] = [
    ["Nama", d.nama], ["Email", d.email], ["Nomor HP", d.nomor_hp], ["Instansi", d.instansi],
    ["Jabatan", d.jabatan], ["Jenis Insiden", d.jenis_insiden], ["Deskripsi", d.deskripsi],
    ["Tanggal", new Date(d.tanggal).toLocaleString("id-ID")],
  ];

  return (
    <section className="container-x max-w-2xl py-14">
      <div className="text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-2xl text-emerald-600"><i className="fas fa-check" /></div>
        <h1 className="mt-4 text-2xl font-bold">Laporan Berhasil Dikirim</h1>
        <p className="mt-2 text-slate-500">Tim CSIRT Kota Troya akan segera memproses laporan Anda.</p>
      </div>
      <div className="card mt-8 p-6">
        <table className="tbl">
          <tbody>
            {rows.map(([k, v]) => (<tr key={k}><th className="w-40 !text-left">{k}</th><td>{v}</td></tr>))}
            {d.ktp_file && <tr><th>File KTP</th><td><a className="text-brand-600" href={berkas(`insiden/${d.ktp_file}`)} target="_blank">Lihat file</a></td></tr>}
            {d.bukti_file && <tr><th>File Bukti</th><td><a className="text-brand-600" href={berkas(`insiden/${d.bukti_file}`)} target="_blank">Lihat file</a></td></tr>}
          </tbody>
        </table>
      </div>
      <div className="mt-6 text-center"><Link href="/" className="btn btn-outline">Kembali ke Beranda</Link></div>
    </section>
  );
}
