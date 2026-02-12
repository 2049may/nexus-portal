import { Component, inject, signal } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { map, Observable, of, tap } from 'rxjs';
import { CommonModule } from '@angular/common';
import { CompetencyResultsModel } from '../../../../models/competency-results-model';
import { CompetencyModel } from '../../../../models/competency-model';
import { EvaluationPeriodCompetencies } from '../evaluation-period-competencies/evaluation-period-competencies';
import { CompetencyService } from '../../../../core/services/competency/competency-service';
import { StudentService } from '../../../../core/services/student/student-service';

@Component({
  selector: 'app-competencies',
  imports: [LucideAngularModule, CommonModule, EvaluationPeriodCompetencies],
  templateUrl: './competencies.html',
  styleUrl: './competencies.css',
})
export class Competencies {

  private readonly competencyService = inject(CompetencyService);
  private readonly studentService = inject(StudentService)

  competencies$!: Observable<CompetencyModel[]>;

  competencyResults$!: Observable<CompetencyResultsModel[]>;
  results$!: Observable<CompetencyResultsModel[][]>;
  nbCompetencies = signal<number>(0);
  
  ngOnInit(): void {

    this.competencies$ = this.competencyService.getCompetenciesByStudentId(1); // TODO : remplacer par l'id de l'user co apres auth lol..
    this.competencies$.subscribe((competency) => {
      console.log('Competencies received :', competency);
    });

    this.competencyResults$ = this.studentService.getCompetenciesResultsById(1).pipe(
      map(results =>
        [...results].sort((a, b) => {
          if (a.year !== b.year) {
            return b.year - a.year;
          }

          if (a.type !== b.type) {
            return a.type === 'AGGREGATE' ? -1 : 1;
          }

          if (a.type === 'SEMESTER' && b.type === 'SEMESTER') {
            return (b.semester ?? 0) - (a.semester ?? 0);
          }

          return 0;
        })
      ),
      tap(results => this.nbCompetencies.set(results[0]?.values.length ?? 0))
    ); // TODO : remplacer par l'id de l'user co apres auth lol..

  //   this.competencyResults$ = of<CompetencyResultsModel[]>([
  //     {
  //       type: 'AGGREGATE',
  //       label: 'B.U.T. 1',
  //       year: 1,
  //       values: [
  //         { competencyId: 1, value: 12.9579 },
  //         { competencyId: 2, value: 13.533 },
  //         { competencyId: 3, value: 14.02288 },
  //         { competencyId: 4, value: 13.65275 },
  //         { competencyId: 5, value: 13.0649 },
  //         { competencyId: 6, value: 13.719955 }
  //       ]
  //     },
  //     {
  //       type: 'AGGREGATE',
  //       label: 'B.U.T. 2 R.A.',
  //       year: 2,
  //       values: [
  //         { competencyId: 1, value: 9.905 },
  //         { competencyId: 2, value: 13.86332 },
  //         { competencyId: 3, value: 13.319 },
  //         { competencyId: 4, value: 14.38947 },
  //         { competencyId: 5, value: 7.675 },
  //         { competencyId: 6, value: 15.27175 }
  //       ]
  //     },
  //     {
  //       type: 'AGGREGATE',
  //       label: 'B.U.T. 3 R.A.',
  //       year: 3,
  //       values: [
  //         { competencyId: 1, value: null },
  //         { competencyId: 2, value: null },
  //         { competencyId: 3, value: null },
  //         { competencyId: 4, value: null },
  //         { competencyId: 5, value: null },
  //         { competencyId: 6, value: null }
  //       ]
  //     },
  //     {
  //       type: 'SEMESTER',
  //       label: 'Semestre 1',
  //       year: 1,
  //       semester: 1,
  //       values: [
  //         { competencyId: 1, value: 12.7128 },
  //         { competencyId: 2, value: 13.108 },
  //         { competencyId: 3, value: 14.29676 },
  //         { competencyId: 4, value: 14.5825 },
  //         { competencyId: 5, value: 13.4448 },
  //         { competencyId: 6, value: 13.88291 }
  //       ]
  //     },
  //     {
  //       type: 'SEMESTER',
  //       label: 'Semestre 2',
  //       year: 1,
  //       semester: 2,
  //       values: [
  //         { competencyId: 1, value: 13.203 },
  //         { competencyId: 2, value: 13.958 },
  //         { competencyId: 3, value: 13.749 },
  //         { competencyId: 4, value: 12.723 },
  //         { competencyId: 5, value: 12.685 },
  //         { competencyId: 6, value: 13.557 }
  //       ]
  //     },
  //     {
  //       type: 'SEMESTER',
  //       label: 'Semestre 3',
  //       year: 2,
  //       semester: 3,
  //       values: [
  //         { competencyId: 1, value: 12.864 },
  //         { competencyId: 2, value: 13.336 },
  //         { competencyId: 3, value: 12.384 },
  //         { competencyId: 4, value: 13.5 },
  //         { competencyId: 5, value: 10.225 },
  //         { competencyId: 6, value: 14.967 }
  //       ]
  //     },
  //     {
  //       type: 'SEMESTER',
  //       label: 'Semestre 4',
  //       year: 2,
  //       semester: 4,
  //       values: [
  //         { competencyId: 1, value: 6.945 },
  //         { competencyId: 2, value: 14.39064 },
  //         { competencyId: 3, value: 14.254 },
  //         { competencyId: 4, value: 15.27894 },
  //         { competencyId: 5, value: 5.125 },
  //         { competencyId: 6, value: 15.5675 }
  //       ]
  //     },
  //     {
  //       type: 'SEMESTER',
  //       label: 'Semestre 5',
  //       year: 3,
  //       semester: 5,
  //       values: [
  //         { competencyId: 1, value: null },
  //         { competencyId: 2, value: null },
  //         { competencyId: 3, value: null },
  //         { competencyId: 4, value: null },
  //         { competencyId: 5, value: null },
  //         { competencyId: 6, value: null }
  //       ] 
  //     },
  //     {
  //       type: 'SEMESTER',
  //       label: 'Semestre 6',
  //       year: 3,
  //       semester: 6,
  //       values: [
  //         { competencyId: 1, value: null },
  //         { competencyId: 2, value: null },
  //         { competencyId: 3, value: null },
  //         { competencyId: 4, value: null },
  //         { competencyId: 5, value: null },
  //         { competencyId: 6, value: null }
  //       ] 
  //     }
  //   ]).pipe(
  //     map(results =>
  //       [...results].sort((a, b) => {
  //         if (a.year !== b.year) {
  //           return b.year - a.year;
  //         }

  //         if (a.type !== b.type) {
  //           return a.type === 'AGGREGATE' ? -1 : 1;
  //         }

  //         if (a.type === 'SEMESTER' && b.type === 'SEMESTER') {
  //           return (b.semester ?? 0) - (a.semester ?? 0);
  //         }

  //         return 0;
  //       })
  //     ),
  //     tap(results => this.nbCompetencies.set(results[0]?.values.length ?? 0))
  //   );

    this.results$ = this.competencyResults$.pipe(
      map(results => {
        const groupedResults: CompetencyResultsModel[][] = [];
        
        results.forEach(c => {
          if (c.type === 'AGGREGATE') {
            const tmp: CompetencyResultsModel[] = [c];
            
            results.forEach(s => {
              if (s.type === 'SEMESTER' && s.year === c.year) {
                tmp.push(s);
              }
            });
            
            groupedResults.push(tmp);
          }
        });
        
        return groupedResults;
      })
    );
  }
}
