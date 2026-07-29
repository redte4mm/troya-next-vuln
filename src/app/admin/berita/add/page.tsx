import Link from "next/link";

export const dynamic = "force-dynamic";

export default function AddBeritaPage() {
  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Tambah Berita</h1>
        <Link href="/admin/berita" className="btn btn-outline"><i className="fas fa-arrow-left" /> Kembali</Link>
      </div>
      <form className="card max-w-xl space-y-4 p-6" action="/api/admin/berita/add" method="post" encType="multipart/form-data">
        <div><label className="label">Foto</label><input className="input" type="file" name="foto" required /></div>
        <div><label className="label">Judul Berita</label><input className="input" name="judul" required /></div>
        <div><label className="label">Deskripsi</label><textarea className="input" name="isi" rows={6} /></div>
        <div><label className="label">Penulis</label><input className="input" name="sumber" /></div>
        <button className="btn btn-primary" type="submit"><i className="fas fa-upload" /> Upload Berita</button>
      </form>
    </>
  );
}
