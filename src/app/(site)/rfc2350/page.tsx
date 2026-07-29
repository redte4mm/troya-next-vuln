import { berkas } from "@/lib/media";

export const dynamic = "force-dynamic";

export default function Rfc2350Page() {
  const pdf = berkas("dokumen/rfc2350.pdf");
  return (
    <>
      <section className="bg-ink py-16 text-center text-white">
        <div className="container-x">
          <h1 className="text-4xl font-extrabold">RFC 2350 CSIRT Kota Troya</h1>
          <p className="mt-3 text-slate-300">
            Informasi kontak, tanggung jawab, layanan, dan prosedur operasional CSIRT Kota Troya.
          </p>
        </div>
      </section>
      <section className="container-x py-16">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Dokumen RFC 2350</h2>
          <a href={pdf} className="btn btn-primary"><i className="fas fa-download" /> Unduh PDF</a>
        </div>
        <div className="card overflow-hidden">
          <iframe title="RFC 2350" src={pdf} className="h-[80vh] w-full" style={{ border: 0 }} />
        </div>
      </section>
    </>
  );
}
