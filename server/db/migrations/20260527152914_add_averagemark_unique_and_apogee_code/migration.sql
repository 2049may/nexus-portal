/*
  Warnings:

  - A unique constraint covering the columns `[student_id,module_id]` on the table `AverageMark` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "Module" ADD COLUMN     "apogee_code" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "AverageMark_student_id_module_id_key" ON "AverageMark"("student_id", "module_id");
