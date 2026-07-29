const misi = [
  "Membangun, mengkoordinasikan, mengolaborasikan dan mengoperasionalkan sistem mitigasi, manajemen krisis, penanggulangan dan pemulihan terhadap insiden siber di lingkungan Pemerintah Kota Troya.",
  "Membangun kerja sama dan berbagi informasi dengan CSIRT atau organisasi lainnya dalam lingkup keamanan siber untuk penanggulangan dan pemulihan insiden siber di lingkungan Pemerintah Kota Troya.",
  "Membangun kapasitas sumber daya penanggulangan dan pemulihan insiden keamanan siber di lingkungan Pemerintah Kota Troya.",
  "Optimalisasi layanan dalam rangka penanggulangan dan pemulihan insiden siber di lingkungan Pemerintah Kota Troya.",
];

export default function ProfilPage() {
  return (
    <>
      <section className="bg-ink py-16 text-center text-white">
        <div className="container-x">
          <h1 className="text-4xl font-extrabold">Profil CSIRT Kota Troya</h1>
          <p className="mt-3 text-slate-300">Tim respon insiden keamanan siber Pemerintah Kota Troya.</p>
        </div>
      </section>
      <section className="container-x py-16">
        <div className="card p-8">
          <div className="icon-badge"><i className="fas fa-bullseye" /></div>
          <h2 className="mt-4 text-2xl font-bold">Visi</h2>
          <p className="mt-2 text-slate-600">
            Terwujudnya pelayanan keamanan dan ketahanan siber yang responsif dan profesional di
            lingkungan Pemerintah Kota Troya.
          </p>
        </div>
        <h2 className="mt-12 text-2xl font-bold">Misi</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {misi.map((m, i) => (
            <div key={i} className="card flex gap-4 p-6">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-600 font-bold text-white">{i + 1}</div>
              <p className="text-sm text-slate-600">{m}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
