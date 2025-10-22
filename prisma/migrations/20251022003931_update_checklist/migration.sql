/*
  Warnings:

  - The primary key for the `Checklist` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `description` on the `Checklist` table. All the data in the column will be lost.
  - You are about to drop the column `title` on the `Checklist` table. All the data in the column will be lost.
  - The `id` column on the `Checklist` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - You are about to drop the `ChecklistItem` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[challengeId]` on the table `Checklist` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `challengeId` to the `Checklist` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "public"."ChecklistItem" DROP CONSTRAINT "ChecklistItem_checklistId_fkey";

-- AlterTable
ALTER TABLE "public"."Checklist" DROP CONSTRAINT "Checklist_pkey",
DROP COLUMN "description",
DROP COLUMN "title",
ADD COLUMN     "acceptableRisks" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "availableResources" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "challengeId" TEXT NOT NULL,
ADD COLUMN     "financialFeasibility" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "goalClarity" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "innovation" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "marketDemand" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "potentialImpact" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "rightTiming" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "scalability" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "technicalFeasibility" BOOLEAN NOT NULL DEFAULT false,
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "Checklist_pkey" PRIMARY KEY ("id");

-- DropTable
DROP TABLE "public"."ChecklistItem";

-- CreateIndex
CREATE UNIQUE INDEX "Checklist_challengeId_key" ON "public"."Checklist"("challengeId");

-- AddForeignKey
ALTER TABLE "public"."Checklist" ADD CONSTRAINT "Checklist_challengeId_fkey" FOREIGN KEY ("challengeId") REFERENCES "public"."Challenge"("id") ON DELETE CASCADE ON UPDATE CASCADE;
