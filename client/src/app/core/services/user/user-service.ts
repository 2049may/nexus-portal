import { HttpClient, HttpEvent, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { UserModel } from '../../../models/user-model';
import { StudentModel } from '../../../models/student-model';
import { environment } from '../../../../environments/environment.development';

export interface ImportResult {
  success: number;
  failed: number;
  errors: { row: number; message: string }[];
}

@Injectable({
  providedIn: 'root',
})
export class UserService {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  getAllUsers(): Observable<{ users: UserModel[]; usersCount: number }> {
    const url = `${this.apiUrl}/users`;
    return this.http.get<{ users: UserModel[]; usersCount: number }>(url).pipe(
      map(response => {
        const users = response.users.map(u => ({
          id: u.id,
          first_name: u.first_name,
          last_name: u.last_name,
          personal_email: u.personal_email,
          school_email: u.school_email,
          username: u.username,
          avatar_url: u.avatar_url,
          student: u.student as StudentModel,
          roles: u.roles,
          created_at: u.created_at ? new Date(u.created_at) : null,
          updated_at: u.updated_at ? new Date(u.updated_at) : null,
        } as UserModel));
        return { users, usersCount: response.usersCount };
      })
    );
  }

  importUsers(file: File): Observable<HttpEvent<ImportResult>> {
    const url = `${this.apiUrl}/users/import`;
    const formData = new FormData();
    formData.append('file', file);
    const req = new HttpRequest('POST', url, formData, { reportProgress: true });
    return this.http.request<ImportResult>(req);
  }

  deleteUser(userId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/users/${userId}`);
  }

  getUserById(userId: number): Observable<UserModel> {
    const url = `${this.apiUrl}/users/${userId}`;
    return this.http.get<UserModel>(url).pipe(
      map(response => {
        const u = response;
        return {
          id: u.id,
          first_name: u.first_name,
          last_name: u.last_name,
          personal_email: u.personal_email,
          school_email: u.school_email,
          username: u.username,
          avatar_url: u.avatar_url,
          student: u.student as StudentModel,
          roles: u.roles,
          created_at: u.created_at ? new Date(u.created_at) : null,
          updated_at: u.updated_at ? new Date(u.updated_at) : null,
        } as UserModel;
      })
    );
  }  
}
