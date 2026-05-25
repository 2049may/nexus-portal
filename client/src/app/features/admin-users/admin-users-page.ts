import { Component, inject, OnInit, signal } from '@angular/core';
import { LucideAngularModule } from "lucide-angular";
import { UserService } from '../../core/services/user/user-service';
import { UserModel } from '../../models/user-model';
import { map, Observable, tap } from 'rxjs';
import { AsyncPipe, CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-users-page',
  imports: [LucideAngularModule, AsyncPipe, CommonModule],
  templateUrl: './admin-users-page.html',
})
export class AdminUsersPage implements OnInit {
  isCollapsed = false;
  private readonly userService = inject(UserService);
  users$!: Observable<UserModel[] | undefined>;

  ngOnInit(): void {
    this.users$ = this.userService.getAllUsers().pipe(
      map(response => response.users),
      tap(users => console.log(users))
    );
  }

  getRoleBadgeClass(roleName: string): string {
    const colorMap: Record<string, string> = {
      'Étudiant': 'bg-blue-100 text-blue-800',
      'Enseignant': 'bg-green-100 text-green-800',
      'Admin': 'bg-red-100 text-red-800',
      'Direction': 'bg-purple-100 text-purple-800',
      'Resp. pédagogique': 'bg-amber-100 text-amber-800',
      'Secrétariat': 'bg-cyan-100 text-cyan-800',
    };
    return colorMap[roleName] || 'bg-gray-100 text-gray-800';
  }

  formatRoles(roles: any[] | undefined): string {
    if (!roles || roles.length === 0) {
      return 'Aucun rôle';
    }
    return roles.map(r => r.name).join(', ');
  }

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }

}
