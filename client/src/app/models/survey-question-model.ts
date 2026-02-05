import { QuestionType } from "@server/db/generated/enums";

export interface SurveyQuestionModel {
    id?: number;
    uid: string;
    label: string;
    type: QuestionType;
}