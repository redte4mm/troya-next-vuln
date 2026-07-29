// URL untuk mengambil berkas (gambar galeri/berita, bukti insiden, dokumen)
// melalui endpoint /berkas.
export function berkas(rel: string): string {
  const enc = rel.split("/").map(encodeURIComponent).join("/");
  return `/berkas?file=${enc}`;
}
