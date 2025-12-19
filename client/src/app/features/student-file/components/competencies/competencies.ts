import { Component, signal } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { Observable, of } from 'rxjs';
import { CompetenciesModel } from '../../../../models/competencies-model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-competencies',
  imports: [LucideAngularModule, CommonModule],
  templateUrl: './competencies.html',
  styleUrl: './competencies.css',
})
export class Competencies {
  isCollapsed = false;

  compentenciesMarks$!: Observable<CompetenciesModel[]>;
  nbCompetencies = signal<number>(0);
  
  ngOnInit(): void {
    this.nbCompetencies.set(6);
    this.compentenciesMarks$ = of([
      { 
        label: 'Semestre 1',
        marks: [
          { competency: 'C1', mark: 12.7128 },
          { competency: 'C2', mark: 13.108 },
          { competency: 'C3', mark: 14.29676 },
          { competency: 'C4', mark: 14.5825 },
          { competency: 'C5', mark: 13.4448 },
          { competency: 'C6', mark: 13.88291 }
        ]
      },
      { 
        label: 'Semestre 2', 
        marks: [
          { competency: 'C1', mark: 13.203 },
          { competency: 'C2', mark: 13.958 },
          { competency: 'C3', mark: 13.749 },
          { competency: 'C4', mark: 12.723 },
          { competency: 'C5', mark: 12.685 },
          { competency: 'C6', mark: 13.557 }
        ]
      },
      { 
        label: 'B.U.T. 1', 
        marks: [
          { competency: 'C1', mark: 12.9579 },
          { competency: 'C2', mark: 13.533 },
          { competency: 'C3', mark: 14.02288 },
          { competency: 'C4', mark: 13.65275 },
          { competency: 'C5', mark: 13.0649 },
          { competency: 'C6', mark: 13.719955 }
        ]
      },
      { 
        label: 'Semestre 3', 
        marks: [
          { competency: 'C1', mark: 12.864 },
          { competency: 'C2', mark: 13.336 },
          { competency: 'C3', mark: 12.384 },
          { competency: 'C4', mark: 13.5 },
          { competency: 'C5', mark: 10.225 },
          { competency: 'C6', mark: 14.967 }
        ]
      },
      { 
        label: 'Semestre 4', 
        marks: [
          { competency: 'C1', mark: 6.945 },
          { competency: 'C2', mark: 14.39064 },
          { competency: 'C3', mark: 14.254 },
          { competency: 'C4', mark: 15.27894 },
          { competency: 'C5', mark: 5.125 },
          { competency: 'C6', mark: 15.5675 }
        ]
      },
      { 
        label: 'B.U.T. 2 R.A.', 
        marks: [
          { competency: 'C1', mark: 9.905 },
          { competency: 'C2', mark: 13.86332 },
          { competency: 'C3', mark: 13.319 },
          { competency: 'C4', mark: 14.38947 },
          { competency: 'C5', mark: 7.675 },
          { competency: 'C6', mark: 15.27175 }
        ]
      },
      { 
        label: 'Semestre 5', 
        marks: []
      },
      { 
        label: 'Semestre 6', 
        marks: []
      },
      { 
        label: 'B.U.T. 3 R.A.', 
        marks: []
      }
    ]);
  }

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }
}
