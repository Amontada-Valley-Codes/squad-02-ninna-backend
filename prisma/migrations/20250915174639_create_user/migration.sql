-- CreateEnum
CREATE TYPE "public"."TypeUsers" AS ENUM ('common', 'evaluator', 'manager', 'admin');

-- CreateTable
CREATE TABLE "public"."User" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "typeUser" "public"."TypeUsers" NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);
