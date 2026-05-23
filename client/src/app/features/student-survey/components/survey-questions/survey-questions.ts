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
import { ResponseService } from '../../../../core/services/response/response-service';
import { SurveyQuestionResponseDto } from './dto/survey-questions-dto';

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
  allResponses = signal<Record<number, SurveyQuestionResponseDto>>({});
  questions = signal<SurveyQuestionModel[]>([]);
  validationError = signal<string | null>(null);

  constructor() {
    effect(() => {
      this.activatedRoute.paramMap.subscribe(params => {
        const id = +params.get('id')!;
        this.surveyId.set(id);
      });
    });

    effect(() => {
      const id = this.surveyId();
      if (id !== null) {
        this.survey$ = this.surveyService.GetSurveyById(id);
        this.surveyQuestions$ = this.questionService.GetQuestionsBySurveyId(id);
        this.survey$.subscribe({
          next: survey => {
            this.readonly.set(new Date(survey.limit_date) < new Date());
          }
        });
        this.surveyQuestions$.subscribe({
          next: questions => this.questions.set(questions)
        });
      }
    });
  }

  onQuestionResponsesChange(questionId: number, payload: SurveyQuestionResponseDto) {
    this.allResponses.update(current => ({ ...current, [questionId]: payload }));
    this.validationError.set(null);
  }

  submitSurvey() {
    const responses = this.allResponses();
    const unansweredRequired = this.questions().filter(q => {
      if (!q.required) return false;
      const response = responses[q.id!];
      if (!response) return true;
      if (q.type === 'SingleChoice') return !response.option_id;
      if (q.type === 'MultiChoices') return !response.option_ids?.length;
      if (q.type === 'Free') return !response.content?.trim();
      return false;
    });

    if (unansweredRequired.length > 0) {
      this.validationError.set(
        unansweredRequired.length === 1
          ? 'Une question obligatoire n\'a pas été répondue.'
          : `${unansweredRequired.length} questions obligatoires n'ont pas été répondues.`
      );
      return;
    }

    const payloads = Object.values(responses).filter(payload => {
      const question = this.questions().find(q => q.id === payload.question_id);
      if (!question) return false;
      if (question.type === 'SingleChoice') return !!payload.option_id;
      if (question.type === 'MultiChoices') return Array.isArray(payload.option_ids);
      if (question.type === 'Free') return !!payload.content?.trim();
      return false;
    });

    if (payloads.length === 0) {
      this.validationError.set('Veuillez répondre à au moins une question avant de valider.');
      return;
    }

    this.validationError.set(null);
    forkJoin(
      payloads.map(payload => this.responseService.SaveResponse(payload))
    ).subscribe({
      next: () => this.router.navigate(['/student-survey']),
      error: () => this.validationError.set('Une erreur est survenue lors de l\'envoi de vos réponses.')
    });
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
