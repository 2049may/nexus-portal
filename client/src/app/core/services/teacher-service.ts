import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SurveyModel } from '../../models/survey-model';
import { CreateSurveyPayload } from '../../models/create-survey-payload';
import { GroupSearchModel } from '../../features/resp-peda-survey/dto/group-search-model';
import { TeacherGroupSearchModel } from '../../features/teacher-my-students/dto/group-search-model';

@Injectable({
  providedIn: 'root'
})

export class TeacherService {

  constructor(private http: HttpClient) { }

  SearchTeacherGroups(query: string): Observable<TeacherGroupSearchModel[]> {
    return this.http.get<TeacherGroupSearchModel[]>(`http://localhost:3000/api/teacher/groups/search`, {
      params: { search: query, semester: 5 }
    });
  }
}

