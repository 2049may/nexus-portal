import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { map, Observable, of } from 'rxjs';
import { WorkExperienceService } from '../../../../core/services/work-experience/work-experience-service';
import { AuthService } from '../../../../core/auth-service';
import { WorkExperienceModel } from '../../../../models/work-experience-model';

@Component({
  selector: 'app-jobs',
  imports: [LucideAngularModule, CommonModule],
  templateUrl: './jobs.html',
  styleUrl: './jobs.css',
})
export class Jobs {
  isCollapsed = false;

  private readonly workExperienceService = inject(WorkExperienceService);
  private readonly authService = inject(AuthService);

  jobs$!: Observable<WorkExperienceModel[]>;
  userId: number | undefined = this.authService.getCurrentUser()?.id;

  ngOnInit(): void {
    this.jobs$= this.workExperienceService.getWorkExperiencesByStudentId(this.userId, 'Job');
    this.jobs$.subscribe((jobs) => {
      console.log('Jobs received :', jobs);
    });
  }

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }
}
