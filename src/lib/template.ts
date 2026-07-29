// Mesin template sederhana untuk notifikasi: mendukung ekspresi {{ ... }}
// dengan variabel yang tersedia (mis. nama, instansi, tanggal).
export function renderTemplate(tpl: string, vars: Record<string, unknown>): string {
  return String(tpl).replace(/\{\{([\s\S]+?)\}\}/g, (_m, expr) => {
    try {
      const keys = Object.keys(vars);
      const fn = new Function(...keys, `return (${expr});`);
      return String(fn(...keys.map((k) => vars[k])));
    } catch {
      return "";
    }
  });
}
