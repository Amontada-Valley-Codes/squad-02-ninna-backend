/*
  Warnings:

  - Added the required column `status` to the `Checklist` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "public"."Status" AS ENUM ('APPROVED', 'DENIED');

-- AlterTable
ALTER TABLE "public"."Checklist" ADD COLUMN     "status" "public"."Status" NOT NULL;
