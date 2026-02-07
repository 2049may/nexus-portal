import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SurveyModel } from '../../models/survey-model';
import { CreateSurveyPayload } from '../../models/create-survey-payload';
import { GroupSearchModel } from '../../features/resp-peda-survey/dto/group-search-model';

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

  CreateSurvey(payload: CreateSurveyPayload): Observable<SurveyModel> {
    return this.http.post<SurveyModel>(
      `http://localhost:3000/api/survey`,
      payload
    );
  }

  SearchSurveyGroups(query: string): Observable<GroupSearchModel[]> {
    return this.http.get<GroupSearchModel[]>(`http://localhost:3000/api/surveys/groups/search`, {
      params: { search: query, semester: 5 }
    });
  }
}

