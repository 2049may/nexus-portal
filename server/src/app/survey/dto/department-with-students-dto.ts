import { Department, Prisma, Student } from "../../../../db/generated/client";
import { HalfGroupWithStudents } from "./half-group-with-students-dto";

export type ClassWithHalfGroups = {
  HalfGroups: HalfGroupWithStudents[];
};

export type PromotionWithClasses = {
  classes: ClassWithHalfGroups[];
};

export type DepartmentWithStudents = Department & {
  promotions: PromotionWithClasses[];
};