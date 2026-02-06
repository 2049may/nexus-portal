import prisma from '../../client';
import HttpException from '../http_exception/http-exception.model';
import { Option, Question, Survey } from "../../../db/generated/client";
import { surveyMapper } from './survey.mapper';

export const getAllSurveys = async () => {
  console.log("recherche des enquêtes");
  const surveys = await prisma.survey.findMany({
    orderBy: {
      created_at: 'desc',
    },
  });
console.log(surveys)
  return surveys.map((survey: Survey) => surveyMapper(survey));
};

export const getSurveysByStudentId = async (id: number) => {
  const existingSurveys = await prisma.survey.findMany({
    where: {
      students:{
        some:{
          id:id
        }
      }
    }
  });

  if (!existingSurveys) {
    throw new HttpException(404, {});
  }

  return existingSurveys.map((survey: Survey) => surveyMapper(survey));
};

export const getOngoingSurveysByStudentId = async (studentId: number) => {
  const surveys = await prisma.survey.findMany({
    where: {
      students: {
        some: { id: studentId },
      },
      questions: {
        none: {
          responses: {
            some: {
              student_id: studentId,
            },
          },
        },
      },
    },
  });

  return surveys.map(surveyMapper);
};


export const getCompletedSurveysByStudentId = async (studentId: number) => {
  const surveys = await prisma.survey.findMany({
    where: {
      students: {
        some: { id: studentId },
      },
      questions: {
        some: {
          responses: {
            some: {
              student_id: studentId,
            },
          },
        },
      },
    },
  });

  return surveys.map(surveyMapper);
};


export const getSurveyById = async (id: number) => {
  const existingSurvey = await prisma.survey.findFirst({
    where: {
      id,
    },
  });

  if (!existingSurvey) {
    throw new HttpException(404, {});
  }

  return existingSurvey;
};

export const deleteSurvey = async (id: number) => {
  const existingSurvey = await prisma.survey.findFirst({
    where: {
      id,
    },
  });

  if (!existingSurvey) {
    throw new HttpException(404, {});
  }

  await prisma.survey.delete({
    where: {
      id,
    },
  });
};

export const createSurvey = async (data: any) => {
  if (!data.studentIds || data.studentIds.length === 0) {
    throw new HttpException(400, { message: 'Aucun étudiant sélectionné' });
  }

  const survey = await prisma.$transaction(async (tx) => {
    return await tx.survey.create({
      data: {
        name: data.name,
        type: data.type,
        limit_date: new Date(data.limit_date),

        students: {
          connect: data.studentIds.map((id: number) => ({ id })),
        },

        questions: {
          create: data.questions.map((q: any) => ({
            label: q.label,
            type: q.type,
            ...(q.type !== 'Free'
              ? {
                  options: {
                    create: q.options.map((o: any) => ({
                      label: o.label,
                    })),
                  },
                }
              : {}),
          })),
        },
      },

      include: {
        students: true,
        questions: {
          include: { options: true },
        },
      },
    });
  });

  return surveyMapper(survey);
};


// export const updateSurvey = async (survey: any, id: number) => {

//   const existingSurvey = await prisma.survey.findFirst({
//     where: {
//       id,
//     },
//   });

//   if (!existingSurvey) {
//     console.log('pas de survey')
//     throw new HttpException(404, {});
//   }
//   console.log(existingSurvey)
//   const updatedSurvey = await prisma.survey.update({
//     where: {
//       id,
//     },
//     data: {
//       ...(survey.first_name ? { first_name: survey.first_name } : {}),
//       ...(survey.last_name ? { last_name: survey.last_name } : {}),
//       ...(survey.personal_email ? { personal_email: survey.personal_email } : {}),
//       ...(survey.school_email ? { school_email: survey.school_email } : {}),
//       ...(survey.password ? { password: survey.password } : {}),
//       ...(survey.type ? { type: survey.type } : {}),
//       updated_at: new Date(),
//     },
//   });

//   return surveyMapper(updatedSurvey, id);
// };