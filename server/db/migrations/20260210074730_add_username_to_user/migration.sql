/*
  Warnings:

  - You are about to drop the column `studentCode` on the `Student` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[student_code]` on the table `Student` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[username]` on the table `User` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `student_code` to the `Student` table without a default value. This is not possible if the table is not empty.
  - Added the required column `username` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "Student_studentCode_key";

-- AlterTable
ALTER TABLE "Student" DROP COLUMN "studentCode",
ADD COLUMN     "student_code" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "username" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Student_student_code_key" ON "Student"("student_code");

-- CreateIndex
CREATE UNIQUE INDEX "User_username_key" ON "User"("username");
