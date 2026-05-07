import { redirect } from "next/navigation";
import { UserPlus } from "lucide-react";
import { RoadSign } from "@/components/road-signs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getSession, registerUser } from "@/lib/auth";

export default async function RegisterPage({ searchParams }: { searchParams: { error?: string } }) {
  if (await getSession()) redirect("/dashboard");

  async function action(formData: FormData) {
    "use server";

    const result = await registerUser(formData);
    if (!result.ok) redirect(`/register?error=${encodeURIComponent(result.message)}`);
    redirect("/dashboard");
  }

  return (
    <section className="container-page grid min-h-[720px] items-center gap-8 py-12 lg:grid-cols-[1fr_480px]">
      <div className="relative hidden min-h-[520px] overflow-hidden rounded-3xl border border-white/10 bg-white/[0.05] shadow-soft lg:block">
        <div className="absolute inset-x-0 bottom-0 h-44 bg-slate-800" />
        <div className="absolute bottom-20 left-0 right-0 border-t-4 border-dashed border-yellow-300" />
        <RoadSign type="children" className="absolute left-16 top-20 h-28 w-28" />
        <RoadSign type="speed-limit" value={50} className="absolute bottom-40 right-20 h-28 w-28" />
        <div className="absolute left-10 bottom-40 rounded-2xl bg-slate-950/60 p-5 backdrop-blur">
          <p className="text-sm font-bold text-emerald-200">JolQáwipsiz AI</p>
          <p className="mt-2 max-w-sm text-sm text-slate-400">Jańa profil jaratıp, sabaq ilgerilewi hám simulyaciya nátiyjelerin saqlań.</p>
        </div>
      </div>
      <Card className="w-full">
        <CardHeader>
          <UserPlus className="text-emerald-300" />
          <CardTitle>Dizimnen ótiw</CardTitle>
        </CardHeader>
        <CardContent>
          {searchParams.error ? <p className="mb-4 rounded-lg bg-red-500/10 p-3 text-sm font-semibold text-red-200">{searchParams.error}</p> : null}
          <form action={action} className="grid gap-4">
            <input className="field" name="name" placeholder="Atı" required />
            <input className="field" name="email" type="email" placeholder="Email" required />
            <input className="field" name="password" type="password" placeholder="Parol" required />
            <input className="field" name="confirmPassword" type="password" placeholder="Paroldi tastıyıqlaw" required />
            <Button type="submit" variant="secondary">Akkaunt jaratıw</Button>
          </form>
        </CardContent>
      </Card>
    </section>
  );
}
