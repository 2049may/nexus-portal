import prisma from '../../client';
import HttpException from '../http_exception/http-exception.model';
import { WorkExperience, WorkExperienceType } from '../../../db/generated/client';
import { workExperienceMapper } from './work-experience.mapper';

export const getAllWorkExperiences = async () => {
    console.log("recherche des expériences professionnelles");
    const workExperiences = await prisma.workExperience.findMany();
    console.log(workExperiences)
    return workExperiences.map((workExperience: WorkExperience) => workExperienceMapper(workExperience));
};

export const getWorkExperiencesByStudentId = async (id: number, type?: string) => {
  console.log(`Recherche des expériences professionnelles pour l'étudiant ${id}`);

  const student = await prisma.student.findUnique({
    where: { id: id },
    include: {
      user: true,
      workExperiences: {
        include: {
          company: true,
          academic_tutor: {
            include: {
                user: true
            },
          },
        },
        where: type ? { type: type as WorkExperienceType } : undefined,
      },
    },
  });

  if (!student) {
    throw new HttpException(404, { errors: { student: ["not found"] } });
  }

  return student.workExperiences.map((we) => ({
    company: we.company?.name ?? '',
    position: we.position,
    contract: we.contract ?? null,
    academicTutor: `${we.academic_tutor?.user.first_name} ${we.academic_tutor?.user.last_name}` || null,
    professionalTutor: we.professional_tutor || null,
    startDate: we.start_date.toISOString(),
    endDate: we.end_date ? we.end_date.toISOString() : null,
  }));
};