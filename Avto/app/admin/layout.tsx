import { AdminSidebar } from "@/components/AdminSidebar";
import { requireAdmin } from "@/lib/auth";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <section className="container-page grid gap-6 py-10 lg:grid-cols-[240px_1fr]">
      <AdminSidebar />
      <div>{children}</div>
    </section>
  );
}
