import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { CompetencyModel } from '../../../models/competency-model';

@Injectable({
  providedIn: 'root',
})
export class CompetencyService {

  private apiUrl = 'http://localhost:3000/api/competencies';

  constructor(private http: HttpClient) { }

  getCompetencies(): Observable<CompetencyModel[]> {
      return this.http.get<CompetencyModel[]>(
        'http://localhost:3000/api/competencies'
      );
    }

  getCompetenciesByStudentId(studentID: number | undefined): Observable<CompetencyModel[]> {
    const url = `${this.apiUrl}/student/${studentID}`;
    return this.http.get<{ competencies: any[] }>(url).pipe(
      map(response => response.competencies.map(c => ({
        ...c,
        created_at: new Date(c.created_at),
        updated_at: new Date(c.updated_at)
      })))
    );
  }  
  
}
