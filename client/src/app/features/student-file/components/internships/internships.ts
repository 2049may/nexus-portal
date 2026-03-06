import { CommonModule, DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { Observable, of } from 'rxjs';
import { InternshipApprenticeshipModel } from '../../../../models/internship-apprenticeship-model';
import { WorkExperienceService } from '../../../../core/services/work-experience/work-experience-service';
import { AuthService } from '../../../../core/auth-service';

@Component({
  selector: 'app-internships',
  imports: [LucideAngularModule, CommonModule, DatePipe],
  templateUrl: './internships.html',
  styleUrl: './internships.css',
})

export class Internships {
  isCollapsed = false;

  private readonly workExperienceService = inject(WorkExperienceService);
  private readonly authService = inject(AuthService);

  internships$!: Observable<InternshipApprenticeshipModel[]>;
  userId: number | undefined = this.authService.getCurrentUser()?.id;
  
  ngOnInit(): void {
    this.internships$ = this.workExperienceService.getWorkExperiencesByStudentId(this.userId, 'Stage');
    this.internships$.subscribe((internship) => {
      console.log('Internships received :', internship);
    });
  }

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }
}
