export interface CompetencyMarkModel{
    competency: string;
    mark: number;
}

export interface CompetenciesModel {
    label: string;
    marks: CompetencyMarkModel[];
}
