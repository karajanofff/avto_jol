import Link from "next/link";
import { Activity, BookOpen, Gauge, PlayCircle, Radar, TrafficCone } from "lucide-react";
import { MotionFade } from "@/components/MotionFade";
import { RoadSign } from "@/components/road-signs";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="container-page grid min-h-[calc(100vh-5rem)] items-center gap-10 py-14 lg:grid-cols-[1fr_1.05fr]">
        <MotionFade className="max-w-3xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-sky-300/20 bg-sky-400/10 px-4 py-2 text-sm font-bold text-sky-200">
            <Radar size={16} /> Aqıllı háreketti úyretiw simulyatorı
          </div>
          <h1 className="text-5xl font-black leading-[1.02] tracking-tight text-slate-50 md:text-7xl">
            Kompyuter grafikası járdeminde jol háreketi qaǵıydaların interaktiv úyreniń
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Svetofor, kesilispe, jayaw júriwshi hám jol belgileri simulyaciyaları arqalı qáwipsiz háreket mádeniyatın qáliplestiriwshi platforma.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild size="lg"><Link href="/simulation"><PlayCircle size={19} />Simulyaciyanı baslaw</Link></Button>
            <Button asChild size="lg" variant="outline"><Link href="/signs"><TrafficCone size={19} />Jol belgilerin kóriw</Link></Button>
          </div>
          <div className="mt-10 grid max-w-xl grid-cols-3 gap-3">
            {[
              ["25+", "jol belgisi"],
              ["40+", "test sorawı"],
              ["4", "simulyaciya"]
            ].map(([value, label]) => (
              <div key={label} className="rounded-xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur">
                <p className="text-3xl font-black text-sky-200">{value}</p>
                <p className="text-xs font-semibold text-slate-400">{label}</p>
              </div>
            ))}
          </div>
        </MotionFade>

        <MotionFade className="relative min-h-[560px] overflow-hidden rounded-3xl border border-white/10 bg-white/[0.05] shadow-soft backdrop-blur-xl">
          <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(56,189,248,0.16),transparent_35%),linear-gradient(240deg,rgba(34,197,94,0.12),transparent_35%)]" />
          <div className="absolute inset-x-0 bottom-0 h-56 bg-slate-800" />
          <div className="absolute bottom-24 left-0 right-0 h-2 bg-slate-950" />
          <div className="absolute bottom-[7.2rem] left-0 right-0 border-t-4 border-dashed border-yellow-300" />
          <div className="absolute bottom-0 left-[45%] h-72 w-28 bg-slate-800" />
          <div className="absolute bottom-36 left-[45%] grid w-28 grid-cols-4 gap-2 px-3">
            {Array.from({ length: 4 }).map((_, i) => <span key={i} className="h-24 bg-white/90" />)}
          </div>
          <div className="absolute bottom-28 left-20 h-14 w-36 rounded-xl bg-blue-500 shadow-[0_0_42px_rgba(59,130,246,0.45)]" />
          <div className="absolute bottom-[10.2rem] left-28 h-10 w-20 rounded-xl bg-sky-300" />
          <div className="absolute bottom-[6.3rem] left-28 h-7 w-7 rounded-full bg-slate-950" />
          <div className="absolute bottom-[6.3rem] left-56 h-7 w-7 rounded-full bg-slate-950" />
          <div className="absolute bottom-48 left-[62%] h-32 w-12 rounded-2xl bg-slate-950 p-2 shadow-[0_0_32px_rgba(34,197,94,0.25)]">
            <span className="block h-7 w-7 rounded-full bg-red-500/40" />
            <span className="mt-3 block h-7 w-7 rounded-full bg-yellow-400/40" />
            <span className="mt-3 block h-7 w-7 rounded-full bg-emerald-400" />
          </div>
          <RoadSign type="pedestrian-crossing" className="absolute bottom-52 left-[33%] h-24 w-24 drop-shadow-xl" />
          <RoadSign type="stop" className="absolute bottom-44 right-[20%] h-24 w-24 drop-shadow-xl" />
          <RoadSign type="speed-limit" value={50} className="absolute bottom-24 right-10 h-24 w-24 drop-shadow-xl" />
          <div className="absolute right-8 top-8 w-56 rounded-2xl border border-white/10 bg-slate-950/60 p-4 backdrop-blur-xl">
            <div className="flex items-center gap-2 text-sky-200"><Gauge size={18} /><b>Oqıw paneli</b></div>
            <div className="mt-4 grid gap-3">
              <Metric icon={Activity} label="Qáwipsizlik" value="92%" />
              <Metric icon={BookOpen} label="Ilgerilew" value="6/6" />
              <Metric icon={TrafficCone} label="Belgiler" value="25" />
            </div>
          </div>
        </MotionFade>
      </div>
    </section>
  );
}

function Metric({ icon: Icon, label, value }: { icon: typeof Activity; label: string; value: string }) {
  return (
    <div className="flex items-center justify-between rounded-xl bg-white/5 p-3">
      <span className="flex items-center gap-2 text-xs font-semibold text-slate-400"><Icon size={14} />{label}</span>
      <b className="text-slate-50">{value}</b>
    </div>
  );
}
