import Link from "next/link";
import type { CSSProperties } from "react";
import { Activity, BookCheck, ClipboardCheck, Gauge, Trophy, Zap } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { StatCard } from "@/components/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default async function DashboardPage() {
  const user = await requireUser();
  const [completed, totalLessons, results, last, nextLesson] = await Promise.all([
    prisma.lessonProgress.count({ where: { userId: user.id, completed: true } }),
    prisma.lesson.count(),
    prisma.quizResult.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" }, take: 5 }),
    prisma.simulationResult.findFirst({ where: { userId: user.id }, orderBy: { createdAt: "desc" } }),
    prisma.lesson.findFirst({ where: { lessonProgress: { none: { userId: user.id, completed: true } } }, orderBy: { order: "asc" } })
  ]);
  const avg = results.length ? Math.round(results.reduce((sum, result) => sum + result.percentage, 0) / results.length) : 0;
  const progress = totalLessons ? Math.round((completed / totalLessons) * 100) : 0;

  return (
    <section className="container-page py-10">
      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-sky-400/15 via-white/[0.05] to-emerald-400/10 p-6 shadow-soft">
        <p className="text-sm font-bold uppercase text-sky-200">Digital cockpit</p>
        <h1 className="mt-2 text-4xl font-black text-slate-50">Sálem, {user.name}</h1>
        <p className="mt-2 text-slate-300">Oqıw ilgerilewińiz, test nátiyjeleri hám kelesi shınıǵıw usınısları bir panelde.</p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-4">
        <StatCard title="Tamamlanǵan sabaqlar" value={`${completed}/${totalLessons}`} icon={BookCheck} tone="green" />
        <StatCard title="Testler sanı" value={results.length} icon={ClipboardCheck} tone="blue" />
        <StatCard title="Ortasha nátiyje" value={`${avg}%`} icon={Trophy} tone="yellow" />
        <StatCard title="Sońǵı simulyaciya" value={last ? last.scenario : "Joq"} icon={Activity} tone="red" />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[360px_1fr_360px]">
        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><Gauge size={20} />Ilgerilew kórsetkishi</CardTitle></CardHeader>
          <CardContent>
            <div className="mx-auto grid h-52 w-52 place-items-center rounded-full border border-sky-300/30 bg-[conic-gradient(#38bdf8_var(--p),rgba(255,255,255,0.08)_0)] p-4" style={{ "--p": `${progress}%` } as CSSProperties}>
              <div className="grid h-40 w-40 place-items-center rounded-full bg-[#050816] text-center">
                <div>
                  <p className="text-5xl font-black text-sky-200">{progress}%</p>
                  <p className="text-xs font-semibold text-slate-400">sabaq ilgerilewi</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Sońǵı test nátiyjeleri</CardTitle></CardHeader>
          <CardContent className="grid gap-3">
            {results.map((result) => (
              <div key={result.id} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] p-4">
                <span className="text-sm text-slate-300">{result.createdAt.toLocaleDateString()}</span>
                <b className="text-sky-200">{result.score}/{result.total} - {Math.round(result.percentage)}%</b>
              </div>
            ))}
            {!results.length ? <p className="text-sm text-muted-foreground">Ázirshe test nátiyjesi joq.</p> : null}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><Zap size={20} />Kelesi trening</CardTitle></CardHeader>
          <CardContent>
            {nextLesson ? (
              <>
                <h3 className="font-bold text-slate-50">{nextLesson.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{nextLesson.description}</p>
                <Button asChild className="mt-4"><Link href={`/lessons/${nextLesson.id}`}>Sabaqtı ashıw</Link></Button>
              </>
            ) : <p className="text-sm text-emerald-300">Barlıq sabaqlar tamamlandı.</p>}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
