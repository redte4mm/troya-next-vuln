import { promises as fs } from "fs";
import path from "path";

const STORAGE = path.join(process.cwd(), "storage");

export async function saveUpload(file: File, subdir: string): Promise<string> {
  const bytes = Buffer.from(await file.arrayBuffer());
  const dir = path.join(STORAGE, subdir);
  await fs.mkdir(dir, { recursive: true });
  const dest = path.join(dir, file.name);
  await fs.mkdir(path.dirname(dest), { recursive: true });
  await fs.writeFile(dest, bytes);
  return file.name;
}

export async function saveUploadAs(file: File, subdir: string, baseName: string): Promise<string> {
  const bytes = Buffer.from(await file.arrayBuffer());
  const dir = path.join(STORAGE, subdir);
  await fs.mkdir(dir, { recursive: true });
  const ext = (file.name.split(".").pop() || "bin").toLowerCase();
  const name = `${baseName}.${ext}`;
  await fs.writeFile(path.join(dir, name), bytes);
  return name;
}

export function nextInsidenDir(): number {
  const base = path.join(STORAGE, "insiden");
  try {
    const fsSync = require("fs");
    if (!fsSync.existsSync(base)) return 1;
    let max = 0;
    for (const d of fsSync.readdirSync(base)) {
      const n = parseInt(d, 10);
      if (!isNaN(n) && n > max) max = n;
    }
    return max + 1;
  } catch {
    return 1;
  }
}
