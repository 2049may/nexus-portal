import prisma from '../../client';
import HttpException from '../http_exception/http-exception.model';
import { Option, Question, Response } from "../../../db/generated/client";
import { responseMapper } from './response.mapper';

export const createResponse = async (response: Response) => {
  const { content,
      question_id,
      option_id,
      student_id } = response;

  if ((content && option_id) || (!content && !option_id)) {
    throw new HttpException(422, { errors: "response must either contain text content or an option id" });
  }

  if (!question_id) {
    throw new HttpException(422, { errors: { question_id: ["can't be blank"] } });
  }

  if (!student_id) {
    throw new HttpException(422, { errors: { student_id: ["can't be blank"] } });
  }

  const question = await prisma.question.findFirst({
    where: {
      id:+question_id,
    }
  });

  
  if (question?.type == "SingleChoice") {
    const existingResponse = await prisma.response.findFirst({
      where: {
        question_id:+question_id,
        student_id:+student_id!,
      }
    });
    if (existingResponse) {
      throw new HttpException(422, { errors: "the question is single choice there can only be one answer" });
    }
  }

  const {
    ...createdResponse
  } = await prisma.response.create({
    data: {
      content,
      question_id,
      option_id,
      student_id
    }
  });

  return responseMapper(createdResponse);
};

export const getResponsesByStudentAndSurvey = async (
  surveyId: number,
  studentId: number
) => {
  console.log("student : "+studentId);
  console.log("survey : "+surveyId);
  const responses = await prisma.response.findMany({
    where: {
      student_id: studentId,
      question: {
        survey_id: surveyId,
      },
    },
    include: {
      question: {
        include: {
          options: true,
        },
      },
      option: true,
    },
    orderBy: {
      created_at: 'asc',
    },
  });

  console.log(responses)

  return responses.map(responseMapper);
};

export const getResponsesByStudentAndQuestion = async (
  quesionId: number,
  studentId: number
) => {
  console.log("student : "+studentId);
  console.log("question : "+quesionId);
  const responses = await prisma.response.findMany({
    where: {
      student_id: studentId,
      question_id: quesionId
    },
    orderBy: {
      created_at: 'asc',
    },
  });

  console.log(responses)

  return responses.map(responseMapper);
};