// TODO : voir comment gérer la relation entre survey et student

import { Student } from "../user/user.model";

export interface Survey {
  id: number;
  name: string;
  limit_date: Date;
  type: SurveyType;
  created_at: Date;
  updated_at: Date;
  questions: Question[];
  student: Student
}

export interface Question {
  id: number;
  label: string;
  type: QuestionType;
  created_at: Date;
  updated_at: Date;
  survey: Survey
  options?: Option[];
}

export interface Option {
  id: number;
  label: string;
  created_at: Date;
  updated_at: Date;
  question: Question;
}

export interface Response {
  id: number;
  name: string;
  limit_date: Date;
  type: SurveyType;
  created_at: Date;
  updated_at: Date;
  student: Student
}

enum SurveyType {
  Optionnal,
  Mandatory
}

enum QuestionType {
  Free,
  MultiChoices,
  SingleChoice
}
