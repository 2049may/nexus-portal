import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SurveyQuestionModel } from '../../models/survey-question-model';

@Injectable({
  providedIn: 'root'
})

export class QuestionService {


  constructor(private http: HttpClient) { }

  GetQuestionsBySurveyId(id: number | null): Observable<SurveyQuestionModel[]> {
    return this.http.get<SurveyQuestionModel[]>(
      'http://localhost:3000/api/survey/questions/' + id
    );
  }
}

