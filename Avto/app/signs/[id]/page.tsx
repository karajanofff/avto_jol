import { notFound } from "next/navigation";
import { RoadSign } from "@/components/road-signs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { signValue } from "@/lib/signRules";
import { prisma } from "@/lib/prisma";

export default async function SignDetailPage({ params }: { params: { id: string } }) {
  const sign = await prisma.roadSign.findUnique({ where: { id: params.id } });
  if (!sign) notFound();

  return (
    <section className="container-page py-10">
      <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
        <Card>
          <CardHeader>
            <p className="text-sm font-semibold text-blue-700">{sign.category}</p>
            <CardTitle>{sign.name}</CardTitle>
          </CardHeader>
          <CardContent className="grid place-items-center">
            <RoadSign type={sign.svgType} value={signValue(sign.svgType, sign.code)} title={sign.name} className="h-64 w-64" />
          </CardContent>
        </Card>
        <div className="grid gap-4">
          <Card>
            <CardHeader><CardTitle>Belginiń wazıypası</CardTitle></CardHeader>
            <CardContent className="space-y-4 text-slate-700">
              <p>{sign.description}</p>
              <p><b>Haydawshı hám jayaw ushın mánisi:</b> {sign.meaning}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Tuwri jaylasıwı</CardTitle></CardHeader>
            <CardContent className="space-y-4 text-slate-700">
              <p>{sign.correctPlacement}</p>
              <div className="relative h-64 overflow-hidden rounded-lg border bg-emerald-50">
                <RoadScene signType={sign.svgType} signName={sign.name} code={sign.code} />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Nadurıs jaylastırılsa</CardTitle></CardHeader>
            <CardContent className="rounded-md bg-red-50 text-sm leading-6 text-red-800">
              {sign.wrongPlacementExample}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

function RoadScene({ signType, signName, code }: { signType: string; signName: string; code: string }) {
  return (
    <>
      <div className="absolute inset-x-0 bottom-0 h-28 bg-slate-700" />
      <div className="absolute bottom-12 left-0 right-0 h-2 bg-white/90" />
      <div className="absolute bottom-24 left-1/2 h-28 w-16 -translate-x-1/2 bg-slate-700" />
      <div className="absolute bottom-[8.2rem] left-1/2 h-2 w-16 -translate-x-1/2 bg-white" />
      <div className="absolute bottom-28 left-[54%] h-16 w-4 rounded bg-slate-500" />
      <RoadSign type={signType} value={signValue(signType, code)} title={signName} className="absolute bottom-40 left-[49%] h-20 w-20" />
      {signType === "pedestrian-crossing" ? <div className="absolute bottom-4 left-1/2 grid w-40 -translate-x-1/2 grid-cols-5 gap-2">{Array.from({ length: 5 }).map((_, i) => <span key={i} className="h-20 bg-white" />)}</div> : null}
      {signType === "stop" ? <div className="absolute bottom-28 left-[36%] h-2 w-36 bg-white" /> : null}
    </>
  );
}
