import { BarChart3, BookOpen, ClipboardList, TrafficCone, Users } from "lucide-react";
import { StatCard } from "@/components/StatCard";
import { prisma } from "@/lib/prisma";

export default async function AdminPage() {
  const [users, lessons, signs, questions, results] = await Promise.all([
    prisma.user.count(),
    prisma.lesson.count(),
    prisma.roadSign.count(),
    prisma.quizQuestion.count(),
    prisma.quizResult.count()
  ]);

  return (
    <>
      <h1 className="section-title">Admin panel</h1>
      <p className="mt-2 text-muted-foreground">Sabaqlar, jol belgileri, test sorawları hám statistikanı basqarıw.</p>
      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <StatCard title="Paydalanıwshılar" value={users} icon={Users} />
        <StatCard title="Sabaqlar" value={lessons} icon={BookOpen} tone="green" />
        <StatCard title="Belgiler" value={signs} icon={TrafficCone} tone="yellow" />
        <StatCard title="Sorawlar" value={questions} icon={ClipboardList} tone="red" />
        <StatCard title="Nátiyjeler" value={results} icon={BarChart3} />
      </div>
    </>
  );
}
