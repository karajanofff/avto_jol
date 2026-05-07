"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const links = [
  ["/", "Bas bet"],
  ["/lessons", "Sabaqlar"],
  ["/signs", "Jol belgileri"],
  ["/simulation", "Simulyaciya"],
  ["/quiz", "Test"],
  ["/results", "Nátiyjeler"]
] as const;

export function NavLinks({ isAdmin = false, className }: { isAdmin?: boolean; className?: string }) {
  const pathname = usePathname();

  return (
    <nav className={cn("items-center gap-1", className)}>
      {links.map(([href, label]) => {
        const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
        return (
          <Link
            key={href}
            className={cn(
              "rounded-lg px-3 py-2 text-sm font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white",
              active && "bg-sky-400/15 text-sky-200 shadow-[inset_0_0_0_1px_rgba(56,189,248,0.28)]"
            )}
            href={href}
          >
            {label}
          </Link>
        );
      })}
      {isAdmin ? (
        <Link className="rounded-lg px-3 py-2 text-sm font-semibold text-emerald-200 hover:bg-emerald-400/10" href="/admin">
          Admin panel
        </Link>
      ) : null}
    </nav>
  );
}
