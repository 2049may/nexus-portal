-- CreateEnum
CREATE TYPE "ContractType" AS ENUM ('CDD', 'CDI', 'Intérim', 'Apprentissage', 'Professionnalisation', 'Stage', 'Alternance');

-- AlterEnum
ALTER TYPE "WorkExperienceType" ADD VALUE 'Job';

-- AlterTable
ALTER TABLE "WorkExperience" ADD COLUMN     "contract" "ContractType",
ALTER COLUMN "mission" DROP NOT NULL,
ALTER COLUMN "end_date" DROP NOT NULL;
