import Link from "next/link";
import { BarChart3, BookOpen, ClipboardList, Gauge, TrafficCone, Users } from "lucide-react";

const items = [
  ["/admin", "Panel", Gauge],
  ["/admin/lessons", "Sabaqlar", BookOpen],
  ["/admin/signs", "Belgiler", TrafficCone],
  ["/admin/questions", "Sorawlar", ClipboardList],
  ["/admin/users", "Paydalanıwshılar", Users],
  ["/admin/statistics", "Statistika", BarChart3]
] as const;

export function AdminSidebar() {
  return (
    <aside className="sticky top-24 h-fit rounded-2xl border border-white/10 bg-slate-950/45 p-3 shadow-soft backdrop-blur-xl">
      <div className="mb-3 rounded-xl bg-sky-400/10 p-3 text-sm font-black text-sky-200">Admin cockpit</div>
      <nav className="grid gap-1">
        {items.map(([href, label, Icon]) => (
          <Link key={href} href={href} className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-slate-300 transition hover:bg-sky-400/10 hover:text-sky-100">
            <Icon size={16} /> {label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
