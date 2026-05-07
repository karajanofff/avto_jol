import { ResultsChart } from "@/components/ResultsChart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/DataTable";
import { prisma } from "@/lib/prisma";

export default async function AdminStatisticsPage() {
  const [results, simulations] = await Promise.all([
    prisma.quizResult.findMany({ orderBy: { createdAt: "asc" }, include: { user: true } }),
    prisma.simulationResult.findMany({ orderBy: { createdAt: "desc" }, include: { user: true }, take: 20 })
  ]);
  const chartData = results.map((result, index) => ({ name: `${index + 1}`, percentage: Math.round(result.percentage), score: result.score }));

  return (
    <>
      <h1 className="section-title">Ulıwma statistika</h1>
      <Card className="mt-6">
        <CardHeader><CardTitle>Test nátiyjelerin talqılaw</CardTitle></CardHeader>
        <CardContent>{chartData.length ? <ResultsChart data={chartData} type="bar" /> : <p className="text-sm text-muted-foreground">Ázirshe test nátiyjesi joq.</p>}</CardContent>
      </Card>
      <div className="mt-6">
        <DataTable
          headers={["Paydalanıwshı", "Ball", "Payız", "Sáne"]}
          rows={results.slice(-20).reverse().map((result) => [result.user.name, `${result.score}/${result.total}`, `${Math.round(result.percentage)}%`, result.createdAt.toLocaleString()])}
        />
      </div>
      <h2 className="mt-8 text-xl font-bold">Simulyaciya jazıwları</h2>
      <div className="mt-4">
        <DataTable headers={["Paydalanıwshı", "Túri", "Scenariy", "Nátiyje"]} rows={simulations.map((simulation) => [simulation.user.name, simulation.simulationType, simulation.scenario, simulation.isCorrect ? "Durıs" : "Qáte"])} />
      </div>
    </>
  );
}
