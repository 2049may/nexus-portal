import { Component, signal } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { Observable, of, tap } from 'rxjs';
import { CommonModule } from '@angular/common';
import { CompetencyResultsModel } from '../../../../models/competency-results-model';

@Component({
  selector: 'app-competencies',
  imports: [LucideAngularModule, CommonModule],
  templateUrl: './competencies.html',
  styleUrl: './competencies.css',
})
export class Competencies {
  isCollapsed = false;

  competencyResults$!: Observable<CompetencyResultsModel>;
  nbCompetencies = signal<number>(0);
  
  ngOnInit(): void {
    this.competencyResults$ = of<CompetencyResultsModel>({
      competencies: [
        { id: 1, label: 'C1', order: 1 },
        { id: 2, label: 'C2', order: 2 },
        { id: 3, label: 'C3', order: 3 },
        { id: 4, label: 'C4', order: 4 },
        { id: 5, label: 'C5', order: 5 },
        { id: 6, label: 'C6', order: 6 },
      ],
      rows: [
        { 
          id: 1,
          label: 'Semestre 1',
          type: 'SEMESTER',
          order: 1,
          values: [
            { competencyId: 1, value: 12.7128 },
            { competencyId: 2, value: 13.108 },
            { competencyId: 3, value: 14.29676 },
            { competencyId: 4, value: 14.5825 },
            { competencyId: 5, value: 13.4448 },
            { competencyId: 6, value: 13.88291 }
          ]
        },
        { 
          id: 2,
          label: 'Semestre 2',
          type: 'SEMESTER',
          order: 2,
          values: [
            { competencyId: 1, value: 13.203 },
            { competencyId: 2, value: 13.958 },
            { competencyId: 3, value: 13.749 },
            { competencyId: 4, value: 12.723 },
            { competencyId: 5, value: 12.685 },
            { competencyId: 6, value: 13.557 }
          ]
        },
        { 
          id: 3,
          label: 'B.U.T. 1',
          type: 'AGGREGATE',
          order: 3,
          values: [
            { competencyId: 1, value: 12.9579 },
            { competencyId: 2, value: 13.533 },
            { competencyId: 3, value: 14.02288 },
            { competencyId: 4, value: 13.65275 },
            { competencyId: 5, value: 13.0649 },
            { competencyId: 6, value: 13.719955 }
          ]
        },
        { 
          id: 4,
          label: 'Semestre 3',
          type: 'SEMESTER',
          order: 4,
          values: [
            { competencyId: 1, value: 12.864 },
            { competencyId: 2, value: 13.336 },
            { competencyId: 3, value: 12.384 },
            { competencyId: 4, value: 13.5 },
            { competencyId: 5, value: 10.225 },
            { competencyId: 6, value: 14.967 }
          ]
        },
        { 
          id: 5,
          label: 'Semestre 4',
          type: 'SEMESTER',
          order: 5,
          values: [
            { competencyId: 1, value: 6.945 },
            { competencyId: 2, value: 14.39064 },
            { competencyId: 3, value: 14.254 },
            { competencyId: 4, value: 15.27894 },
            { competencyId: 5, value: 5.125 },
            { competencyId: 6, value: 15.5675 }
          ]
        },
        { 
          id: 6,
          label: 'B.U.T.2 R.A.',
          type: 'AGGREGATE',
          order: 6,
          values: [
            { competencyId: 1, value: 9.905 },
            { competencyId: 2, value: 13.86332 },
            { competencyId: 3, value: 13.319 },
            { competencyId: 4, value: 14.38947 },
            { competencyId: 5, value: 7.675 },
            { competencyId: 6, value: 15.27175 }
          ]
        },
        { 
          id: 7,
          label: 'Semestre 5',
          type: 'SEMESTER',
          order: 7,
          values: []
        },
        { 
          id: 8,
          label: 'Semestre 6',
          type: 'SEMESTER',
          order: 8,
          values: []
        },
        { 
          id: 9,
          label: 'B.U.T.3 R.A.',
          type: 'AGGREGATE',
          order: 9,
          values: []
        },
      ]
    }).pipe(
      tap(result => this.nbCompetencies.set(result.competencies.length))
    );
  }

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }

  getValue(
    row: { values: { competencyId: number; value: number | null }[] },
    competencyId: number
  ): number | null {
    return row.values.find(v => v.competencyId === competencyId)?.value ?? null;
  }

  lineTextStyle(type: string): string {
    if (type === 'AGGREGATE') {
      return 'border-b border-border-grey font-bold text-black';
    } else {
      return 'border-b border-border-grey'; 
    }
  }

  cellStyle(type: 'SEMESTER' | 'AGGREGATE'): string {
    if (type === 'SEMESTER') {
      return 'p-4 border-l border-r border-border-grey';
    } else {
      return 'border-l border-r border-border-grey';
    }
  }

  valueStyle(type: 'SEMESTER' | 'AGGREGATE', value: number | null): string {
    if (type === 'AGGREGATE') {
      if (value !== null && value >= 10) {
        return 'p-4 border-l border-r border-border-grey bg-light-green text-green';
      } else if (value !== null && value >= 8) {
        return 'p-4 border-l border-r border-border-grey bg-light-orange text-orange';
      } else if (value !== null && value < 8) {
        return 'p-4 border-l border-r border-border-grey bg-light-red text-red';
      } else {
        return 'p-4 border-l border-r border-border-grey bg-border-grey text-grey';
      }
    } else {
      if (value !== null && value >= 10) {
        return 'inline-block px-2 rounded-2xl bg-light-green text-green';
      } else if (value !== null && value >= 8) {
        return 'inline-block px-2 rounded-2xl bg-light-orange text-orange';
      } else if (value !== null && value < 8) {
        return 'inline-block px-2 rounded-2xl bg-light-red text-red';
      } else {
        return 'inline-block px-2 rounded-2xl bg-border-grey text-grey';
      }
    }
  }
}
