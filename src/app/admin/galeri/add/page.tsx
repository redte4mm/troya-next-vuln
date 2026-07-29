import Link from "next/link";

export const dynamic = "force-dynamic";

export default function AddGaleriPage() {
  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Tambah Galeri</h1>
        <Link href="/admin" className="btn btn-outline"><i className="fas fa-arrow-left" /> Kembali</Link>
      </div>
      <form className="card max-w-xl space-y-4 p-6" action="/api/admin/galeri/add" method="post" encType="multipart/form-data">
        <div><label className="label">Foto</label><input className="input" type="file" name="foto" required /></div>
        <div><label className="label">Judul Galeri</label><input className="input" name="judul" required /></div>
        <div><label className="label">Deskripsi</label><textarea className="input" name="isi" rows={5} /></div>
        <div><label className="label">Author</label><input className="input" name="author" /></div>
        <button className="btn btn-primary" type="submit"><i className="fas fa-upload" /> Upload Galeri</button>
      </form>
    </>
  );
}
