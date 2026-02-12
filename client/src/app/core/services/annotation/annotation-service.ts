import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AnnotationModel } from '../../../models/annotation-model';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AnnotationService {
  private readonly baseUrl = 'http://localhost:3000/api/annotations';

  constructor(private http: HttpClient) {}

  getAllAnnotations() {
    return this.http.get<AnnotationModel[]>(this.baseUrl).pipe(
      map(annotation => annotation.map(a => ({
        ...a,
        created_at: new Date(a.created_at),
        updated_at: new Date(a.updated_at)
      })))
    );
  }

  getAnnotationsByStudentCode(studentCode: string) {
    return this.http.get<AnnotationModel[]>(`${this.baseUrl}/student/${studentCode}`).pipe(
      map(annotation => annotation.map(a => ({
        ...a,
        created_at: new Date(a.created_at),
        updated_at: new Date(a.updated_at)
      })))
    );
  }

  getAnnotationsByRecipientId(recipientId: number | null) {
    return this.http.get<AnnotationModel[]>(`${this.baseUrl}/${recipientId}`).pipe(
      map(annotation => annotation.map(a => ({
        ...a,
        created_at: new Date(a.created_at),
        updated_at: new Date(a.updated_at)
      })))
    );
  }

  getAnnotationCountByRecipientId(recipientId: number | null) {
    return this.http.get<number>(`${this.baseUrl}/count/${recipientId}`);
  }

}
