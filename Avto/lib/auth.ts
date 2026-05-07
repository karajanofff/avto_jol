import "server-only";

import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createHmac, timingSafeEqual } from "node:crypto";
import { prisma } from "@/lib/prisma";
import { loginSchema, registerSchema } from "@/lib/validation";

const COOKIE_NAME = "rrgp_session";
const secret = process.env.AUTH_SECRET ?? "diplom-platform-secret-change-me";

type SessionPayload = {
  id: string;
  email: string;
  name: string;
  role: "USER" | "ADMIN";
  exp: number;
};

function sign(value: string) {
  return createHmac("sha256", secret).update(value).digest("base64url");
}

function encode(payload: SessionPayload) {
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return `${body}.${sign(body)}`;
}

function decode(token?: string): SessionPayload | null {
  try {
    if (!token) return null;
    const [body, signature] = token.split(".");
    if (!body || !signature) return null;
    const expected = sign(body);
    const a = Buffer.from(signature);
    const b = Buffer.from(expected);
    if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
    const payload = JSON.parse(Buffer.from(body, "base64url").toString()) as SessionPayload;
    if (payload.exp < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

export async function getSession() {
  return decode(cookies().get(COOKIE_NAME)?.value);
}

export async function requireUser() {
  const session = await getSession();
  if (!session) redirect("/login");
  const user = await prisma.user.findUnique({
    where: { id: session.id },
    select: { id: true, email: true, name: true, role: true }
  });
  if (!user) {
    cookies().delete(COOKIE_NAME);
    redirect("/login");
  }
  return { ...session, name: user.name, email: user.email, role: user.role === "ADMIN" ? "ADMIN" as const : "USER" as const };
}

export async function requireAdmin() {
  const session = await requireUser();
  if (session.role !== "ADMIN") redirect("/dashboard");
  return session;
}

export async function registerUser(formData: FormData) {
  const parsed = registerSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0]?.message ?? "Maǵlıwmatlar durıs kiritilmegen" };
  const exists = await prisma.user.findUnique({ where: { email: parsed.data.email } });
  if (exists) return { ok: false, message: "Bu email bilan akkaunt mavjud" };
  const passwordHash = await bcrypt.hash(parsed.data.password, 12);
  const user = await prisma.user.create({
    data: { name: parsed.data.name, email: parsed.data.email, passwordHash }
  });
  setSession(user);
  return { ok: true, message: "Royxatdan otish yakunlandi" };
}

export async function loginUser(formData: FormData) {
  const parsed = loginSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0]?.message ?? "Maǵlıwmatlar durıs kiritilmegen" };
  const user = await prisma.user.findUnique({ where: { email: parsed.data.email } });
  if (!user || !(await bcrypt.compare(parsed.data.password, user.passwordHash))) {
    return { ok: false, message: "Email yamasa parol durıs emes" };
  }
  setSession(user);
  return { ok: true, message: "Kirish yakunlandi" };
}

export async function logoutUser() {
  "use server";

  cookies().delete(COOKIE_NAME);
  redirect("/");
}

function setSession(user: { id: string; email: string; name: string; role: string }) {
  const role = user.role === "ADMIN" ? "ADMIN" : "USER";
  const token = encode({
    id: user.id,
    email: user.email,
    name: user.name,
    role,
    exp: Date.now() + 1000 * 60 * 60 * 24 * 7
  });
  cookies().set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7
  });
}
