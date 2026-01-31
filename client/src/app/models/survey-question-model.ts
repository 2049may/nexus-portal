export interface SurveyQuestionModel {
    id?: number;
    label: string;
    type: 'SingleChoice' | 'MultiChoices' | 'Free';
}