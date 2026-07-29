import { PrismaClient } from "@prisma/client";

// Lazy singleton: klien Prisma baru dibuat saat pertama kali dipakai (request-time),
// bukan saat import — supaya `next build` tidak butuh engine di lingkungan build.
const g = globalThis as unknown as { _prisma?: PrismaClient };

function getClient(): PrismaClient {
  if (!g._prisma) g._prisma = new PrismaClient({ log: ["error", "warn"] });
  return g._prisma;
}

export const prisma: PrismaClient = new Proxy({} as PrismaClient, {
  get(_t, prop) {
    const c = getClient() as unknown as Record<string | symbol, unknown>;
    const v = c[prop];
    return typeof v === "function" ? (v as (...a: unknown[]) => unknown).bind(c) : v;
  },
});

export default prisma;
