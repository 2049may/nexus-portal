import { Component, inject } from '@angular/core';
import { Observable, of } from 'rxjs';
import { InternshipApprenticeshipModel } from '../../../../models/internship-apprenticeship-model';
import { CommonModule, DatePipe } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';
import { WorkExperienceService } from '../../../../core/services/work-experience/work-experience-service';
import { AuthService } from '../../../../core/auth-service';

@Component({
  selector: 'app-apprenticeships',
  imports: [LucideAngularModule, CommonModule, DatePipe],
  templateUrl: './apprenticeships.html',
  styleUrl: './apprenticeships.css',
})
export class Apprenticeships {
  isCollapsed = false;

  private readonly workExperienceService = inject(WorkExperienceService);
  private readonly authService = inject(AuthService);
  
  apprenticeships$!: Observable<InternshipApprenticeshipModel[]>;
  userId: number | undefined = this.authService.getCurrentUser()?.id;
  
  ngOnInit(): void {
    this.apprenticeships$ = this.workExperienceService.getWorkExperiencesByStudentId(this.userId, 'Alternance');
    this.apprenticeships$.subscribe((apprenticeship) => {
      console.log('Apprenticeships received :', apprenticeship);
    });
  }

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }
}
