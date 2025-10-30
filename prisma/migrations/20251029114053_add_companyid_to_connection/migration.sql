/*
  Warnings:

  - Added the required column `companyId` to the `ChallengeStartupConnection` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."ChallengeStartupConnection" ADD COLUMN     "companyId" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "public"."ChallengeStartupConnection" ADD CONSTRAINT "ChallengeStartupConnection_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "public"."Company"("id") ON DELETE CASCADE ON UPDATE CASCADE;
