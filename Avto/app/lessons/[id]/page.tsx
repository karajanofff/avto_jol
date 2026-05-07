import { notFound, redirect } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RoadSignGraphic } from "@/components/RoadSignGraphic";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";

export default async function LessonDetailPage({ params }: { params: { id: string } }) {
  await requireUser();
  const lesson = await prisma.lesson.findUnique({ where: { id: params.id } });
  if (!lesson) notFound();

  async function complete() {
    "use server";

    const user = await requireUser();
    const currentLesson = await prisma.lesson.findUnique({ where: { id: params.id }, select: { id: true } });
    if (!currentLesson) redirect("/lessons");
    await prisma.lessonProgress.upsert({
      where: { userId_lessonId: { userId: user.id, lessonId: params.id } },
      update: { completed: true },
      create: { userId: user.id, lessonId: params.id, completed: true }
    });
    redirect("/dashboard");
  }

  return (
    <section className="container-page py-10">
      <p className="text-sm font-semibold text-sky-200">Sabaq {lesson.order}</p>
      <h1 className="section-title mt-2">{lesson.title}</h1>
      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_320px]">
        <Card>
          <CardHeader><CardTitle>Sabaq mazmunı</CardTitle></CardHeader>
          <CardContent className="space-y-5 text-slate-700">
            <p className="leading-8">{lesson.content}</p>
            <div className="rounded-lg bg-slate-50 p-4">
              <h3 className="font-semibold">Baqlaw sorawları</h3>
              <ul className="mt-3 grid gap-2 text-sm text-muted-foreground">
                <li>Bul tema qaysı qáwipsizlik jaǵdayın túsindiredi?</li>
                <li>Belgiler hám svetofor signalları ámelde qalay baylanısadı?</li>
                <li>Real jol jaǵdayında qaysı háreket eń durıs boladı?</li>
              </ul>
            </div>
            <form action={complete}><Button><CheckCircle2 size={18} />Sabaqtı tamamıw</Button></form>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Grafik sxema</CardTitle></CardHeader>
          <CardContent>
            <RoadSignGraphic category="Eskertiwshi belgiler" label={lesson.title} />
            <p className="mt-4 text-sm text-muted-foreground">Belgi arqalı temaǵa tiyisli grafik sxema kórsetiledi.</p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
