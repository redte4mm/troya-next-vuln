"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/admin", label: "Galeri", icon: "fa-images" },
  { href: "/admin/berita", label: "Berita", icon: "fa-newspaper" },
  { href: "/admin/insiden", label: "Insiden", icon: "fa-triangle-exclamation" },
  { href: "/admin/notifikasi", label: "Notifikasi", icon: "fa-bell" },
  { href: "/admin/users", label: "Users", icon: "fa-users" },
];

export default function AdminSidebar() {
  const path = usePathname();
  return (
    <aside className="hidden w-60 shrink-0 flex-col bg-ink px-3 py-5 md:flex">
      <div className="mb-6 flex items-center gap-2 px-2">
        <img src="/img/logo_csirt.png" alt="" className="h-8 w-auto" />
        <div className="font-display font-bold text-white">
          Troya <span className="text-slate-400 font-normal">Admin</span>
        </div>
      </div>
      <nav className="flex flex-col gap-1">
        {links.map((l) => {
          const active = l.href === "/admin" ? path === "/admin" : path.startsWith(l.href);
          return (
            <Link
              key={l.href}
              href={l.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                active ? "bg-brand-600 text-white" : "text-slate-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              <i className={`fas ${l.icon} w-4 text-center`} />
              {l.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
