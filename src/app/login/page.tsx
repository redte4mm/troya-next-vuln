export const dynamic = "force-dynamic";

export default function LoginPage({ searchParams }: { searchParams: { error?: string } }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-ink px-4">
      <div className="absolute inset-0 bg-[radial-gradient(60%_100%_at_50%_0%,rgba(79,70,229,.35),transparent)]" />
      <div className="relative w-full max-w-sm">
        <div className="mb-6 text-center">
          <img src="/img/logo_csirt.png" alt="" className="mx-auto h-14 w-auto" />
          <h1 className="mt-4 text-2xl font-bold text-white">Admin CSIRT Troya</h1>
          <p className="mt-1 text-sm text-slate-400">Masuk untuk mengelola konten</p>
        </div>
        <div className="card p-6">
          {searchParams?.error && <div className="alert alert-danger mb-4">{searchParams.error}</div>}
          <form action="/api/login" method="post" className="space-y-4">
            <div>
              <label className="label">Username</label>
              <input className="input" name="username" placeholder="username" required />
            </div>
            <div>
              <label className="label">Password</label>
              <input className="input" type="password" name="password" placeholder="••••••••" required />
            </div>
            <button className="btn btn-primary w-full py-2.5" type="submit">Masuk</button>
          </form>
        </div>
      </div>
    </div>
  );
}
