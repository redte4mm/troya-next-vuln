const utama = [
  { icon: "fa-bell", t: "Pemberian Peringatan Keamanan Siber", d: "Peringatan adanya insiden siber kepada pemilik sistem elektronik dan informasi statistik terkait layanan." },
  { icon: "fa-headset", t: "Penanganan Insiden Siber", d: "Koordinasi, analisis, rekomendasi teknis, dan bantuan penanggulangan serta pemulihan insiden siber." },
];
const tambahan = [
  { icon: "fa-eye", t: "Pengamatan Potensi Ancaman", d: "Pengamatan potensi ancaman siber di lingkungan Pemerintah Kota Troya." },
  { icon: "fa-radar", t: "Pendeteksi Serangan", d: "Pendeteksian serangan siber pada sistem elektronik Pemerintah Kota Troya." },
  { icon: "fa-people-group", t: "Kesadaran Keamanan Siber", d: "Konsultasi dan edukasi terkait keamanan siber dan persandian." },
];
const panduan = [
  "Penanganan Insiden Ransomware", "Penanganan Insiden Web Defacement", "Penanganan SQL Injection",
  "Penanganan Serangan DDoS", "Penanganan Insiden Malware", "Panduan Pelaporan Insiden", "Penanganan Serangan Phishing",
];

export default function LayananPage() {
  return (
    <>
      <section className="bg-ink py-16 text-center text-white">
        <div className="container-x">
          <h1 className="text-4xl font-extrabold">Layanan CSIRT Kota Troya</h1>
          <p className="mt-3 text-slate-300">Solusi keamanan siber terpadu untuk infrastruktur digital Kota Troya.</p>
        </div>
      </section>
      <section className="container-x py-16">
        <h2 className="text-2xl font-bold">Layanan Utama</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {utama.map((s) => (
            <div key={s.t} className="card p-7">
              <div className="icon-badge"><i className={`fas ${s.icon}`} /></div>
              <h3 className="mt-4 text-lg font-semibold">{s.t}</h3>
              <p className="mt-2 text-sm text-slate-500">{s.d}</p>
            </div>
          ))}
        </div>
        <h2 className="mt-12 text-2xl font-bold">Layanan Tambahan</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {tambahan.map((s) => (
            <div key={s.t} className="card p-7">
              <div className="icon-badge"><i className={`fas ${s.icon}`} /></div>
              <h3 className="mt-4 text-lg font-semibold">{s.t}</h3>
              <p className="mt-2 text-sm text-slate-500">{s.d}</p>
            </div>
          ))}
        </div>
        <h2 className="mt-12 text-2xl font-bold">Panduan &amp; Pedoman</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {panduan.map((p) => (
            <div key={p} className="card flex items-center gap-3 px-5 py-4">
              <i className="fas fa-file-pdf text-red-500" />
              <span className="text-sm font-medium text-slate-700">{p}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
