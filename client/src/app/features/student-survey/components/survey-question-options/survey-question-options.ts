import { Component, effect, inject, input, signal } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { take } from 'rxjs';
import { CommonModule } from '@angular/common';
import { SurveyService } from '../../../../core/services/survey-service';
import { SurveyQuestionOptionModel } from '../../../../models/survey-question-option-model';
import { SurveyQuestionModel } from '../../../../models/survey-question-model';
import { SurveyQuestionResponseModel } from '../../../../models/survey-question-response-model';

@Component({
  selector: 'app-survey-question-options',
  imports: [LucideAngularModule, CommonModule],
  templateUrl: './survey-question-options.html',
  styleUrl: './survey-question-options.css',
})

export class SurveyQuestionOptions {

  public question = input<SurveyQuestionModel | null>();
  public readonly = input<boolean>();
  options = signal<SurveyQuestionOptionModel[]>([]);
  responses = signal<SurveyQuestionResponseModel[]>([]);
  private surveyService = inject(SurveyService);
  selectedOptionId = signal<number | null>(null);
  selectedOptionIds = signal<number[]>([]);
  freeText = signal<string>('');

  constructor() {
    effect(() => {
      const qst = this.question();
      const readonly = this.readonly();

      if (!qst) {
        this.options.set([]);
        this.responses.set([]);
        return;
      }

      this.surveyService
        .GetOptionsByQuestionId(qst.id)
        .pipe(take(1))
        .subscribe(opts => this.options.set(opts));

      if (!readonly) return;

      this.surveyService
        .GetResponsesByQuestionIdAndStudentId(qst.id, 1)
        .pipe(take(1))
        .subscribe(res => {
          this.responses.set(res);

          if (qst.type === 'SingleChoice') {
            this.selectedOptionId.set(res[0]?.optionId ?? null);
          }

          if (qst.type === 'MultiChoices') {
            this.selectedOptionIds.set(res.map(r => r.optionId!));
          }

          if (qst.type === 'Free') {
            this.freeText.set(this.responses()[0]?.content ?? '');
          }

        });
    });
  }

  selectOption(option: SurveyQuestionOptionModel) {
    const type = this.question()?.type;

    if (type === 'SingleChoice') {
      this.selectedOptionId.set(option.id);
    }

    if (type === 'MultiChoices') {
      const current = this.selectedOptionIds();

    if (current.includes(option.id)) {
      this.selectedOptionIds.set(
        current.filter(id => id !== option.id)
      );
    } else {
      this.selectedOptionIds.set(
        [...current, option.id]
      );
    }

    }
  }


}
