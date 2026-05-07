import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { getSession } from "@/lib/auth";

export const metadata: Metadata = {
  title: "RoadMind CG | Premium jol qáwipsizligi simulyatorı",
  description: "Kompyuter grafikası járdeminde jol háreketi qaǵıydaların úyretiwshi premium avtomobil oqıw platforması"
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();

  return (
    <html lang="uz">
      <body>
        <Navbar session={session} />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
