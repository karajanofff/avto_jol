"use client";

import { useState, useTransition } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import { RoadSign } from "@/components/road-signs";
import { Button } from "@/components/ui/button";

type Scenario = { scenario: string; expectedSign: string; explanation: string };
type Option = { type: string; label: string };

export function SignPlacementGame({
  scenarios,
  options,
  submit
}: {
  scenarios: Scenario[];
  options: Option[];
  submit: (scenario: string, selectedSign: string) => Promise<{ isCorrect: boolean; explanation: string }>;
}) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(options[0]?.type ?? "stop");
  const [result, setResult] = useState<{ isCorrect: boolean; explanation: string } | null>(null);
  const [pending, startTransition] = useTransition();
  const scenario = scenarios[index] ?? scenarios[0];

  function check() {
    startTransition(async () => {
      const next = await submit(scenario.scenario, selected);
      setResult(next);
    });
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_340px]">
      <div className="relative min-h-[430px] overflow-hidden rounded-lg border bg-emerald-50">
        <Scene scenario={scenario.scenario} selected={selected} result={result} />
      </div>
      <div className="rounded-lg border bg-white p-4">
        <p className="text-sm font-semibold text-blue-700">Scenariy</p>
        <h3 className="mt-1 text-lg font-bold">{scenario.scenario}</h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Berilgen jol jaǵdayına sáykes belgini tańlań. Sistema jaylasıw mantiǵın tekseredi.
        </p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          {options.map((option) => (
            <button
              type="button"
              key={option.type}
              onClick={() => { setSelected(option.type); setResult(null); }}
              className={`rounded-md border p-2 text-center text-xs font-semibold transition ${selected === option.type ? "border-blue-600 bg-blue-50 text-blue-800 shadow" : "hover:bg-muted"}`}
            >
              <RoadSign type={option.type} className="mx-auto h-14 w-14" />
              <span>{option.label}</span>
            </button>
          ))}
        </div>
        <Button className="mt-4 w-full" onClick={check} disabled={pending}>{pending ? "Tekserilmekte..." : "Belgini tekseriw"}</Button>
        <Button
          className="mt-2 w-full"
          variant="outline"
          onClick={() => { setIndex((value) => (value + 1) % scenarios.length); setResult(null); }}
        >
          Kelesi scenariy
        </Button>
        {result ? (
          <div className={`mt-4 rounded-md p-3 text-sm leading-6 ${result.isCorrect ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-800"}`}>
            <span className="mb-1 flex items-center gap-2 font-bold">
              {result.isCorrect ? <CheckCircle2 size={17} /> : <XCircle size={17} />}
              {result.isCorrect ? "Durıs jaylastırıldı." : "Nadurıs jaylastırıldı."}
            </span>
            {result.explanation}
          </div>
        ) : null}
      </div>
    </div>
  );
}

function Scene({ scenario, selected, result }: { scenario: string; selected: string; result: { isCorrect: boolean; explanation: string } | null }) {
  const isSchool = scenario.includes("Mektep");
  const isParking = scenario.includes("turıw");
  const isZebra = scenario.includes("Zebra");
  const isRoundabout = scenario.includes("Aylanba");
  const isCrossroad = scenario.includes("Kesilispe") || scenario.includes("kesilispe");
  const isNoEntry = scenario.includes("Bir tárepli");
  const isSpeed = scenario.includes("tezlik");
  const isStop = scenario.includes("Toqtaw");

  return (
    <>
      <div className="absolute inset-0 bg-gradient-to-b from-sky-100 to-emerald-100" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-slate-700" />
      <div className="absolute bottom-[4.5rem] left-0 right-0 h-2 bg-white/90" />
      <div className="absolute bottom-16 left-0 right-0 border-t-4 border-dashed border-yellow-300" />

      {isCrossroad || isStop ? <div className="absolute bottom-0 left-[45%] h-full w-28 bg-slate-700" /> : null}
      {isCrossroad || isStop ? <div className="absolute bottom-40 left-[45%] h-2 w-28 bg-white" /> : null}
      {isZebra ? <Zebra /> : null}
      {isSchool ? <School /> : null}
      {isParking ? <ParkingArea /> : null}
      {isRoundabout ? <Roundabout /> : null}
      {isNoEntry ? <NoEntryRoad /> : null}
      {isSpeed ? <SpeedSegment /> : null}

      <div className="absolute bottom-36 right-24 h-20 w-4 rounded bg-slate-500" />
      <RoadSign type={selected} className="absolute bottom-52 right-16 h-24 w-24 drop-shadow-lg" />
      <Car />
      <div className={`absolute left-5 top-5 rounded-md px-3 py-2 text-sm font-bold shadow ${result ? result.isCorrect ? "bg-emerald-600 text-white" : "bg-red-600 text-white" : "bg-white text-slate-900"}`}>
        {result ? result.isCorrect ? "Durıs belgi" : "Qáte belgi" : "Belgini usı ustınǵa jaylastırıń"}
      </div>
    </>
  );
}

function Zebra() {
  return <div className="absolute bottom-5 left-1/2 grid w-52 -translate-x-1/2 grid-cols-6 gap-2">{Array.from({ length: 6 }).map((_, i) => <span key={i} className="h-32 bg-white" />)}</div>;
}

function School() {
  return (
    <div className="absolute left-8 top-16 rounded-md bg-amber-200 px-8 py-6 font-bold text-amber-950 shadow">
      MEKTEP
      <div className="mt-2 h-3 w-24 rounded bg-amber-400" />
    </div>
  );
}

function ParkingArea() {
  return <div className="absolute bottom-44 left-8 grid h-28 w-44 place-items-center rounded-md border-2 border-dashed border-blue-500 bg-blue-50 font-bold text-blue-900">P aymaǵı</div>;
}

function Roundabout() {
  return <div className="absolute bottom-[7.5rem] left-1/2 h-36 w-36 -translate-x-1/2 rounded-full border-[24px] border-slate-700 bg-emerald-100" />;
}

function NoEntryRoad() {
  return (
    <>
      <div className="absolute bottom-40 right-0 h-28 w-64 bg-slate-700" />
      <div className="absolute bottom-52 right-8 rounded bg-red-100 px-3 py-2 text-sm font-bold text-red-800">Bir tárepli jolǵa qarsı kiriw</div>
    </>
  );
}

function SpeedSegment() {
  return <div className="absolute bottom-40 left-8 rounded bg-white px-4 py-3 text-sm font-bold text-slate-800 shadow">Tezlik segmenti bası</div>;
}

function Car() {
  return (
    <>
      <div className="absolute bottom-12 left-24 h-12 w-28 rounded-md bg-blue-600 shadow" />
      <div className="absolute bottom-24 left-[8.5rem] h-9 w-16 rounded bg-sky-300" />
      <div className="absolute bottom-8 left-[7.25rem] h-6 w-6 rounded-full bg-slate-950" />
      <div className="absolute bottom-8 left-60 h-6 w-6 rounded-full bg-slate-950" />
    </>
  );
}
