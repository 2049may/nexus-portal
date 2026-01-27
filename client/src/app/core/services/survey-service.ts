import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { OngoingSurveyModel } from '../../models/ongoing-survey-model';

@Injectable({
  providedIn: 'root'
})

export class SurveyService {


  constructor(private http: HttpClient) { }

  get_surveys(): Observable<OngoingSurveyModel[]> {
    return this.http.get<OngoingSurveyModel[]>(
      'http://localhost:3000/api/surveys'
    );
  }
}

