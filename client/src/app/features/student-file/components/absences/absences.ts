import { Component } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { Observable, of } from 'rxjs';
import { AbsenceStatsModel } from '../../../../models/absence-stats-model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-absences',
  imports: [LucideAngularModule, CommonModule],
  templateUrl: './absences.html',
  styleUrl: './absences.css',
})
export class Absences {
  isCollapsed = false;

  absenceStats$!: Observable<AbsenceStatsModel[]>;

  ngOnInit(): void {
    this.absenceStats$ = of([
      { 
        label: 'Semestre 1', 
        totalHours: 298, 
        absenceHours: 8, 
        absenceCount: 4, 
        unjustifiedAbsenceCount: 2, 
        absenceRate: 2.68 
      }, 
      { 
        label: 'Semestre 2', 
        totalHours: 297, 
        absenceHours: 18, 
        absenceCount: 9, 
        unjustifiedAbsenceCount: 4, 
        absenceRate: 6.06 
      }, 
      { 
        label: 'B.U.T. 1', 
        totalHours: 595, 
        absenceHours: 26, 
        absenceCount: 13, 
        unjustifiedAbsenceCount: 6, 
        absenceRate: 4.37 
      },
      { 
        label: 'Semestre 3', 
        totalHours: 298, 
        absenceHours: 8, 
        absenceCount: 4, 
        unjustifiedAbsenceCount: 2, 
        absenceRate: 2.68 
      },
      { 
        label: 'Semestre 4', 
        totalHours: 297, 
        absenceHours: 18, 
        absenceCount: 9, 
        unjustifiedAbsenceCount: 4, 
        absenceRate: 6.06 
      },
      { 
        label: 'B.U.T. 2 R.A.', 
        totalHours: 595, 
        absenceHours: 26, 
        absenceCount: 13, 
        unjustifiedAbsenceCount: 6, 
        absenceRate: 4.37 
      },
      { 
        label: 'Semestre 5', 
        totalHours: 298, 
        absenceHours: 8, 
        absenceCount: 4, 
        unjustifiedAbsenceCount: 2, 
        absenceRate: 2.68 
      },
      { 
        label: 'Semestre 6', 
        totalHours: 297, 
        absenceHours: 18, 
        absenceCount: 9, 
        unjustifiedAbsenceCount: 4, 
        absenceRate: 6.06 
      },
      { 
        label: 'B.U.T. 3 R.A.', 
        totalHours: 595, 
        absenceHours: 26, 
        absenceCount: 13, 
        unjustifiedAbsenceCount: 6, 
        absenceRate: 4.37 
      }
    ]);
  }

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }

  unjustifiedAbsenceCountColor(label: string, count: number): string {
    if (label.startsWith('Semestre')) {
      if (count >= 5) return 'bg-light-red text-red';
      if (count >= 3 && count < 5) return 'bg-light-orange text-orange';
      return 'bg-light-green text-green';
    } else {
      return 'bg-border-grey text-grey'; 
    }
  }

  absenceRateColor(label: string, rate: number): string {
    if (!label.startsWith('Semestre')) {
      if (rate >= 10) return 'bg-light-red text-red';
      if (rate >= 5 && rate < 10) return 'bg-light-orange text-orange';
      return 'bg-light-green text-green';
    } else {
      return 'bg-light-grey text-grey'; 
    }
  }
}
