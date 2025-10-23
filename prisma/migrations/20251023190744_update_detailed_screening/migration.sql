/*
  Warnings:

  - A unique constraint covering the columns `[challengeId]` on the table `DetailedScreening` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `challengeId` to the `DetailedScreening` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."DetailedScreening" ADD COLUMN     "challengeId" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "DetailedScreening_challengeId_key" ON "public"."DetailedScreening"("challengeId");

-- AddForeignKey
ALTER TABLE "public"."DetailedScreening" ADD CONSTRAINT "DetailedScreening_challengeId_fkey" FOREIGN KEY ("challengeId") REFERENCES "public"."Challenge"("id") ON DELETE CASCADE ON UPDATE CASCADE;
