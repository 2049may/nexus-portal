import { Component, effect, inject, signal, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { EditQuestion } from '../components/edit-question/edit-question';
import { SurveyPreview } from '../components/survey-preview/survey-preview';
import { SurveyQuestionModel } from '../../../models/survey-question-model';
import { SurveyModel } from '../../../models/survey-model';
import { SurveyService } from '../../../core/services/survey-service';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-create-survey',
  imports: [EditQuestion, SurveyPreview, DatePipe],
  templateUrl: './create-survey-page.html',
  styleUrl: './create-survey-page.css',
})
export class CreateSurvey {
  activeQuestion = signal<SurveyQuestionModel | null>(null);
  survey = signal<SurveyModel>({name: '', limit_date: new Date(), type: 'Optionnal'});
  questions = signal<SurveyQuestionModel[]>([]);
  private surveyService = inject(SurveyService);

  constructor(){
    effect(() => {
      // this.activeQuestion.set({
      //   label:'ça va ?',
      //   type:'SingleChoice'
      // });
    })
  }

  SaveQuestion(q: SurveyQuestionModel) {
    console.log('save')
    this.questions.update(list => {
      const i = list.findIndex(x => x.uid === q.uid);
      // si la question existe on la modifie sinon on l'ajoute
      return i === -1 ? [...list, q] : list.map(x => x.uid === q.uid ? q : x);
    });

    this.activeQuestion.set(null);
  }

  AddQuestion(){
    this.activeQuestion.set({uid: crypto.randomUUID(), label: '', type: 'Free', options: []})
  }

  UpdateSurveyTitle(title: string){
    this.survey.set({
      ...this.survey(),
      name: title
    });

  }

  ChangeQuestion(question: SurveyQuestionModel){
    this.activeQuestion.set(question)
  }

  ModifyQuestion(question: SurveyQuestionModel){
    this.activeQuestion.set(question)
  }

  RemoveQuestion(question:SurveyQuestionModel){
    this.questions.update(questions =>
      questions.filter(q => q !== question)
    );
  }

  UpdateLimitDate(value: string) {
    console.log("update")
    this.survey.update(s => ({
      ...s,
      limit_date: new Date(value)
    }));
  }

  CreateSurvey() {
    const payload = {
      name: this.survey().name,
      type: this.survey().type,
      limit_date: this.survey().limit_date,
      questions: this.questions().map(q => ({
        label: q.label,
        type: q.type,
        options:
          q.type !== 'Free'
            ? q.options.map(o => ({ label: o.label }))
            : undefined
      }))
    };

    console.log(payload)

    this.surveyService.CreateSurvey(payload).subscribe();
  }

}
