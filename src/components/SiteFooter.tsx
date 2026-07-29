export default function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-16 bg-ink text-slate-300">
      <div className="container-x grid gap-10 py-14 md:grid-cols-3">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <img src="/img/logo_csirt.png" alt="" className="h-8 w-auto" />
            <span className="font-display text-lg font-bold text-white">CSIRT Kota Troya</span>
          </div>
          <p className="text-sm leading-relaxed text-slate-400">
            Tim Respon Insiden Keamanan Siber — melindungi dan mengamankan aset digital Kota Troya.
          </p>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wide text-white">Kontak</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><i className="fas fa-location-dot mr-2 text-brand-400" /> Jl. Jendral Sudirman No. 2 Troya - 42431</li>
            <li><i className="fas fa-phone mr-2 text-brand-400" /> 0254-380577</li>
            <li><i className="fas fa-envelope mr-2 text-brand-400" /> troya-csirt@troya.go.id</li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wide text-white">Media Sosial</h4>
          <div className="flex gap-3">
            {["facebook-f", "x-twitter", "instagram"].map((i) => (
              <a key={i} href="#" className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-slate-200 transition hover:bg-brand-600">
                <i className={`fab fa-${i}`} />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-sm text-slate-500">
        &copy; {year} CSIRT Kota Troya. All Rights Reserved.
      </div>
    </footer>
  );
}
