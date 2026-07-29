const JENIS = ["Malware", "Phishing", "Web Defacement", "DDoS", "Ransomware", "SQL Injection", "Lainnya"];

export default function LaporInsidenPage({ searchParams }: { searchParams: { error?: string } }) {
  return (
    <>
      <section className="bg-ink py-16 text-center text-white">
        <div className="container-x">
          <h1 className="text-4xl font-extrabold">Lapor Insiden</h1>
          <p className="mt-3 text-slate-300">Tim CSIRT akan segera menindaklanjuti laporan Anda.</p>
        </div>
      </section>
      <section className="container-x max-w-3xl py-14">
        {searchParams?.error && <div className="alert alert-danger mb-6">{searchParams.error}</div>}
        <form className="card space-y-5 p-8" action="/api/lapor-insiden" method="post" encType="multipart/form-data">
          <div className="grid gap-5 sm:grid-cols-2">
            <div><label className="label">Nama Lengkap</label><input className="input" name="nama" required /></div>
            <div><label className="label">Email</label><input className="input" type="email" name="email" required /></div>
            <div><label className="label">Nomor HP</label><input className="input" name="nomor_hp" placeholder="Hanya angka" required /></div>
            <div><label className="label">Instansi</label><input className="input" name="instansi" required /></div>
            <div><label className="label">Jabatan</label><input className="input" name="jabatan" required /></div>
            <div>
              <label className="label">Jenis Insiden</label>
              <select className="input" name="jenis_insiden" required defaultValue="">
                <option value="" disabled>Pilih Jenis Insiden</option>
                {JENIS.map((j) => <option key={j} value={j}>{j}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="label">Deskripsi Insiden</label>
            <textarea className="input" name="deskripsi" rows={5} placeholder="Jelaskan detail insiden, waktu kejadian, dan dampaknya" required />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="label">Bukti Insiden (Screenshot/Log)</label>
              <input className="input" type="file" name="bukti" required />
              <p className="mt-1 text-xs text-slate-400">JPG, PNG, PDF · maks 5MB</p>
            </div>
            <div>
              <label className="label">Foto/Scan KTP</label>
              <input className="input" type="file" name="ktp" required />
              <p className="mt-1 text-xs text-slate-400">JPG, PNG, PDF · maks 2MB</p>
            </div>
          </div>
          <button className="btn btn-cta px-6 py-3 text-base" type="submit">
            <i className="fas fa-paper-plane" /> Kirim Laporan
          </button>
        </form>
      </section>
    </>
  );
}
