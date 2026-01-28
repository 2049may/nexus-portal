// export interface CompetencyResultsModel {
//   competencies: {
//     id: number;
//     label: string;
//     order: number;
//   }[];

//   rows: {
//     id: number,
//     label: string;
//     type: 'SEMESTER' | 'AGGREGATE';
//     order: number;

//     values: {
//       competencyId: number;
//       value: number | null;
//     }[];
//   }[];
// }

export interface CompetencyResultsModel {
  type: 'SEMESTER' | 'AGGREGATE',
  name: string,
  year: number,
  semester?: number,

  values: {
    competencyId: number,
    value: number | null
  }[]
}