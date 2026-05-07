import { LessonCard } from "@/components/LessonCard";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function LessonsPage() {
  const session = await getSession();
  const [lessons, progress] = await Promise.all([
    prisma.lesson.findMany({ orderBy: { order: "asc" } }),
    session ? prisma.lessonProgress.findMany({ where: { userId: session.id, completed: true } }) : []
  ]);
  const completedIds = new Set(progress.map((item) => item.lessonId));

  return (
    <section className="container-page py-10">
      <h1 className="section-title">Jol háreketi qaǵıydaları sabaqları</h1>
      <p className="mt-2 max-w-3xl text-muted-foreground">
        Hár bir sabaq grafik sxema, qısqa túsindirme hám ámeliy nazorat sorawları menen berilgen.
      </p>
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {lessons.map((lesson) => (
          <LessonCard key={lesson.id} lesson={lesson} completed={completedIds.has(lesson.id)} />
        ))}
      </div>
    </section>
  );
}
