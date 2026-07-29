import Link from "next/link";
import prisma from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function EditUserPage({
  params, searchParams,
}: { params: { id: string }; searchParams: { error?: string } }) {
  const id = parseInt(params.id, 10);
  const u = await prisma.user.findUnique({ where: { id } });
  if (!u) return <div className="alert alert-danger">User tidak ditemukan</div>;
  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Edit User</h1>
        <Link href="/admin/users" className="btn btn-outline"><i className="fas fa-arrow-left" /> Kembali</Link>
      </div>
      {searchParams?.error && <div className="alert alert-danger mb-4 max-w-lg">{searchParams.error}</div>}
      <form className="card max-w-lg space-y-4 p-6" action="/api/admin/users/edit" method="post">
        <input type="hidden" name="id" value={u.id} />
        <div><label className="label">Username</label><input className="input" name="username" defaultValue={u.username} required /></div>
        <div><label className="label">Password Baru (kosongkan jika tidak diubah)</label><input className="input" type="password" name="password" /></div>
        <div><label className="label">Konfirmasi Password Baru</label><input className="input" type="password" name="confirm_password" /></div>
        <button className="btn btn-primary" type="submit"><i className="fas fa-save" /> Simpan</button>
      </form>
    </>
  );
}
