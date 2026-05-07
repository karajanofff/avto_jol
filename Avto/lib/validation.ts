import { z } from "zod";
import { roadSignCategories } from "@/lib/signRules";

export const loginSchema = z.object({
  email: z.string().email("Email durıs emes").max(120),
  password: z.string().min(6, "Parol keminde 6 belgiden ibarat bolıwı kerek").max(100)
});

export const registerSchema = loginSchema.extend({
  name: z.string().min(2, "Atıńızdı kiritiń").max(80),
  confirmPassword: z.string().min(6, "Paroldi tastıyıqlaw kerek").max(100)
}).refine((data) => data.password === data.confirmPassword, {
  message: "Parollar sáykes emes",
  path: ["confirmPassword"]
});

export const lessonSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(3).max(160),
  slug: z.string().min(3).max(120).regex(/^[a-z0-9-]+$/),
  description: z.string().min(8).max(500),
  content: z.string().min(20),
  imageUrl: z.string().optional(),
  order: z.coerce.number().int().min(0)
});

export const signSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(2).max(120),
  code: z.string().min(2).max(80).regex(/^[A-Z0-9_]+$/),
  category: z.enum(roadSignCategories as [string, ...string[]]),
  description: z.string().min(5).max(700),
  meaning: z.string().min(5).max(700),
  correctPlacement: z.string().min(5).max(700),
  wrongPlacementExample: z.string().min(5).max(700),
  svgType: z.string().min(2).max(80)
});

export const questionSchema = z.object({
  id: z.string().optional(),
  question: z.string().min(8).max(500),
  optionA: z.string().min(1).max(200),
  optionB: z.string().min(1).max(200),
  optionC: z.string().min(1).max(200),
  optionD: z.string().min(1).max(200),
  correctOption: z.enum(["A", "B", "C", "D"]),
  explanation: z.string().min(5).max(600),
  topic: z.string().min(2).max(120)
});
