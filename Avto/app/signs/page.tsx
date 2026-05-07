import { RoadSignCard } from "@/components/RoadSignCard";
import { roadSignCategories } from "@/lib/signRules";
import { prisma } from "@/lib/prisma";

export default async function SignsPage({ searchParams }: { searchParams: { category?: string } }) {
  const activeCategory = searchParams.category;
  const signs = await prisma.roadSign.findMany({
    where: activeCategory ? { category: activeCategory } : undefined,
    orderBy: [{ category: "asc" }, { name: "asc" }]
  });

  return (
    <section className="container-page py-10">
      <h1 className="section-title">Jol belgileri katalogı</h1>
      <p className="mt-2 max-w-3xl text-muted-foreground">
        Hár bir belgi rásmiy forma, reń hám kategoriyaǵa jaqın SVG komponent retinde berilgen. Belginiń mánisi hám tuwri jaylasıw ornı detail sahifada túsindirilgen.
      </p>
      <div className="mt-6 flex flex-wrap gap-2">
        <a className={`rounded-md border px-3 py-2 text-sm ${!activeCategory ? "bg-blue-600 text-white" : "bg-white hover:bg-muted"}`} href="/signs">Barlıǵı</a>
        {roadSignCategories.map((category) => (
          <a
            key={category}
            className={`rounded-md border px-3 py-2 text-sm ${activeCategory === category ? "bg-blue-600 text-white" : "bg-white hover:bg-muted"}`}
            href={`/signs?category=${encodeURIComponent(category)}`}
          >
            {category}
          </a>
        ))}
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {signs.map((sign) => <RoadSignCard key={sign.id} sign={sign} />)}
      </div>
    </section>
  );
}
