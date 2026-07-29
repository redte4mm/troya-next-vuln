# CSIRT Kota Troya — Next.js (VERSI RENTAN)

Aplikasi CSIRT Kota Troya (Next.js 14 + Prisma + MySQL, UI Tailwind). **Sengaja rentan** untuk latihan
secure coding — **tanpa komentar petunjuk** (black-box friendly).

> ⚠️ HANYA UNTUK PELATIHAN LOKAL. JANGAN diekspos ke internet.

## Menjalankan (Docker)
```bash
docker compose up --build
#   App        -> http://localhost:8985
#   phpMyAdmin -> http://localhost:8988
```

## Tanpa Docker
```bash
npm install
# butuh MySQL lokal + DB "csirt"; sesuaikan DATABASE_URL & SESSION_SECRET di .env
npm run db:push && npm run db:seed && npm run dev   # http://localhost:8985
```

## Kredensial
`admin` / `password123` — atau bypass SQL injection (lihat ../KUNCI-INSTRUKTUR.md).

## Titik latihan (ringkas)
- SQLi login: `/login` → `admin'-- -`
- SQLi detail: `/lihatberita?id_berita=...`
- SSTI: `/admin/notifikasi` → `{{ 7*7 }}`
- Path traversal: `/berkas?file=../../../../etc/passwd`
- Unrestricted upload: form Lapor Insiden / Tambah Galeri-Berita
- Stored XSS: konten berita/galeri

Peta lengkap + perbaikan: **../KUNCI-INSTRUKTUR.md**. Bandingkan dengan `troya-next-fixed/`.
