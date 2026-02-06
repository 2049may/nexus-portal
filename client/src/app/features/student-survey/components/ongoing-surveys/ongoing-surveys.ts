import { Component, effect, inject, signal } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { Observable, of, pipe, take } from 'rxjs';
import { CommonModule } from '@angular/common';
import { SurveyModel } from '../../../../models/survey-model';
import { SurveyService } from '../../../../core/services/survey-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-ongoing-surveys',
  imports: [RouterLink, LucideAngularModule, CommonModule],
  templateUrl: './ongoing-surveys.html',
  styleUrl: './ongoing-surveys.css',
})

export class OngoingSurveys {
  isCollapsed = false;
  private surveyService = inject(SurveyService);
  surveys = signal<SurveyModel[]>([]);

  constructor() {
    effect(() => {
      this.surveyService.GetOngoingSurveysByStudentId(1).subscribe(foundSurveys => this.surveys.set(foundSurveys));
    });
  }
  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }

}
