import Link from "next/link";

const items = [
  { href: "/", label: "Beranda" },
  { href: "/profil", label: "Profil" },
  { href: "/berita", label: "Berita" },
  { href: "/galeri", label: "Galeri" },
  { href: "/layanan", label: "Layanan" },
  { href: "/rfc2350", label: "RFC 2350" },
  { href: "/tentangkami", label: "Tentang Kami" },
];

export default function SiteNav() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 backdrop-blur">
      <nav className="container-x flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5">
          <img src="/img/logo_csirt.png" alt="CSIRT Kota Troya" className="h-9 w-auto" />
          <span className="font-display text-lg font-extrabold text-ink">
            CSIRT <span className="text-brand-600">Troya</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {items.map((it) => (
            <li key={it.href}>
              <Link
                href={it.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-ink"
              >
                {it.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link href="/lapor-insiden" className="btn btn-cta">
            <i className="fas fa-shield-halved" /> Lapor Insiden
          </Link>
          <details className="relative lg:hidden">
            <summary className="btn btn-outline list-none">
              <i className="fas fa-bars" />
            </summary>
            <ul className="absolute right-0 mt-2 w-52 rounded-xl bg-white p-2 shadow-card ring-1 ring-slate-200">
              {items.map((it) => (
                <li key={it.href}>
                  <Link href={it.href} className="block rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-100">
                    {it.label}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </nav>
    </header>
  );
}
