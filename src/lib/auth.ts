import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import {
  ACCESS_TOKEN_TTL_SECONDS,
  SESSION_COOKIE,
  signSession,
  verifySession,
  type SessionPayload,
} from "./session";

export { SESSION_COOKIE, verifySession };
export type { SessionPayload };

export async function hashPassword(password: string) {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, hash: string) {
  return bcrypt.compare(password, hash);
}

/** Sets the short-lived access-token cookie for the given identity. */
export async function createSession(payload: SessionPayload) {
  const token = await signSession(payload);
  cookies().set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: ACCESS_TOKEN_TTL_SECONDS,
    path: "/",
  });
}

export async function getSession(): Promise<SessionPayload | null> {
  const token = cookies().get(SESSION_COOKIE)?.value;
  if (!token) return null;
  return verifySession(token);
}

/** Returns the session only if the user is STAFF or ADMIN, otherwise null. */
export async function requireStaff(): Promise<SessionPayload | null> {
  const session = await getSession();
  if (!session || session.role === "CLIENT") return null;
  return session;
}

/** Returns the session only if the user is ADMIN, otherwise null. */
export async function requireAdmin(): Promise<SessionPayload | null> {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") return null;
  return session;
}

export async function destroySession() {
  cookies().delete(SESSION_COOKIE);
}

/** Reads the raw access token from the cookie, if present. */
export async function getAccessToken(): Promise<string | null> {
  return cookies().get(SESSION_COOKIE)?.value ?? null;
}
