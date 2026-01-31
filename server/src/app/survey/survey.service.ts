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

// export const createSurvey = async (survey: any) => {
//   const { first_name, last_name, personal_email, school_email, password, type } = survey;

//   if (!first_name) {
//     throw new HttpException(422, { errors: { first_name: ["can't be blank"] } });
//   }

//   if (!last_name) {
//     throw new HttpException(422, { errors: { last_name: ["can't be blank"] } });
//   }

//   if (!personal_email) {
//     throw new HttpException(422, { errors: { personal_email: ["can't be blank"] } });
//   }

//   if (!school_email) {
//     throw new HttpException(422, { errors: { school_email: ["can't be blank"] } });
//   }

//   if (!password) {
//     throw new HttpException(422, { errors: { password: ["can't be blank"] } });
//   }


//   const existingPersonalEmail = await prisma.survey.findUnique({
//     where: {
//       personal_email,
//     }
//   });

//   if (existingPersonalEmail) {
//     throw new HttpException(422, { errors: { personal_email: ['must be unique'] } });
//   }

//   const {
//     ...createdSurvey
//   } = await prisma.survey.create({
//     data: {
//       first_name, 
//       last_name, 
//       personal_email, 
//       school_email, 
//       password, 
//       type
//     }
//   });

//   return surveyMapper(createdSurvey);
// };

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