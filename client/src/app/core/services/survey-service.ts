import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SurveyModel } from '../../models/survey-model';
import { SurveyQuestionModel } from '../../models/survey-question-model';
import { SurveyQuestionOptionModel } from '../../models/survey-question-option-model';
import { SurveyQuestionResponseModel } from '../../models/survey-question-response-model';

@Injectable({
  providedIn: 'root'
})

export class SurveyService {


  constructor(private http: HttpClient) { }

  GetSurveys(): Observable<SurveyModel[]> {
    return this.http.get<SurveyModel[]>(
      'http://localhost:3000/api/surveys'
    );
  }

  GetSurveyById(id:number | null): Observable<SurveyModel> {
    return this.http.get<SurveyModel>(
      'http://localhost:3000/api/survey/' + id
    );
  }

  GetSurveysByStudentId(id:number | null): Observable<SurveyModel[]> {
    return this.http.get<SurveyModel[]>(
      'http://localhost:3000/api/surveys/student/' + id
    );
  }

  GetOngoingSurveysByStudentId(id:number | null): Observable<SurveyModel[]> {
    return this.http.get<SurveyModel[]>(
      'http://localhost:3000/api/surveys/ongoing/student/' + id
    );
  }

  GetCompletedSurveysByStudentId(id:number | null): Observable<SurveyModel[]> {
    return this.http.get<SurveyModel[]>(
      'http://localhost:3000/api/surveys/completed/student/' + id
    );
  }

  GetQuestionsBySurveyId(id: number | null): Observable<SurveyQuestionModel[]> {
    return this.http.get<SurveyQuestionModel[]>(
      'http://localhost:3000/api/survey/questions/' + id
    );
  }

  GetOptionsByQuestionId(id: number | null): Observable<SurveyQuestionOptionModel[]> {
    return this.http.get<SurveyQuestionOptionModel[]>(
      'http://localhost:3000/api/survey/question/options/' + id
    );
  }

  GetResponsesByQuestionIdAndStudentId(idQuestion: number | null, idStudent: number | null): Observable<SurveyQuestionResponseModel[]> {
    return this.http.get<SurveyQuestionResponseModel[]>(
      'http://localhost:3000/api/survey/question/' + idQuestion + '/responses/student/' + idStudent
    );
  }
}

