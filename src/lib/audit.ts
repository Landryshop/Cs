import { prisma } from "./prisma";

/** Auditable actions recorded in the AuditLog table. */
export type AuditAction =
  | "auth.login.success"
  | "auth.login.failure"
  | "auth.register"
  | "auth.logout"
  | "auth.rate_limited"
  | "auth.token.refresh"
  | "auth.token.reuse_detected"
  | "order.create"
  | "quote.create"
  | "product.create"
  | "product.update"
  | "product.delete"
  | "order.status_update"
  | "quote.status_update"
  | "profile.update";

type AuditContext = {
  userId?: string | null;
  ip?: string | null;
  metadata?: Record<string, unknown>;
};

/**
 * Persists an audit entry. Never throws: audit logging must not break the
 * main request flow.
 */
export async function logAudit(
  action: AuditAction,
  { userId, ip, metadata }: AuditContext = {}
): Promise<void> {
  try {
    await prisma.auditLog.create({
      data: {
        action,
        userId: userId ?? null,
        ip: ip ?? null,
        metadata: metadata ? JSON.stringify(metadata) : null,
      },
    });
  } catch (error) {
    console.error("[audit] échec d'enregistrement:", error);
  }
}
