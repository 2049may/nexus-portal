import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';
import { InternshipApprenticeshipModel } from '../../../models/internship-apprenticeship-model';

@Injectable({
  providedIn: 'root',
})
export class WorkExperienceService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  getWorkExperiencesByStudentId(studentId: number | undefined, type?: string | undefined): Observable<InternshipApprenticeshipModel[]> {
    return this.http.get<InternshipApprenticeshipModel[]>(
      `${this.apiUrl}/students/${studentId}/work-experiences${type ? `?type=${type}` : ''}`
    );
  }

}