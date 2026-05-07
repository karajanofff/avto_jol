import type { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function StatCard({ title, value, icon: Icon, tone = "blue" }: { title: string; value: string | number; icon: LucideIcon; tone?: "blue" | "green" | "yellow" | "red" }) {
  const tones = {
    blue: "from-sky-400/25 text-sky-200",
    green: "from-emerald-400/25 text-emerald-200",
    yellow: "from-yellow-400/25 text-yellow-200",
    red: "from-red-400/25 text-red-200"
  };
  return (
    <Card className="overflow-hidden transition hover:-translate-y-1 hover:border-sky-300/30">
      <CardContent className={`relative flex items-center justify-between bg-gradient-to-br ${tones[tone]} to-transparent pt-5`}>
        <div>
          <p className="text-sm font-semibold text-slate-400">{title}</p>
          <p className="mt-2 text-3xl font-black text-slate-50">{value}</p>
        </div>
        <span className="grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-white/10"><Icon size={24} /></span>
      </CardContent>
    </Card>
  );
}
