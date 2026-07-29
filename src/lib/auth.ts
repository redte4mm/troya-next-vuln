import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";

const COOKIE = "troya_session";
const secret = new TextEncoder().encode(
  process.env.SESSION_SECRET || "troya-csirt-session-secret-please-change-32ch"
);

export async function createSession(username: string) {
  const token = await new SignJWT({ sub: username })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("8h")
    .sign(secret);
  cookies().set(COOKIE, token, {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.COOKIE_SECURE === "1",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
}

export async function getSession(): Promise<string | null> {
  const t = cookies().get(COOKIE)?.value;
  if (!t) return null;
  try {
    const { payload } = await jwtVerify(t, secret);
    return (payload.sub as string) || null;
  } catch {
    return null;
  }
}

export function clearSession() {
  cookies().delete(COOKIE);
}
