import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function LessonCard({ lesson, completed = false }: { lesson: { id: string; title: string; description: string; order: number }; completed?: boolean }) {
  return (
    <Card className="group h-full overflow-hidden transition hover:-translate-y-1 hover:border-sky-300/40">
      <div className="h-1 bg-gradient-to-r from-sky-400 via-emerald-400 to-yellow-300" />
      <CardHeader>
        <div className="mb-2 flex items-center justify-between">
          <span className="grid h-11 w-11 place-items-center rounded-xl border border-sky-300/20 bg-sky-400/10 text-sky-200"><BookOpen size={20} /></span>
          <span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-bold ${completed ? "bg-emerald-400/15 text-emerald-200" : "bg-white/10 text-slate-400"}`}>
            {completed ? <CheckCircle2 size={14} /> : null}{completed ? "Tamamlandı" : "Jol kartası"}
          </span>
        </div>
        <CardTitle>{lesson.order}. {lesson.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="mb-5 text-sm leading-6 text-muted-foreground">{lesson.description}</p>
        <Link className="inline-flex items-center gap-2 text-sm font-bold text-sky-200 transition group-hover:gap-3" href={`/lessons/${lesson.id}`}>
          Sabaqtı ashıw <ArrowRight size={16} />
        </Link>
      </CardContent>
    </Card>
  );
}
