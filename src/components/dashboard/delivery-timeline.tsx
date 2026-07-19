import { DELIVERY_STATUS_LABELS } from "@/lib/delivery";
import { formatDateTime } from "@/lib/format";
import type { DeliveryStatus } from "@prisma/client";

export type TimelineEvent = {
  id: string;
  status: DeliveryStatus;
  note: string | null;
  location: string | null;
  createdAt: Date;
};

export function DeliveryTimeline({ events }: { events: TimelineEvent[] }) {
  if (events.length === 0) {
    return <p className="text-sm text-slate-400">Aucun événement de suivi.</p>;
  }
  return (
    <ol className="relative space-y-4 border-l border-slate-200 pl-5">
      {events.map((e, i) => (
        <li key={e.id} className="relative">
          <span
            className={`absolute -left-[26px] top-1 h-3 w-3 rounded-full ring-2 ring-white ${
              i === 0 ? "bg-brand-orange" : "bg-slate-300"
            }`}
          />
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-medium text-navy">
              {DELIVERY_STATUS_LABELS[e.status]}
            </span>
            <span className="text-xs text-slate-400">
              {formatDateTime(e.createdAt)}
            </span>
          </div>
          {e.location ? (
            <p className="text-xs text-slate-500">{e.location}</p>
          ) : null}
          {e.note ? <p className="text-sm text-slate-500">{e.note}</p> : null}
        </li>
      ))}
    </ol>
  );
}
