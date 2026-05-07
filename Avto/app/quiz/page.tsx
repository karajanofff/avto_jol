import { QuizCard } from "@/components/QuizCard";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";

export default async function QuizPage() {
  await requireUser();
  const allQuestions = await prisma.quizQuestion.findMany();
  const questions = allQuestions.sort(() => Math.random() - 0.5).slice(0, 10);

  return (
    <section className="container-page py-10">
      <h1 className="section-title">Test moduli</h1>
      <p className="mt-2 text-muted-foreground">Bazadan 10 soraw tańlanadı. Hár bir sorawda 4 juwap variantı bar.</p>
      <div className="mt-8"><QuizCard questions={questions} /></div>
    </section>
  );
}
