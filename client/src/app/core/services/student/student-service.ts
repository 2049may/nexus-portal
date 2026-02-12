import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { UserModel } from '../../../models/user-model';
import { StudentModel } from '../../../models/student-model';
import { EvaluationPeriodDetailsModel } from '../../../models/evaluation-period-details-model';

@Injectable({
  providedIn: 'root',
})
export class StudentService {

  constructor(private http: HttpClient) { }

  getEvaluationPeriodResultsById(studentId: number): Observable<EvaluationPeriodDetailsModel[]> {
    return this.http.get<EvaluationPeriodDetailsModel[]>(
      `http://localhost:3000/api/students/${studentId}/evaluation-period-results`
    );
  }
}
