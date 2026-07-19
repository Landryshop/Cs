import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { prisma } from "./prisma";
import { createSession } from "./auth";
import {
  REFRESH_COOKIE,
  REFRESH_TOKEN_TTL_SECONDS,
  type SessionPayload,
} from "./session";

function generateRawToken(): string {
  return randomBytes(32).toString("hex");
}

function hashToken(raw: string): string {
  return createHash("sha256").update(raw).digest("hex");
}

function refreshExpiry(): Date {
  return new Date(Date.now() + REFRESH_TOKEN_TTL_SECONDS * 1000);
}

function setRefreshCookie(raw: string) {
  cookies().set(REFRESH_COOKIE, raw, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: REFRESH_TOKEN_TTL_SECONDS,
    path: "/",
  });
}

export function clearRefreshCookie() {
  cookies().delete(REFRESH_COOKIE);
}

/** Issues a new access cookie + a fresh persisted refresh token cookie. */
export async function issueSession(payload: SessionPayload): Promise<void> {
  await createSession(payload);
  const raw = generateRawToken();
  await prisma.refreshToken.create({
    data: {
      tokenHash: hashToken(raw),
      userId: payload.id,
      expiresAt: refreshExpiry(),
    },
  });
  setRefreshCookie(raw);
}

export type RotateResult =
  | { status: "rotated"; payload: SessionPayload }
  | { status: "invalid" }
  | { status: "reuse"; userId: string };

/**
 * Rotates a refresh token: validates it, revokes it, and issues a new pair.
 * Reusing an already-revoked token is treated as theft and revokes the whole
 * active token family for that user.
 */
export async function rotateRefreshToken(raw: string): Promise<RotateResult> {
  const record = await prisma.refreshToken.findUnique({
    where: { tokenHash: hashToken(raw) },
    include: { user: true },
  });

  if (!record) return { status: "invalid" };

  if (record.revokedAt) {
    await prisma.refreshToken.updateMany({
      where: { userId: record.userId, revokedAt: null },
      data: { revokedAt: new Date() },
    });
    return { status: "reuse", userId: record.userId };
  }

  if (record.expiresAt < new Date()) {
    await prisma.refreshToken.update({
      where: { id: record.id },
      data: { revokedAt: new Date() },
    });
    return { status: "invalid" };
  }

  const newRaw = generateRawToken();
  const rotated = await prisma.refreshToken.create({
    data: {
      tokenHash: hashToken(newRaw),
      userId: record.userId,
      expiresAt: refreshExpiry(),
    },
  });
  await prisma.refreshToken.update({
    where: { id: record.id },
    data: { revokedAt: new Date(), replacedById: rotated.id },
  });

  const payload: SessionPayload = {
    id: record.user.id,
    name: record.user.name,
    email: record.user.email,
    role: record.user.role,
  };
  await createSession(payload);
  setRefreshCookie(newRaw);

  return { status: "rotated", payload };
}

/** Revokes the refresh token matching the given raw value (used on logout). */
export async function revokeRefreshTokenByRaw(raw: string): Promise<void> {
  await prisma.refreshToken.updateMany({
    where: { tokenHash: hashToken(raw), revokedAt: null },
    data: { revokedAt: new Date() },
  });
}
