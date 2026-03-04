import { Component, inject, signal, effect } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { forkJoin, Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import { SurveyModel } from '../../../../models/survey-model';
import { ActivatedRoute, Router } from '@angular/router';
import { SurveyQuestionModel } from '../../../../models/survey-question-model';
import { SurveyQuestionOptions } from "../survey-question-options/survey-question-options";
import { QuestionService } from '../../../../core/services/question-service';
import { SurveyService } from '../../../../core/services/survey-service';
import { SurveyQuestionResponseModel } from '../../../../models/survey-question-response-model';
import { ResponseService } from '../../../../core/services/response-service';

@Component({
  selector: 'app-survey-questions',
  imports: [LucideAngularModule, CommonModule, SurveyQuestionOptions],
  templateUrl: './survey-questions.html',
  styleUrl: './survey-questions.css',
})
export class SurveyQuestions {
  collapsedQuestions = signal<Record<string, boolean>>({});

  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute);
  private surveyService = inject(SurveyService);
  private questionService = inject(QuestionService);
  private responseService = inject(ResponseService);

  surveyId = signal<number | null>(null);
  readonly = signal(false);
  survey$!: Observable<SurveyModel>;
  surveyQuestions$!: Observable<SurveyQuestionModel[]>;
  allResponses = signal<Record<number, SurveyQuestionResponseModel[]>>({});

  constructor() {
    effect(() => {
      this.activatedRoute.paramMap.subscribe(params => {
        const id = +params.get('id')!;
        this.surveyId.set(id);
        this.readonly.set(params.get('readonly') === 'true');
      });
    });

    effect(() => {
      const id = this.surveyId();
      if (id !== null) {
        this.survey$ = this.surveyService.GetSurveyById(id);
        this.surveyQuestions$ = this.questionService.GetQuestionsBySurveyId(id);

      }
    });
  }

  answerSurvey(responses: SurveyQuestionResponseModel[]): void {
    const requests = responses.map(response =>
      this.responseService.AddResponse(response)
    );

    forkJoin(requests).subscribe({
      next: () => {
        this.router.navigate(['/student-survey']);
      },
    });
  }

  onQuestionResponsesChange(questionId: number, responses: SurveyQuestionResponseModel[]) {
    this.allResponses.update(current => ({
      ...current,
      [questionId]: responses
    }));
  }

  submitSurvey() {
    const responses = Object.values(this.allResponses()).flat();
    this.answerSurvey(responses);
  }

  toggleQuestionCollapse(questionId: number): void {
    this.collapsedQuestions.update(collapsed => ({
      ...collapsed,
      [questionId]: !collapsed[questionId]
    }));
  }

  isQuestionCollapsed(questionId: number): boolean {
    return this.collapsedQuestions()[questionId] ?? false;
  }
}
