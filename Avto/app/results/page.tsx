import { Award, ClipboardCheck, Percent, TrendingUp } from "lucide-react";
import { ResultsChart } from "@/components/ResultsChart";
import { StatCard } from "@/components/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function ResultsPage() {
  const user = await requireUser();
  const results = await prisma.quizResult.findMany({ where: { userId: user.id }, orderBy: { createdAt: "asc" } });
  const best = results.reduce((max, result) => Math.max(max, result.percentage), 0);
  const avg = results.length ? Math.round(results.reduce((sum, result) => sum + result.percentage, 0) / results.length) : 0;
  const chartData = results.map((result, index) => ({ name: `${index + 1}-test`, percentage: Math.round(result.percentage), score: result.score }));

  return (
    <section className="container-page py-10">
      <h1 className="section-title">Nátiyjeler hám ilgerilew</h1>
      <div className="mt-8 grid gap-4 md:grid-cols-4">
        <StatCard title="Testler" value={results.length} icon={ClipboardCheck} />
        <StatCard title="Ortasha" value={`${avg}%`} icon={Percent} tone="green" />
        <StatCard title="Eń jaqsı" value={`${Math.round(best)}%`} icon={Award} tone="yellow" />
        <StatCard title="Baǵdar" value={results.length > 1 ? "Bar" : "Joq"} icon={TrendingUp} tone="red" />
      </div>
      <Card className="mt-8">
        <CardHeader><CardTitle>Test balları grafigi</CardTitle></CardHeader>
        <CardContent>{chartData.length ? <ResultsChart data={chartData} /> : <p className="text-sm text-muted-foreground">Grafik ushın aldın test tapsırıń.</p>}</CardContent>
      </Card>
    </section>
  );
}
