import { redirect } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { RoadSign } from "@/components/road-signs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getSession, loginUser } from "@/lib/auth";

export default async function LoginPage({ searchParams }: { searchParams: { error?: string } }) {
  if (await getSession()) redirect("/dashboard");

  async function action(formData: FormData) {
    "use server";

    const result = await loginUser(formData);
    if (!result.ok) redirect(`/login?error=${encodeURIComponent(result.message)}`);
    redirect("/dashboard");
  }

  return (
    <section className="container-page grid min-h-[720px] items-center gap-8 py-12 lg:grid-cols-[480px_1fr]">
      <Card className="w-full">
        <CardHeader>
          <ShieldCheck className="text-sky-300" />
          <CardTitle>Platformaǵa kirisiw</CardTitle>
        </CardHeader>
        <CardContent>
          {searchParams.error ? <p className="mb-4 rounded-lg bg-red-500/10 p-3 text-sm font-semibold text-red-200">{searchParams.error}</p> : null}
          <form action={action} className="grid gap-4">
            <input className="field" name="email" type="email" placeholder="Email" required />
            <input className="field" name="password" type="password" placeholder="Parol" required />
            <Button type="submit">Kirisiw</Button>
          </form>
          <p className="mt-4 rounded-lg border border-white/10 bg-white/5 p-3 text-sm text-muted-foreground">Demo admin: admin@example.com / admin12345</p>
        </CardContent>
      </Card>
      <AuthVisual />
    </section>
  );
}

function AuthVisual() {
  return (
    <div className="relative hidden min-h-[520px] overflow-hidden rounded-3xl border border-white/10 bg-white/[0.05] shadow-soft lg:block">
      <div className="absolute inset-x-0 bottom-0 h-44 bg-slate-800" />
      <div className="absolute bottom-20 left-0 right-0 border-t-4 border-dashed border-yellow-300" />
      <div className="absolute bottom-28 left-16 h-12 w-32 rounded-xl bg-blue-500 shadow-[0_0_38px_rgba(59,130,246,0.4)]" />
      <div className="absolute bottom-40 left-28 h-10 w-16 rounded-xl bg-sky-300" />
      <RoadSign type="stop" className="absolute bottom-44 right-28 h-28 w-28" />
      <RoadSign type="pedestrian-crossing" className="absolute right-12 top-14 h-24 w-24" />
      <div className="absolute left-8 top-8 rounded-2xl bg-slate-950/60 p-5 backdrop-blur">
        <p className="text-sm font-bold text-sky-200">Qáwipsiz oqıw sessiyası</p>
        <p className="mt-2 max-w-xs text-sm text-slate-400">Kirisiw, ilgerilew hám test nátiyjeleri bir paydalanıwshı profilinde saqlanadı.</p>
      </div>
    </div>
  );
}
