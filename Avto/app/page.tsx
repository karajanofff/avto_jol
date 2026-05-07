import { Hero } from "@/components/Hero";
import { Card, CardContent } from "@/components/ui/card";
import { prisma } from "@/lib/prisma";
import { BookOpen, ChartNoAxesCombined, Shapes, TrafficCone } from "lucide-react";

export default async function HomePage() {
  const [lessonCount, signCount, questionCount, resultCount] = await Promise.all([
    prisma.lesson.count(),
    prisma.roadSign.count(),
    prisma.quizQuestion.count(),
    prisma.quizResult.count()
  ]);

  const features = [
    ["Grafik sabaqlar", `${lessonCount} sabaq real bazadan júklenedi.`, BookOpen],
    ["Canvas simulyaciya", "Svetofor, kesilispe hám zebra jaǵdayları interaktiv kórsetiledi.", Shapes],
    ["Test hám nátiyje", `${questionCount} soraw tiykarında test tapsırılıp, ${resultCount} nátiyje saqlanǵan.`, ChartNoAxesCombined],
    ["Jol belgileri", `${signCount} belgi rásmiy forma hám kategoriyaǵa sáykes SVG menen berilgen.`, TrafficCone]
  ] as const;

  return (
    <>
      <Hero />
      <section className="container-page grid gap-4 py-12 md:grid-cols-4">
        {features.map(([title, text, Icon]) => (
          <Card key={title} className="transition hover:-translate-y-1 hover:shadow-xl">
            <CardContent className="pt-5">
              <Icon className="mb-4 text-blue-700" size={28} />
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
            </CardContent>
          </Card>
        ))}
      </section>
    </>
  );
}
