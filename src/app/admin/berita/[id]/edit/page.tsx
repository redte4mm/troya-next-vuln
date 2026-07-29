import Link from "next/link";
import prisma from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function EditBeritaPage({ params }: { params: { id: string } }) {
  const id = parseInt(params.id, 10);
  const b = await prisma.berita.findUnique({ where: { id_berita: id } });
  if (!b) return <div className="alert alert-danger">Berita tidak ditemukan</div>;
  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Edit Berita</h1>
        <Link href="/admin/berita" className="btn btn-outline"><i className="fas fa-arrow-left" /> Kembali</Link>
      </div>
      <form className="card max-w-xl space-y-4 p-6" action="/api/admin/berita/edit" method="post" encType="multipart/form-data">
        <input type="hidden" name="id_berita" value={b.id_berita} />
        <div><label className="label">Foto (kosongkan bila tidak diubah) — saat ini: {b.foto}</label><input className="input" type="file" name="foto" /></div>
        <div><label className="label">Judul Berita</label><input className="input" name="judul" defaultValue={b.judul} required /></div>
        <div><label className="label">Deskripsi</label><textarea className="input" name="isi" rows={6} defaultValue={b.isi} /></div>
        <div><label className="label">Penulis</label><input className="input" name="sumber" defaultValue={b.sumber} /></div>
        <button className="btn btn-primary" type="submit"><i className="fas fa-save" /> Simpan</button>
      </form>
    </>
  );
}
