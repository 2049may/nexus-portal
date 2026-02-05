import { Component, effect, signal } from '@angular/core';
import { EditQuestion } from '../components/edit-question/edit-question';
import { SurveyPreview } from '../components/survey-preview/survey-preview';
import { SurveyQuestionModel } from '../../../models/survey-question-model';
import { SurveyModel } from '../../../models/survey-model';

@Component({
  selector: 'app-create-survey',
  imports: [EditQuestion, SurveyPreview],
  templateUrl: './create-survey-page.html',
  styleUrl: './create-survey-page.css',
})
export class CreateSurvey {
  activeQuestion = signal<SurveyQuestionModel | null>(null);
  survey = signal<SurveyModel>({name: '', limit_date: new Date(), type: 'Optionnal'});
  questions = signal<SurveyQuestionModel[]>([]);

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
    this.activeQuestion.set({uid: crypto.randomUUID(), label: '', type: 'Free' })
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
}
