"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { lessonSchema, questionSchema, signSchema } from "@/lib/validation";

export async function saveLesson(formData: FormData) {
  await requireAdmin();
  const parsed = lessonSchema.parse(Object.fromEntries(formData));
  const data = { title: parsed.title, slug: parsed.slug, description: parsed.description, content: parsed.content, imageUrl: parsed.imageUrl || null, order: parsed.order };
  if (parsed.id) await prisma.lesson.update({ where: { id: parsed.id }, data });
  else await prisma.lesson.create({ data });
  revalidatePath("/admin/lessons");
  revalidatePath("/lessons");
}

export async function deleteLesson(formData: FormData) {
  await requireAdmin();
  await prisma.lesson.delete({ where: { id: String(formData.get("id")) } });
  revalidatePath("/admin/lessons");
}

export async function saveSign(formData: FormData) {
  await requireAdmin();
  const parsed = signSchema.parse(Object.fromEntries(formData));
  const data = {
    name: parsed.name,
    code: parsed.code,
    category: parsed.category,
    description: parsed.description,
    meaning: parsed.meaning,
    correctPlacement: parsed.correctPlacement,
    wrongPlacementExample: parsed.wrongPlacementExample,
    svgType: parsed.svgType
  };
  if (parsed.id) await prisma.roadSign.update({ where: { id: parsed.id }, data });
  else await prisma.roadSign.create({ data });
  revalidatePath("/admin/signs");
  revalidatePath("/signs");
}

export async function deleteSign(formData: FormData) {
  await requireAdmin();
  await prisma.roadSign.delete({ where: { id: String(formData.get("id")) } });
  revalidatePath("/admin/signs");
}

export async function saveQuestion(formData: FormData) {
  await requireAdmin();
  const parsed = questionSchema.parse(Object.fromEntries(formData));
  const data = {
    question: parsed.question,
    optionA: parsed.optionA,
    optionB: parsed.optionB,
    optionC: parsed.optionC,
    optionD: parsed.optionD,
    correctOption: parsed.correctOption,
    explanation: parsed.explanation,
    topic: parsed.topic
  };
  if (parsed.id) await prisma.quizQuestion.update({ where: { id: parsed.id }, data });
  else await prisma.quizQuestion.create({ data });
  revalidatePath("/admin/questions");
}

export async function deleteQuestion(formData: FormData) {
  await requireAdmin();
  await prisma.quizQuestion.delete({ where: { id: String(formData.get("id")) } });
  revalidatePath("/admin/questions");
}
