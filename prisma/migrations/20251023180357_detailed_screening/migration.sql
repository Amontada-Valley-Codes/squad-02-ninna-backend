-- CreateTable
CREATE TABLE "public"."DetailedScreening" (
    "id" TEXT NOT NULL,
    "innovation" TEXT NOT NULL,
    "innovationNote" INTEGER NOT NULL,
    "technicalFeasibility" TEXT NOT NULL,
    "feasibilityNote" INTEGER NOT NULL,
    "marketPotential" TEXT NOT NULL,
    "potentialNote" INTEGER NOT NULL,
    "socialImpact" TEXT NOT NULL,
    "impactNote" INTEGER NOT NULL,
    "profitability" TEXT NOT NULL,
    "profitabilityNote" INTEGER NOT NULL,
    "implementationTime" TEXT NOT NULL,
    "implementationNote" INTEGER NOT NULL,
    "scalability" TEXT NOT NULL,
    "scalabilityNote" INTEGER NOT NULL,
    "competitiveDifferentiation" TEXT NOT NULL,
    "differentiationNote" INTEGER NOT NULL,
    "sustainability" TEXT NOT NULL,
    "sustainabilityNote" INTEGER NOT NULL,
    "strategicAlignment" TEXT NOT NULL,
    "strategicNote" INTEGER NOT NULL,
    "score" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DetailedScreening_pkey" PRIMARY KEY ("id")
);
