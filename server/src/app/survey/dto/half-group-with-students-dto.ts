import { HalfGroup, Prisma, Student, StudentHalfGroup, User } from "../../../../db/generated/client";

export type StudentWithUser = Student & { user: User };

export type StudentHalfGroupWithStudent = StudentHalfGroup & { 
  student: StudentWithUser | null 
};

export type HalfGroupWithStudents = HalfGroup & {
  studentHalfGroups: StudentHalfGroupWithStudent[];
};