import { Question, Survey } from "../../../db/generated/client";

export const surveyMapper = (survey: Survey, id?: number) => ({
  id: survey.id,
  name: survey.name,
  type: survey.type,
  limit_date: survey.limit_date,
  createdAt: survey.created_at,
  updatedAt: survey.updated_at,
});

export const questionMapper = (question: Question, id?: number) => ({
  id: question.id,
  label: question.label,
  type: question.type,
  createdAt: question.created_at,
  updatedAt: question.updated_at,
});
