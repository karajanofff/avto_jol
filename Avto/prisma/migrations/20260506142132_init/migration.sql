/*
  Warnings:

  - You are about to drop the `SimulationLog` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the column `imageUrl` on the `RoadSign` table. All the data in the column will be lost.
  - Added the required column `topic` to the `QuizQuestion` table without a default value. This is not possible if the table is not empty.
  - Added the required column `code` to the `RoadSign` table without a default value. This is not possible if the table is not empty.
  - Added the required column `correctPlacement` to the `RoadSign` table without a default value. This is not possible if the table is not empty.
  - Added the required column `svgType` to the `RoadSign` table without a default value. This is not possible if the table is not empty.
  - Added the required column `wrongPlacementExample` to the `RoadSign` table without a default value. This is not possible if the table is not empty.

*/
-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "SimulationLog";
PRAGMA foreign_keys=on;

-- CreateTable
CREATE TABLE "SimulationResult" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "simulationType" TEXT NOT NULL,
    "scenario" TEXT NOT NULL,
    "selectedSign" TEXT NOT NULL,
    "isCorrect" BOOLEAN NOT NULL,
    "explanation" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "SimulationResult_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_QuizQuestion" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "question" TEXT NOT NULL,
    "optionA" TEXT NOT NULL,
    "optionB" TEXT NOT NULL,
    "optionC" TEXT NOT NULL,
    "optionD" TEXT NOT NULL,
    "correctOption" TEXT NOT NULL,
    "explanation" TEXT NOT NULL,
    "topic" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_QuizQuestion" ("correctOption", "createdAt", "explanation", "id", "optionA", "optionB", "optionC", "optionD", "question", "updatedAt") SELECT "correctOption", "createdAt", "explanation", "id", "optionA", "optionB", "optionC", "optionD", "question", "updatedAt" FROM "QuizQuestion";
DROP TABLE "QuizQuestion";
ALTER TABLE "new_QuizQuestion" RENAME TO "QuizQuestion";
CREATE TABLE "new_RoadSign" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "meaning" TEXT NOT NULL,
    "correctPlacement" TEXT NOT NULL,
    "wrongPlacementExample" TEXT NOT NULL,
    "svgType" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_RoadSign" ("category", "createdAt", "description", "id", "meaning", "name", "updatedAt") SELECT "category", "createdAt", "description", "id", "meaning", "name", "updatedAt" FROM "RoadSign";
DROP TABLE "RoadSign";
ALTER TABLE "new_RoadSign" RENAME TO "RoadSign";
CREATE UNIQUE INDEX "RoadSign_code_key" ON "RoadSign"("code");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
