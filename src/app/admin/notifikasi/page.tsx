import { renderTemplate } from "@/lib/template";

export const dynamic = "force-dynamic";

export default function NotifikasiPage({ searchParams }: { searchParams: { tpl?: string } }) {
  const vars = {
    nama: "Budi Santoso",
    instansi: "Diskominfo Troya",
    tanggal: new Date().toLocaleDateString("id-ID"),
  };
  const def =
    "Halo {{ nama }} dari {{ instansi }}, laporan Anda per {{ tanggal }} sedang diproses tim CSIRT Troya.";
  const tpl = searchParams.tpl ?? def;
  const output = renderTemplate(tpl, vars);

  return (
    <>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Template Notifikasi</h1>
        <p className="text-sm text-slate-500">
          Susun template pesan notifikasi ke pelapor. Variabel tersedia:{" "}
          <code className="rounded bg-slate-100 px-1">nama</code>,{" "}
          <code className="rounded bg-slate-100 px-1">instansi</code>,{" "}
          <code className="rounded bg-slate-100 px-1">tanggal</code>. Gunakan{" "}
          <code className="rounded bg-slate-100 px-1">{"{{ nama }}"}</code>.
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <form className="card p-6" method="get">
          <label className="label">Template Pesan</label>
          <textarea className="input font-mono text-sm" name="tpl" rows={8} defaultValue={tpl} />
          <button className="btn btn-primary mt-4" type="submit"><i className="fas fa-eye" /> Pratinjau</button>
        </form>
        <div className="card p-6">
          <h3 className="mb-3 font-semibold text-ink">Pratinjau</h3>
          <div className="rounded-xl bg-slate-50 p-4 text-sm text-slate-700 ring-1 ring-slate-200">{output}</div>
        </div>
      </div>
    </>
  );
}
