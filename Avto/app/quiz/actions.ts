"use server";

import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { percent, recommendation } from "@/lib/utils";

export async function submitQuiz(answers: Record<string, string>) {
  const user = await requireUser();
  const questions = await prisma.quizQuestion.findMany({ where: { id: { in: Object.keys(answers) } } });
  let score = 0;
  const details = questions.map((q) => {
    const selected = answers[q.id];
    const ok = selected === q.correctOption;
    if (ok) score += 1;
    return { id: q.id, question: q.question, selected, correct: q.correctOption, ok, explanation: q.explanation };
  });
  const percentage = percent(score, questions.length);
  await prisma.quizResult.create({ data: { userId: user.id, score, total: questions.length, percentage } });
  return { score, total: questions.length, percentage, recommendation: recommendation(percentage), details };
}
