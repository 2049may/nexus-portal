import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SurveyQuestionOptionModel } from '../../models/survey-question-option-model';

@Injectable({
  providedIn: 'root'
})

export class OptionService {


  constructor(private http: HttpClient) { }

  GetOptionsByQuestionId(id: number | null): Observable<SurveyQuestionOptionModel[]> {
    return this.http.get<SurveyQuestionOptionModel[]>(
      'http://localhost:3000/api/survey/question/options/' + id
    );
  }
}

