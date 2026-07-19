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
  | "profile.update"
  | "settings.update"
  | "delivery.create"
  | "delivery.update"
  | "export.orders"
  | "export.products"
  | "export.quotes"
  | "report.view";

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

export type AuditLogRow = {
  id: string;
  action: string;
  ip: string | null;
  metadata: string | null;
  createdAt: Date;
  user: { name: string; email: string } | null;
};

export type AuditLogPage = {
  rows: AuditLogRow[];
  total: number;
  page: number;
  pageSize: number;
  pageCount: number;
};

/** Paginated, optionally action-filtered audit log with resolved user info. */
export async function listAuditLogs({
  action,
  page = 1,
  pageSize = 25,
}: {
  action?: string;
  page?: number;
  pageSize?: number;
}): Promise<AuditLogPage> {
  const where = action ? { action } : {};
  const safePage = Math.max(1, page);

  const [total, entries] = await Promise.all([
    prisma.auditLog.count({ where }),
    prisma.auditLog.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (safePage - 1) * pageSize,
      take: pageSize,
    }),
  ]);

  const userIds = Array.from(
    new Set(entries.map((e) => e.userId).filter((v): v is string => !!v))
  );
  const users = userIds.length
    ? await prisma.user.findMany({
        where: { id: { in: userIds } },
        select: { id: true, name: true, email: true },
      })
    : [];
  const userMap = new Map(users.map((u) => [u.id, u]));

  const rows: AuditLogRow[] = entries.map((e) => ({
    id: e.id,
    action: e.action,
    ip: e.ip,
    metadata: e.metadata,
    createdAt: e.createdAt,
    user: e.userId ? (userMap.get(e.userId) ?? null) : null,
  }));

  return {
    rows,
    total,
    page: safePage,
    pageSize,
    pageCount: Math.max(1, Math.ceil(total / pageSize)),
  };
}

/** Distinct action values present in the log, for filter dropdowns. */
export async function listAuditActions(): Promise<string[]> {
  const rows = await prisma.auditLog.findMany({
    distinct: ["action"],
    select: { action: true },
    orderBy: { action: "asc" },
  });
  return rows.map((r) => r.action);
}
