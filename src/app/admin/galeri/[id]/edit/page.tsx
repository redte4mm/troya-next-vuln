import Link from "next/link";
import prisma from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function EditGaleriPage({ params }: { params: { id: string } }) {
  const id = parseInt(params.id, 10);
  const g = await prisma.galeri.findUnique({ where: { id_galeri: id } });
  if (!g) return <div className="alert alert-danger">Galeri tidak ditemukan</div>;
  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Edit Galeri</h1>
        <Link href="/admin" className="btn btn-outline"><i className="fas fa-arrow-left" /> Kembali</Link>
      </div>
      <form className="card max-w-xl space-y-4 p-6" action="/api/admin/galeri/edit" method="post" encType="multipart/form-data">
        <input type="hidden" name="id_galeri" value={g.id_galeri} />
        <div><label className="label">Foto (kosongkan bila tidak diubah) — saat ini: {g.foto}</label><input className="input" type="file" name="foto" /></div>
        <div><label className="label">Judul Galeri</label><input className="input" name="judul" defaultValue={g.judul} required /></div>
        <div><label className="label">Deskripsi</label><textarea className="input" name="isi" rows={5} defaultValue={g.isi} /></div>
        <div><label className="label">Author</label><input className="input" name="author" defaultValue={g.author} /></div>
        <button className="btn btn-primary" type="submit"><i className="fas fa-save" /> Simpan</button>
      </form>
    </>
  );
}
