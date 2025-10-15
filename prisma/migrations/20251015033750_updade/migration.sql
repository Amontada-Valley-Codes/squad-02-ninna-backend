/*
  Warnings:

  - The `pictures` column on the `User` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "public"."User" DROP COLUMN "pictures",
ADD COLUMN     "pictures" JSONB;
