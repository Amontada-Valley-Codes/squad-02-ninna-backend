-- AlterEnum
ALTER TYPE "public"."ChallengeStatus" ADD VALUE 'PENDING';

-- AlterTable
ALTER TABLE "public"."User" ADD COLUMN     "phone" TEXT,
ADD COLUMN     "pictures" TEXT[] DEFAULT ARRAY[]::TEXT[];
