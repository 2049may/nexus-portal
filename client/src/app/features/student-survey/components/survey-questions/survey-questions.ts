import { Component, inject, signal } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { Observable, of, pipe, take } from 'rxjs';
import { CommonModule } from '@angular/common';
import { SurveyModel } from '../../../../models/survey-model';
import { SurveyService } from '../../../../core/services/survey-service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SurveyQuestionModel } from '../../../../models/survey-question-model';
import { SurveyQuestionOptions } from "../survey-question-options/survey-question-options";

@Component({
  selector: 'app-survey-questions',
  imports: [RouterLink, LucideAngularModule, CommonModule, SurveyQuestionOptions],
  templateUrl: './survey-questions.html',
  styleUrl: './survey-questions.css',
})

export class SurveyQuestions {
  isCollapsed = false;

  private surveyId: number | null = null;
  survey$!: Observable<SurveyModel>;
  surveyQuestions$!: Observable<SurveyQuestionModel[]>;
  private surveyService = inject(SurveyService);
  readonly = signal(false);

  constructor(private activatedRoute: ActivatedRoute) {}


  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe((params) => {
            this.surveyId = +params.get('id')!; // on arrive ici uniquement après avoir cliqué sur répondre à un sondage donc on l'aura toujours.
            this.readonly.set(params.get('readonly') == 'true');
        });
    
    this.survey$ = this.surveyService.GetSurveyById(this.surveyId);
    this.surveyQuestions$ = this.surveyService.GetQuestionsBySurveyId(this.surveyId);
    this.surveyQuestions$.subscribe(pipe(value => console.log(value)))
  }

}
