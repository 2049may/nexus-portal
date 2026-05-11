-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "UserType" ADD VALUE 'RespPeda';
ALTER TYPE "UserType" ADD VALUE 'Secretariat';
ALTER TYPE "UserType" ADD VALUE 'Admin';
ALTER TYPE "UserType" ADD VALUE 'Direction';
