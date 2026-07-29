import { berkas } from "@/lib/media";

export default function TentangKamiPage() {
  return (
    <>
      <section className="bg-ink py-16 text-center text-white">
        <div className="container-x">
          <h1 className="text-4xl font-extrabold">Tentang CSIRT Kota Troya</h1>
          <p className="mt-3 text-slate-300">Hubungi kami untuk informasi lebih lanjut tentang layanan keamanan siber.</p>
        </div>
      </section>
      <section className="container-x py-16">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="card p-7">
            <div className="icon-badge"><i className="fas fa-location-dot" /></div>
            <h3 className="mt-4 font-semibold">Lokasi</h3>
            <p className="mt-2 text-sm text-slate-500">
              Dinas Komunikasi Informatika Statistik dan Persandian Kota Troya<br />
              Jl. Jendral Sudirman No. 2 Troya - 42431
            </p>
          </div>
          <div className="card p-7">
            <div className="icon-badge"><i className="fas fa-envelope" /></div>
            <h3 className="mt-4 font-semibold">Email</h3>
            <p className="mt-2 text-sm text-slate-500">troya-csirt@troya.go.id<br />Gunakan PGP untuk email terenkripsi.</p>
            <a href={berkas("dokumen/pgp-key.asc")} className="btn btn-outline mt-4">Download PGP Key</a>
          </div>
          <div className="card p-7">
            <div className="icon-badge"><i className="fas fa-phone" /></div>
            <h3 className="mt-4 font-semibold">Telepon &amp; Fax</h3>
            <p className="mt-2 text-sm text-slate-500">Telepon: 0254-380577<br />Fax: 0254-398902</p>
          </div>
        </div>
        <div className="card mt-8 overflow-hidden">
          <iframe
            title="Lokasi"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d158857.83!2d106.06!3d-6.02!5e0!3m2!1sid!2sid!4v1748939654482"
            width="100%" height="380" style={{ border: 0 }} loading="lazy"
          />
        </div>
      </section>
    </>
  );
}
