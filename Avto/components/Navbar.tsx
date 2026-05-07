import Link from "next/link";
import { Car, LayoutDashboard, LogOut, ShieldCheck, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { logoutUser } from "@/lib/auth";
import { NavLinks } from "@/components/NavLinks";

type Session = { name: string; role: "USER" | "ADMIN" } | null;

export function Navbar({ session }: { session: Session }) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050816]/75 backdrop-blur-2xl">
      <div className="container-page flex min-h-20 items-center justify-between gap-4 py-3">
        <Link href="/" className="flex items-center gap-3 font-black text-slate-50">
          <span className="grid h-11 w-11 place-items-center rounded-xl border border-sky-300/30 bg-sky-400/15 text-sky-200 shadow-[0_0_32px_rgba(56,189,248,0.28)]">
            <Car size={22} />
          </span>
          <span className="leading-tight">
            <span className="block text-base">RoadMind CG</span>
            <span className="block text-xs font-semibold text-slate-400">JolQáwipsiz AI cockpit</span>
          </span>
        </Link>

        <NavLinks isAdmin={session?.role === "ADMIN"} className="hidden lg:flex" />

        <div className="flex items-center gap-2">
          {session ? (
            <>
              <Button asChild variant="outline" size="sm"><Link href="/dashboard"><LayoutDashboard size={16} />Kabinet</Link></Button>
              <form action={logoutUser}><Button variant="ghost" size="sm" title="Shıǵıw" aria-label="Shıǵıw"><LogOut size={16} /></Button></form>
            </>
          ) : (
            <>
              <Button asChild variant="ghost" size="sm"><Link href="/login"><ShieldCheck size={16} />Kirisiw</Link></Button>
              <Button asChild size="sm"><Link href="/register"><UserPlus size={16} />Dizimnen ótiw</Link></Button>
            </>
          )}
        </div>
      </div>
      <div className="container-page flex overflow-x-auto border-t border-white/10 py-3 lg:hidden">
        <NavLinks isAdmin={session?.role === "ADMIN"} className="flex min-w-max" />
      </div>
    </header>
  );
}
