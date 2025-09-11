-- CreateEnum
CREATE TYPE "public"."Maturity" AS ENUM ('IDEATION', 'OPERATION', 'TRACTION', 'SCALE');

-- CreateTable
CREATE TABLE "public"."Startup" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "cnpj" TEXT NOT NULL,
    "sector" TEXT NOT NULL,
    "problem" TEXT NOT NULL,
    "technologies" TEXT[],
    "maturity" "public"."Maturity" NOT NULL,
    "location" TEXT NOT NULL,
    "founders" TEXT[],
    "pitch" TEXT NOT NULL,
    "links" TEXT[],
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Startup_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Startup_cnpj_key" ON "public"."Startup"("cnpj");
