import { SignJWT, jwtVerify } from "jose";

function resolveSecret(): string {
  const value = process.env.AUTH_SECRET;
  if (value && value.length > 0) return value;
  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "AUTH_SECRET est requis en production pour signer les sessions."
    );
  }
  console.warn(
    "[auth] AUTH_SECRET manquant : utilisation d'un secret de développement non sécurisé."
  );
  return "computing-services-dev-secret-change-me";
}

const secret = new TextEncoder().encode(resolveSecret());

export const SESSION_COOKIE = "cs_session";
export const REFRESH_COOKIE = "cs_refresh";

/** Access token lifetime (seconds). Kept short; renewed via refresh tokens. */
export const ACCESS_TOKEN_TTL_SECONDS = 15 * 60;
/** Refresh token lifetime (seconds). */
export const REFRESH_TOKEN_TTL_SECONDS = 30 * 24 * 60 * 60;

export type SessionPayload = {
  id: string;
  name: string;
  email: string;
  role: "CLIENT" | "STAFF" | "ADMIN";
};

export async function signSession(
  payload: SessionPayload,
  ttlSeconds: number = ACCESS_TOKEN_TTL_SECONDS
) {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(Math.floor(Date.now() / 1000) + ttlSeconds)
    .sign(secret);
}

export async function verifySession(
  token: string
): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, secret);
    return payload as unknown as SessionPayload;
  } catch {
    return null;
  }
}
