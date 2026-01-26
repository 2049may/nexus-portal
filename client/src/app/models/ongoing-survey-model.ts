export interface OngoingSurveyModel {
    id: number;
    name: string;
    limit_date: Date;
    type: 'optionnal' | 'mandatory';
}
