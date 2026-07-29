import { redirect } from "next/navigation";
import AdminSidebar from "@/components/AdminSidebar";
import { getSession } from "@/lib/auth";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await getSession();
  if (!user) redirect("/login");

  return (
    <div className="flex min-h-screen bg-slate-100">
      <AdminSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 items-center justify-between border-b border-slate-200 bg-white px-5">
          <span className="text-sm text-slate-500 md:hidden font-semibold">Troya Admin</span>
          <div className="ml-auto flex items-center gap-3">
            <span className="text-sm text-slate-600">
              <i className="fas fa-user-circle mr-1.5 text-slate-400" />
              {user}
            </span>
            <form action="/api/logout" method="post">
              <button className="btn btn-outline" type="submit">
                <i className="fas fa-right-from-bracket" /> Keluar
              </button>
            </form>
          </div>
        </header>
        <div className="p-5 lg:p-8">{children}</div>
      </div>
    </div>
  );
}
