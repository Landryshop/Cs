import { formatPrice } from "@/lib/format";

type BarChartDatum = {
  label: string;
  value: number;
  hint?: string;
};

/** Vertical bar chart rendered with plain divs — no client-side dependency. */
export function BarChart({
  data,
  format = "number",
}: {
  data: BarChartDatum[];
  format?: "number" | "price";
}) {
  const max = Math.max(1, ...data.map((d) => d.value));
  const render = (v: number) =>
    format === "price" ? formatPrice(v) : v.toLocaleString("fr-FR");

  return (
    <div className="flex h-56 items-end gap-1.5">
      {data.map((d) => (
        <div
          key={d.label}
          className="group flex flex-1 flex-col items-center justify-end gap-2"
        >
          <div className="relative flex w-full flex-1 items-end">
            <div
              className="w-full rounded-t bg-brand-orange/80 transition-all group-hover:bg-brand-orange"
              style={{ height: `${Math.max(2, (d.value / max) * 100)}%` }}
            />
            <span className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-navy px-2 py-1 text-[10px] font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100">
              {d.hint ?? render(d.value)}
            </span>
          </div>
          <span className="text-[10px] font-medium text-slate-400">
            {d.label}
          </span>
        </div>
      ))}
    </div>
  );
}

type BreakdownItem = {
  label: string;
  value: number;
  color?: string;
};

/** Horizontal proportional bars for categorical breakdowns (statuses…). */
export function BreakdownBars({ items }: { items: BreakdownItem[] }) {
  const total = items.reduce((sum, i) => sum + i.value, 0);
  if (total === 0) {
    return (
      <p className="py-6 text-center text-sm text-slate-400">Aucune donnée.</p>
    );
  }
  return (
    <ul className="space-y-3">
      {items.map((item) => {
        const pct = Math.round((item.value / total) * 100);
        return (
          <li key={item.label}>
            <div className="mb-1 flex items-center justify-between text-sm">
              <span className="font-medium text-navy">{item.label}</span>
              <span className="text-slate-500">
                {item.value} <span className="text-slate-400">({pct}%)</span>
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full ${item.color ?? "bg-brand-blue"}`}
                style={{ width: `${pct}%` }}
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
