import Link from "next/link";
import prisma from "@/lib/prisma";
import { berkas } from "@/lib/media";

export const dynamic = "force-dynamic";

const services = [
  { icon: "fa-shield-halved", t: "Monitoring & Deteksi", d: "Pemantauan aktif dan deteksi dini terhadap potensi ancaman siber di lingkungan Pemerintah Kota Troya." },
  { icon: "fa-bolt", t: "Respon Insiden", d: "Penanganan cepat dan profesional terhadap insiden keamanan siber yang terjadi." },
  { icon: "fa-graduation-cap", t: "Edukasi & Awareness", d: "Program peningkatan kesadaran dan pemahaman tentang keamanan siber." },
];
const steps = [
  { n: 1, icon: "fa-triangle-exclamation", t: "Deteksi Insiden", d: "Identifikasi awal gangguan atau ancaman pada sistem elektronik." },
  { n: 2, icon: "fa-magnifying-glass", t: "Kumpulkan Bukti", d: "Dokumentasikan bukti: screenshot, log file, atau rekaman." },
  { n: 3, icon: "fa-paper-plane", t: "Laporkan", d: "Sampaikan laporan melalui form pelaporan insiden resmi." },
  { n: 4, icon: "fa-shield-halved", t: "Penanganan", d: "Tim CSIRT merespon dan menangani sesuai prosedur." },
];

export default async function HomePage() {
  const galeri = await prisma.galeri.findMany({ orderBy: { id_galeri: "desc" }, take: 6 });

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="absolute inset-0 bg-[radial-gradient(60%_120%_at_20%_0%,rgba(79,70,229,.35),transparent),radial-gradient(50%_80%_at_100%_100%,rgba(239,68,68,.20),transparent)]" />
        <div className="container-x relative py-24 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-slate-200 ring-1 ring-white/15">
            <i className="fas fa-shield-halved text-brand-300" /> Tim Tanggap Insiden Siber
          </span>
          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            CSIRT Kota Troya
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-300">
            Melindungi dan mengamankan infrastruktur digital Kota Troya. Laporkan insiden keamanan
            siber untuk penanganan yang cepat dan profesional.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Link href="/lapor-insiden" className="btn btn-cta px-6 py-3 text-base">
              <i className="fas fa-shield-halved" /> Lapor Insiden
            </Link>
            <Link href="/layanan" className="btn btn-outline px-6 py-3 text-base !text-white ring-white/30 hover:bg-white/10">
              Lihat Layanan
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="container-x py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold">Layanan CSIRT Kota Troya</h2>
          <p className="mt-3 text-slate-500">Solusi keamanan siber terpadu untuk melindungi infrastruktur digital.</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {services.map((s) => (
            <div key={s.t} className="card p-8 transition hover:-translate-y-1 hover:shadow-lg">
              <div className="icon-badge"><i className={`fas ${s.icon}`} /></div>
              <h3 className="mt-5 text-lg font-semibold">{s.t}</h3>
              <p className="mt-2 text-sm text-slate-500">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Workflow */}
      <section className="bg-white py-20">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold">Alur Pelaporan Insiden</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-4">
            {steps.map((w) => (
              <div key={w.n} className="relative card p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 font-bold text-white">{w.n}</div>
                <i className={`fas ${w.icon} mt-4 text-2xl text-brand-500`} />
                <h3 className="mt-3 font-semibold">{w.t}</h3>
                <p className="mt-1.5 text-sm text-slate-500">{w.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Galeri */}
      <section className="container-x py-20">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-bold">Galeri Kegiatan</h2>
            <p className="mt-2 text-slate-500">Dokumentasi kegiatan dan program CSIRT Kota Troya.</p>
          </div>
          <Link href="/galeri" className="btn btn-outline hidden sm:inline-flex">Lihat Semua</Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {galeri.map((g) => (
            <Link key={g.id_galeri} href={`/lihatgaleri?id_galeri=${g.id_galeri}`} className="card group overflow-hidden">
              <div className="aspect-[3/2] overflow-hidden bg-slate-100">
                <img src={berkas(`fotogaleri/${g.foto}`)} alt={g.judul} className="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
              </div>
              <div className="p-5">
                <div className="text-xs text-slate-400">
                  <i className="far fa-calendar mr-1" />{new Date(g.tanggal).toLocaleDateString("id-ID")}
                </div>
                <h3 className="mt-1.5 font-semibold text-ink group-hover:text-brand-600">{g.judul}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
