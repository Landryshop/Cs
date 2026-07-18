import {
  FiClipboard,
  FiUsers,
  FiShoppingCart,
  FiGlobe,
  FiClock,
  FiGrid,
} from "react-icons/fi";
import { stats } from "@/lib/site";

const icons = [FiClipboard, FiUsers, FiShoppingCart, FiGlobe, FiClock, FiGrid];

export function StatsBar() {
  return (
    <section className="bg-white pb-4">
      <div className="container-cs">
        <div className="grid grid-cols-2 gap-6 rounded-2xl bg-navy-950 px-6 py-8 text-white sm:grid-cols-3 lg:grid-cols-6">
          {stats.map((s, i) => {
            const Icon = icons[i];
            return (
              <div key={s.label} className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/10 text-brand-orange">
                  <Icon className="text-xl" />
                </span>
                <div>
                  <div className="font-heading text-xl font-extrabold text-brand-orange">
                    {s.value}
                  </div>
                  <div className="text-xs text-slate-300">{s.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
