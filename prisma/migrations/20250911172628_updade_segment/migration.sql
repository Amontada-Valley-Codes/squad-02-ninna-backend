/*
  Warnings:

  - You are about to drop the column `sector` on the `Startup` table. All the data in the column will be lost.
  - Added the required column `segment` to the `Startup` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."Startup" DROP COLUMN "sector",
ADD COLUMN     "segment" TEXT NOT NULL;
