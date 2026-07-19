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

export type SessionPayload = {
  id: string;
  name: string;
  email: string;
  role: "CLIENT" | "STAFF" | "ADMIN";
};

export async function signSession(payload: SessionPayload) {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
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
