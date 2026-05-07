import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";
import { lessons } from "../data/lessons";
import { quizQuestions } from "../data/quizQuestions";
import { expandedRoadSigns } from "../data/roadSigns";
import { simulationScenarios } from "../data/simulationScenarios";

const prisma = new PrismaClient();

async function main() {
  await prisma.quizResult.deleteMany();
  await prisma.lessonProgress.deleteMany();
  await prisma.simulationResult.deleteMany();
  await prisma.quizQuestion.deleteMany();
  await prisma.roadSign.deleteMany();
  await prisma.lesson.deleteMany();
  await prisma.user.deleteMany();

  const adminHash = await bcrypt.hash("admin12345", 12);
  const userHash = await bcrypt.hash("user12345", 12);

  await prisma.user.create({
    data: { name: "Demo Admin", email: "admin@example.com", passwordHash: adminHash, role: "ADMIN" }
  });
  const aydos = await prisma.user.create({
    data: { name: "Aydos Demo", email: "aydos@example.com", passwordHash: userHash, role: "USER" }
  });
  const gulzada = await prisma.user.create({
    data: { name: "Gulzada Demo", email: "gulzada@example.com", passwordHash: userHash, role: "USER" }
  });

  for (const [index, lesson] of lessons.entries()) {
    await prisma.lesson.create({ data: { ...lesson, order: index + 1 } });
  }

  for (const sign of expandedRoadSigns.slice(0, 25)) {
    await prisma.roadSign.create({ data: sign });
  }

  for (const question of quizQuestions) {
    await prisma.quizQuestion.create({ data: question });
  }

  const seededLessons = await prisma.lesson.findMany({ orderBy: { order: "asc" } });
  await prisma.lessonProgress.createMany({
    data: [
      { userId: aydos.id, lessonId: seededLessons[0].id, completed: true },
      { userId: aydos.id, lessonId: seededLessons[1].id, completed: true },
      { userId: gulzada.id, lessonId: seededLessons[0].id, completed: true }
    ]
  });

  await prisma.quizResult.createMany({
    data: [
      { userId: aydos.id, score: 7, total: 10, percentage: 70 },
      { userId: aydos.id, score: 9, total: 10, percentage: 90 },
      { userId: gulzada.id, score: 6, total: 10, percentage: 60 }
    ]
  });

  await prisma.simulationResult.createMany({
    data: simulationScenarios.map((scenario, index) => ({
      userId: index % 2 === 0 ? aydos.id : gulzada.id,
      simulationType: scenario.simulationType,
      scenario: scenario.scenario,
      selectedSign: scenario.expectedSign,
      isCorrect: true,
      explanation: scenario.explanation
    }))
  });
}

main()
  .then(async () => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
