import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { RoadSign } from "@/components/road-signs";
import { Card, CardContent } from "@/components/ui/card";
import { signValue } from "@/lib/signRules";

export function RoadSignCard({ sign }: { sign: { id: string; code?: string; name: string; category: string; meaning: string; correctPlacement?: string; svgType: string } }) {
  return (
    <Card className="group h-full overflow-hidden transition hover:-translate-y-1 hover:border-sky-300/40 hover:shadow-[0_24px_90px_rgba(56,189,248,0.16)]">
      <CardContent className="flex h-full flex-col pt-5">
        <div className="grid place-items-center rounded-2xl border border-white/10 bg-slate-950/45 p-5">
          <RoadSign type={sign.svgType} value={signValue(sign.svgType, sign.code)} title={sign.name} className="h-32 w-32 drop-shadow-xl" />
        </div>
        <p className="mt-4 w-fit rounded-full bg-sky-400/10 px-2 py-1 text-xs font-bold text-sky-200">{sign.category}</p>
        <h3 className="mt-3 font-black text-slate-50">{sign.name}</h3>
        <p className="mt-3 line-clamp-3 flex-1 text-sm leading-6 text-muted-foreground">{sign.meaning}</p>
        <p className="mt-3 flex items-center gap-2 text-xs font-semibold text-emerald-200"><MapPin size={14} />Tuwri jaylasıw indikatorı</p>
        <Link className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-sky-200 transition group-hover:gap-3" href={`/signs/${sign.id}`}>
          Tolıq maǵlıwmat <ArrowRight size={16} />
        </Link>
      </CardContent>
    </Card>
  );
}
