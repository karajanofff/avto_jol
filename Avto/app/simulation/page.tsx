import { Activity, CheckCircle2, Cpu, Gauge } from "lucide-react";
import type { ReactNode } from "react";
import { CrossroadCanvas } from "@/components/CrossroadCanvas";
import { PedestrianCrossingCanvas } from "@/components/PedestrianCrossingCanvas";
import { SignPlacementGame } from "@/components/SignPlacementGame";
import { TrafficLightCanvas } from "@/components/TrafficLightCanvas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { simulationScenarios } from "@/data/simulationScenarios";
import { checkPlacement } from "@/lib/simulationRules";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";

const signOptions = [
  { type: "children", label: "Balalar" },
  { type: "pedestrian-crossing", label: "Jayaw" },
  { type: "yield", label: "Jol beriń" },
  { type: "stop", label: "STOP" },
  { type: "no-entry", label: "Kiriw qadaǵan" },
  { type: "speed-limit", label: "50" },
  { type: "parking", label: "Parkovka" },
  { type: "roundabout", label: "Aylanba" }
];

export default async function SimulationPage() {
  await requireUser();

  async function logSimulation(formData: FormData) {
    "use server";

    const user = await requireUser();
    await prisma.simulationResult.create({
      data: {
        userId: user.id,
        simulationType: String(formData.get("type")),
        scenario: String(formData.get("scenario") ?? "Oqıw panelin kóriw"),
        selectedSign: String(formData.get("selectedSign") ?? "none"),
        isCorrect: true,
        explanation: "Paydalanıwshı simulyaciyanı kórdi."
      }
    });
  }

  async function submitPlacement(scenario: string, selectedSign: string) {
    "use server";

    const user = await requireUser();
    const result = checkPlacement(scenario, selectedSign);
    await prisma.simulationResult.create({
      data: { userId: user.id, simulationType: "sign-placement", scenario, selectedSign, isCorrect: result.isCorrect, explanation: result.explanation }
    });
    return result;
  }

  return (
    <section className="container-page py-10">
      <div className="grid gap-4 lg:grid-cols-[1fr_340px]">
        <div>
          <p className="text-sm font-black uppercase text-sky-200">Oqıw paneli</p>
          <h1 className="section-title mt-2">Kompyuter grafikası simulyaciyaları</h1>
          <p className="mt-3 max-w-3xl text-muted-foreground">
            Svetofor, kesilispe, zebra hám jol belgilerin tuwri jaylastırıw mashıǵı premium road-safety simulator panelinde.
          </p>
        </div>
        <Card>
          <CardContent className="grid gap-3 pt-5">
            <Status icon={Cpu} label="Grafikalıq qozǵaltqısh" value="Canvas + SVG" />
            <Status icon={Gauge} label="Oqıw rejimi" value="Interaktiv" />
            <Status icon={CheckCircle2} label="Bazaǵa jazıw" value="Islep tur" />
          </CardContent>
        </Card>
      </div>

      <div className="mt-8 grid gap-6">
        <SimulatorCard title="Svetofor simulyaciyası" type="Svetofor" logSimulation={logSimulation} note="Qızıl, sarı, jasıl signal hám jayaw indikatorı.">
          <TrafficLightCanvas />
        </SimulatorCard>
        <SimulatorCard title="Kesilispe simulyaciyası" type="Kesilispe" logSimulation={logSimulation} note="STOP hám Jol beriń belgileri kiriw noqatlarında jaylasadı.">
          <CrossroadCanvas />
        </SimulatorCard>
        <SimulatorCard title="Jayawlar ótiw ornı" type="Jayawlar ótiw ornı" logSimulation={logSimulation} note="Zebra, toqtaw sızıǵı hám jayaw belgisi bir sahnada.">
          <PedestrianCrossingCanvas />
        </SimulatorCard>
        <Card className="overflow-hidden">
          <CardHeader className="border-b border-white/10 bg-white/[0.03]">
            <CardTitle>Jol belgilerin tuwri jaylastırıw mashıǵı</CardTitle>
            <p className="text-sm text-muted-foreground">Scenariyge sáykes belgini tańlań hám sistema qáteni túsindiredi.</p>
          </CardHeader>
          <CardContent className="pt-5">
            <SignPlacementGame scenarios={simulationScenarios} options={signOptions} submit={submitPlacement} />
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function SimulatorCard({ title, type, note, logSimulation, children }: { title: string; type: string; note: string; logSimulation: (formData: FormData) => Promise<void>; children: ReactNode }) {
  return (
    <Card className="overflow-hidden">
      <div className="grid lg:grid-cols-[260px_1fr_260px]">
        <div className="border-b border-white/10 bg-slate-950/35 p-5 lg:border-b-0 lg:border-r">
          <p className="text-xs font-black uppercase text-sky-200">Scenariy tańlaw</p>
          <h2 className="mt-3 text-xl font-black text-slate-50">{title}</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">{note}</p>
          <form action={logSimulation} className="mt-5">
            <input type="hidden" name="type" value={type} />
            <button className="rounded-lg border border-emerald-300/25 bg-emerald-400/10 px-3 py-2 text-sm font-bold text-emerald-200">Kórildi dep belgilew</button>
          </form>
        </div>
        <div className="bg-slate-950/30 p-5">{children}</div>
        <div className="border-t border-white/10 bg-slate-950/35 p-5 lg:border-l lg:border-t-0">
          <p className="text-xs font-black uppercase text-emerald-200">Túsindirme paneli</p>
          <div className="mt-4 grid gap-3 text-sm text-slate-300">
            <p className="rounded-xl bg-white/[0.04] p-3">Belgiler jol sahnasında qarar qabıllaw noqatınan aldın jaylasadı.</p>
            <p className="rounded-xl bg-white/[0.04] p-3">Status: <span className="font-bold text-emerald-200">Qáwipsiz</span></p>
            <p className="flex items-center gap-2 rounded-xl bg-sky-400/10 p-3 text-sky-200"><Activity size={16} />Waqıtında vizual baylanıs</p>
          </div>
        </div>
      </div>
    </Card>
  );
}

function Status({ icon: Icon, label, value }: { icon: typeof Cpu; label: string; value: string }) {
  return (
    <div className="flex items-center justify-between rounded-xl bg-white/[0.04] p-3">
      <span className="flex items-center gap-2 text-sm text-slate-400"><Icon size={16} />{label}</span>
      <b className="text-sky-200">{value}</b>
    </div>
  );
}
