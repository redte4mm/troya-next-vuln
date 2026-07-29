import Link from "next/link";
import prisma from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function AdminUsersPage() {
  const users = await prisma.user.findMany({ orderBy: { username: "asc" } });
  const me = await getSession();
  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Kelola User</h1>
          <p className="text-sm text-slate-500">{users.length} pengguna</p>
        </div>
        <Link href="/admin/users/add" className="btn btn-primary"><i className="fas fa-plus" /> Tambah User</Link>
      </div>
      <div className="card overflow-hidden">
        <table className="tbl">
          <thead><tr><th>No</th><th>Username</th><th className="text-right">Aksi</th></tr></thead>
          <tbody>
            {users.map((u, i) => (
              <tr key={u.id}>
                <td className="text-slate-400">{i + 1}</td>
                <td className="font-medium text-ink"><i className="fas fa-user-circle mr-2 text-slate-300" />{u.username}</td>
                <td>
                  <div className="flex items-center justify-end gap-1">
                    <Link href={`/admin/users/${u.id}/edit`} className="btn btn-ghost px-2 py-1" title="Edit"><i className="fas fa-pen" /></Link>
                    {u.username !== me && (
                      <form action="/api/admin/users/delete" method="post">
                        <input type="hidden" name="id" value={u.id} />
                        <button className="btn btn-ghost px-2 py-1 text-red-600" title="Hapus"><i className="fas fa-trash" /></button>
                      </form>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
