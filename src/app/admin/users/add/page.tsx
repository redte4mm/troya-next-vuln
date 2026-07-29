import Link from "next/link";

export const dynamic = "force-dynamic";

export default function AddUserPage({ searchParams }: { searchParams: { error?: string } }) {
  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Tambah User</h1>
        <Link href="/admin/users" className="btn btn-outline"><i className="fas fa-arrow-left" /> Kembali</Link>
      </div>
      {searchParams?.error && <div className="alert alert-danger mb-4 max-w-lg">{searchParams.error}</div>}
      <form className="card max-w-lg space-y-4 p-6" action="/api/admin/users/add" method="post">
        <div><label className="label">Username</label><input className="input" name="username" required /></div>
        <div><label className="label">Password</label><input className="input" type="password" name="password" required /></div>
        <div><label className="label">Konfirmasi Password</label><input className="input" type="password" name="confirm_password" required /></div>
        <button className="btn btn-primary" type="submit"><i className="fas fa-save" /> Simpan</button>
      </form>
    </>
  );
}
