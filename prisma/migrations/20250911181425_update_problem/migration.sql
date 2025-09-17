/*
  Warnings:

  - The `problem` column on the `Startup` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "public"."Startup" DROP COLUMN "problem",
ADD COLUMN     "problem" TEXT[];
