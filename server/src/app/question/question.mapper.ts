import { Option, Question, Survey } from "../../../db/generated/client";

export const questionMapper = (question: Question, id?: number) => ({
  id: question.id,
  label: question.label,
  type: question.type,
  required: question.required,
  createdAt: question.created_at,
  updatedAt: question.updated_at,
});
