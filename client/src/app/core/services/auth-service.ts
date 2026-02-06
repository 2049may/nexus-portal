import { Injectable, signal } from '@angular/core';
import { UserType } from '@server/db/generated/enums';
import { BehaviorSubject, Observable } from 'rxjs';

export interface MockUser {
  id: number;
  first_name: string;
  last_name: string;
  school_email: string;
  type: UserType;
}

export interface MockStudent extends MockUser {
  studentCode: string;
  alumniEmail?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUser = signal<MockUser | MockStudent | null>(null);
  private isAuthenticated = signal<boolean>(false);

  private mockUsers: (MockUser | MockStudent)[] = [
    {
      id: 1,
      first_name: 'Jean',
      last_name: 'Dupont',
      school_email: 'jean.dupont@etu.univ-lyon1.fr',
      alumniEmail: 'jean.dupont@alumni.univ-lyon1.fr',
      type: UserType.Student,
      studentCode: 'p2302844',
    },
    {
      id: 2,
      first_name: 'Alice',
      last_name: 'Berger',
      school_email: 'alice.berger@etu.univ-lyon1.fr',
      studentCode: 'p2302846',
      type: UserType.Student
    },
    {
      id: 3,
      first_name: 'Rayan',
      last_name: 'Cerfia',
      school_email: 'rayan.cerfia@etu.univ-lyon1.fr',
      type: UserType.Teacher
    }
  ];

  constructor() {
    this.loadUserFromSession();
  }

  login(email: string, password: string): Observable<MockUser | MockStudent | null> {
    return new Observable(observer => {
      const user = this.mockUsers.find(u => u.school_email == email);
      
      if (user && password == 'password') {
        this.currentUser.set(user);
        this.isAuthenticated.set(true);
        sessionStorage.setItem('mockUser', JSON.stringify(user));
        observer.next(user);
      } else {
        observer.next(null);
      }
      observer.complete();
    });
  }

  logout(): void {
    this.currentUser.set(null);
    this.isAuthenticated.set(false);
    sessionStorage.removeItem('mockUser');
  }

  getCurrentUser = this.currentUser.asReadonly();
  getIsAuthenticated = this.isAuthenticated.asReadonly();

  getUsername(): string {
    const user = this.currentUser();
    return user ? `${user.first_name} ${user.last_name}` : '';
  }

  getUserRole(): string {
    const user = this.currentUser();
    return user ? user.type : '';
  }

  isStudent(): boolean {
    return this.currentUser()?.type == 'Student';
  }

  isTeacher(): boolean {
    return this.currentUser()?.type == 'Teacher';
  }


private loadUserFromSession(): void {
  const storedUser = sessionStorage.getItem('mockUser');
  if (storedUser) {
    const user = JSON.parse(storedUser);
    const updatedUser = this.mockUsers.find(u => u.id == user.id);
    if (updatedUser) {
      this.currentUser.set(updatedUser); 
      this.isAuthenticated.set(true);
      sessionStorage.setItem('mockUser', JSON.stringify(updatedUser));
    } else {
      sessionStorage.removeItem('mockUser'); 
    }
  }
}

}