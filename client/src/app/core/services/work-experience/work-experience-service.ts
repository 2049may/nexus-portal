import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';
import { WorkExperienceModel } from '../../../models/work-experience-model';

@Injectable({
  providedIn: 'root',
})
export class WorkExperienceService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  getWorkExperiencesByStudentId(studentId: number | undefined, type?: string | undefined): Observable<WorkExperienceModel[]> {
    return this.http.get<WorkExperienceModel[]>(
      `${this.apiUrl}/students/${studentId}/work-experiences${type ? `?type=${type}` : ''}`
    );
  }

}