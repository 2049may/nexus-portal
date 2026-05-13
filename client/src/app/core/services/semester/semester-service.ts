import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';
import { SemesterModel } from '../../../models/semester-model';

@Injectable({
  providedIn: 'root',
})
export class SemesterService {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  getSemesters(): Observable<SemesterModel[]> {
      return this.http.get<SemesterModel[]>(
        `${this.apiUrl}/semesters`
      );
    }

  getSemestersByPromotionId(promotionId: number | undefined): Observable<SemesterModel[]> {
    const url = `${this.apiUrl}/semesters/promotion/${promotionId}`;
    return this.http.get<{ semesters: any[] }>(url).pipe(
      map(response => response.semesters.map(s => ({
        ...s,
        created_at: new Date(s.created_at),
        updated_at: new Date(s.updated_at)
      })))
    );
  }

}
