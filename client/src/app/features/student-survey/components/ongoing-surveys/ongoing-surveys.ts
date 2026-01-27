import { Component, inject, signal } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { Observable, of, pipe, take } from 'rxjs';
import { CommonModule } from '@angular/common';
import { OngoingSurveyModel } from '../../../../models/ongoing-survey-model';
import { SurveyService } from '../../../../core/services/survey-service';

@Component({
  selector: 'app-ongoing-surveys',
  imports: [LucideAngularModule, CommonModule],
  templateUrl: './ongoing-surveys.html',
  styleUrl: './ongoing-surveys.css',
})

export class OngoingSurveys {
  isCollapsed = false;
  ongoingSurveys$!: Observable<OngoingSurveyModel[]>;
  private surveyService = inject(SurveyService);

  ngOnInit(): void {
    this.ongoingSurveys$ = this.surveyService.get_surveys();
    this.ongoingSurveys$.subscribe(pipe(value => console.log(value)))
  }

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }

}
