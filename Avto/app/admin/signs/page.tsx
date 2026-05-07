import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/DataTable";
import { RoadSign } from "@/components/road-signs";
import { roadSignCategories, signValue } from "@/lib/signRules";
import { prisma } from "@/lib/prisma";
import { deleteSign, saveSign } from "@/app/admin/actions";

const signTypes = ["stop", "yield", "pedestrian-crossing", "speed-limit", "no-entry", "children", "traffic-light-warning", "parking", "main-road", "no-parking", "turn-right", "roundabout"];

export default async function AdminSignsPage({ searchParams }: { searchParams: { q?: string; category?: string } }) {
  const signs = await prisma.roadSign.findMany({
    where: {
      category: searchParams.category || undefined,
      name: searchParams.q ? { contains: searchParams.q } : undefined
    },
    orderBy: { createdAt: "desc" }
  });

  return (
    <>
      <h1 className="section-title">Jol belgilerin basqarıw</h1>
      <form className="mt-4 flex flex-wrap gap-2">
        <input className="field max-w-xs" name="q" placeholder="Izlew" defaultValue={searchParams.q ?? ""} />
        <select className="field max-w-xs" name="category" defaultValue={searchParams.category ?? ""}>
          <option value="">Barlıq kategoriyalar</option>
          {roadSignCategories.map((category) => <option key={category}>{category}</option>)}
        </select>
        <Button type="submit">Filtrlew</Button>
      </form>
      <Card className="mt-6"><CardHeader><CardTitle>Jańa belgi</CardTitle></CardHeader><CardContent><SignForm /></CardContent></Card>
      <div className="mt-6">
        <DataTable headers={["Belgi", "Ózgertiw", "Kategoriya", "Ámeller"]} rows={signs.map((sign) => [
          <RoadSign key={`${sign.id}-svg`} type={sign.svgType} value={signValue(sign.svgType, sign.code)} title={sign.name} className="h-20 w-20" />,
          <form key={`${sign.id}-edit`} action={saveSign} className="grid min-w-[460px] gap-2">
            <input type="hidden" name="id" value={sign.id} />
            <input className="field" name="name" defaultValue={sign.name} />
            <input className="field" name="code" defaultValue={sign.code} />
            <select className="field" name="category" defaultValue={sign.category}>{roadSignCategories.map((category) => <option key={category}>{category}</option>)}</select>
            <select className="field" name="svgType" defaultValue={sign.svgType}>{signTypes.map((type) => <option key={type}>{type}</option>)}</select>
            <textarea className="textarea" name="description" defaultValue={sign.description} />
            <textarea className="textarea" name="meaning" defaultValue={sign.meaning} />
            <textarea className="textarea" name="correctPlacement" defaultValue={sign.correctPlacement} />
            <textarea className="textarea" name="wrongPlacementExample" defaultValue={sign.wrongPlacementExample} />
            <Button size="sm" type="submit">Saqlaw</Button>
          </form>,
          sign.category,
          <form key={`${sign.id}-delete`} action={deleteSign}>
            <input type="hidden" name="id" value={sign.id} />
            <Button size="sm" variant="destructive">Óshiriw</Button>
          </form>
        ])} />
      </div>
    </>
  );
}

function SignForm() {
  return (
    <form action={saveSign} className="grid gap-3 md:grid-cols-2">
      <input className="field" name="name" placeholder="Belgi atı" />
      <input className="field" name="code" placeholder="CODE" />
      <select className="field" name="category">{roadSignCategories.map((category) => <option key={category}>{category}</option>)}</select>
      <select className="field" name="svgType">{signTypes.map((type) => <option key={type}>{type}</option>)}</select>
      <textarea className="textarea md:col-span-2" name="description" placeholder="Wazıypası" />
      <textarea className="textarea md:col-span-2" name="meaning" placeholder="Mánisi" />
      <textarea className="textarea md:col-span-2" name="correctPlacement" placeholder="Tuwri jaylasıwı" />
      <textarea className="textarea md:col-span-2" name="wrongPlacementExample" placeholder="Nadurıs jaylastırıw qátesi" />
      <Button className="md:col-span-2" type="submit">Qosıw</Button>
    </form>
  );
}
