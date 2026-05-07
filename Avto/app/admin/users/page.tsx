import { DataTable } from "@/components/DataTable";
import { prisma } from "@/lib/prisma";

export default async function AdminUsersPage() {
  const users = await prisma.user.findMany({ orderBy: { createdAt: "desc" }, include: { quizResults: true, lessonProgress: true } });

  return (
    <>
      <h1 className="section-title">Paydalanıwshılar</h1>
      <div className="mt-6">
        <DataTable
          headers={["Atı", "Email", "Rol", "Testler", "Sabaq ilgerilewi", "Dizimnen ótken sáne"]}
          rows={users.map((user) => [
            user.name,
            user.email,
            user.role,
            user.quizResults.length,
            user.lessonProgress.filter((progress) => progress.completed).length,
            user.createdAt.toLocaleDateString()
          ])}
        />
      </div>
    </>
  );
}
