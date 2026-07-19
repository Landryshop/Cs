import { prisma } from "./prisma";

/** Order statuses that count as realised revenue (i.e. not cancelled). */
const REVENUE_STATUSES = [
  "PENDING",
  "CONFIRMED",
  "SHIPPED",
  "DELIVERED",
] as const;

export type MonthlyPoint = {
  /** `YYYY-MM` key. */
  key: string;
  /** Localised short label, e.g. `janv. 25`. */
  label: string;
  revenue: number;
  orders: number;
};

export type StatusCount = {
  status: string;
  count: number;
};

export type TopProduct = {
  id: string;
  name: string;
  quantity: number;
  revenue: number;
};

export type AnalyticsData = {
  totalRevenue: number;
  orderCount: number;
  averageOrderValue: number;
  quoteCount: number;
  acceptedQuotes: number;
  conversionRate: number;
  clientCount: number;
  stockUnits: number;
  stockValue: number;
  lowStockCount: number;
  outOfStockCount: number;
  monthly: MonthlyPoint[];
  ordersByStatus: StatusCount[];
  quotesByStatus: StatusCount[];
  topProducts: TopProduct[];
};

function monthKey(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

function monthLabel(date: Date): string {
  return new Intl.DateTimeFormat("fr-FR", {
    month: "short",
    year: "2-digit",
  }).format(date);
}

/** Builds the last `count` months (oldest first) as empty data points. */
function emptyMonths(count: number): MonthlyPoint[] {
  const now = new Date();
  const points: MonthlyPoint[] = [];
  for (let i = count - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    points.push({
      key: monthKey(d),
      label: monthLabel(d),
      revenue: 0,
      orders: 0,
    });
  }
  return points;
}

/**
 * Aggregates the figures shown on the analytics dashboard: monthly revenue,
 * order/quote breakdowns, stock health and the best-selling products.
 */
export async function getAnalytics(months = 12): Promise<AnalyticsData> {
  const since = new Date();
  since.setMonth(since.getMonth() - (months - 1));
  since.setDate(1);
  since.setHours(0, 0, 0, 0);

  const [
    revenueAgg,
    orderCount,
    quoteCount,
    acceptedQuotes,
    clientCount,
    products,
    orderStatusGroups,
    quoteStatusGroups,
    recentOrders,
    topItems,
  ] = await Promise.all([
    prisma.order.aggregate({
      _sum: { total: true },
      where: { status: { in: [...REVENUE_STATUSES] } },
    }),
    prisma.order.count(),
    prisma.quote.count(),
    prisma.quote.count({ where: { status: "ACCEPTED" } }),
    prisma.user.count({ where: { role: "CLIENT" } }),
    prisma.product.findMany({ select: { price: true, stock: true } }),
    prisma.order.groupBy({ by: ["status"], _count: { _all: true } }),
    prisma.quote.groupBy({ by: ["status"], _count: { _all: true } }),
    prisma.order.findMany({
      where: {
        createdAt: { gte: since },
        status: { in: [...REVENUE_STATUSES] },
      },
      select: { total: true, createdAt: true },
    }),
    prisma.orderItem.groupBy({
      by: ["productId"],
      _sum: { quantity: true },
      orderBy: { _sum: { quantity: "desc" } },
      take: 5,
    }),
  ]);

  const monthly = emptyMonths(months);
  const monthIndex = new Map(monthly.map((m, i) => [m.key, i]));
  for (const order of recentOrders) {
    const idx = monthIndex.get(monthKey(order.createdAt));
    if (idx === undefined) continue;
    monthly[idx].revenue += order.total;
    monthly[idx].orders += 1;
  }

  const stockUnits = products.reduce((sum, p) => sum + p.stock, 0);
  const stockValue = products.reduce((sum, p) => sum + p.stock * p.price, 0);
  const lowStockCount = products.filter(
    (p) => p.stock > 0 && p.stock <= 5
  ).length;
  const outOfStockCount = products.filter((p) => p.stock === 0).length;

  const topProductIds = topItems.map((t) => t.productId);
  const [topProductRecords, topProductLines] = await Promise.all([
    topProductIds.length
      ? prisma.product.findMany({
          where: { id: { in: topProductIds } },
          select: { id: true, name: true },
        })
      : Promise.resolve([]),
    topProductIds.length
      ? prisma.orderItem.findMany({
          where: { productId: { in: topProductIds } },
          select: { productId: true, quantity: true, unitPrice: true },
        })
      : Promise.resolve([]),
  ]);
  const nameMap = new Map(topProductRecords.map((p) => [p.id, p.name]));
  const revenueMap = new Map<string, number>();
  for (const line of topProductLines) {
    revenueMap.set(
      line.productId,
      (revenueMap.get(line.productId) ?? 0) + line.quantity * line.unitPrice
    );
  }

  const topProducts: TopProduct[] = topItems.map((item) => ({
    id: item.productId,
    name: nameMap.get(item.productId) ?? "Produit supprimé",
    quantity: item._sum.quantity ?? 0,
    revenue: revenueMap.get(item.productId) ?? 0,
  }));

  const totalRevenue = revenueAgg._sum.total ?? 0;

  return {
    totalRevenue,
    orderCount,
    averageOrderValue: orderCount ? totalRevenue / orderCount : 0,
    quoteCount,
    acceptedQuotes,
    conversionRate: quoteCount ? (acceptedQuotes / quoteCount) * 100 : 0,
    clientCount,
    stockUnits,
    stockValue,
    lowStockCount,
    outOfStockCount,
    monthly,
    ordersByStatus: orderStatusGroups.map((g) => ({
      status: g.status,
      count: g._count._all,
    })),
    quotesByStatus: quoteStatusGroups.map((g) => ({
      status: g.status,
      count: g._count._all,
    })),
    topProducts,
  };
}
