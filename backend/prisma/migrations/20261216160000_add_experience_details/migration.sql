-- AlterTable
ALTER TABLE "experiences" ADD COLUMN     "details" JSONB NOT NULL DEFAULT '[]',
ADD COLUMN     "related_projects" TEXT[] DEFAULT ARRAY[]::TEXT[],
ADD COLUMN     "technologies" TEXT[] DEFAULT ARRAY[]::TEXT[];
