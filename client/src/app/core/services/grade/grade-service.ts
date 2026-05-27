import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class GradeService {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  importGrades(formData: FormData): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/grades/import`, formData);
  }
}
