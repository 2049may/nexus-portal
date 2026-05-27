import { Component, inject } from '@angular/core';
import { SidebarItem } from "../sidebar-item/sidebar-item";
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { AuthService } from '../../../core/auth-service';
import { UserType } from '@server/db/generated/enums';
import { UserModel } from '../../../models/user-model';

interface SidebarItemConfig {
  title: string;
  icon: string;
  route: string;
  roles: UserType[];
}

@Component({
  selector: 'app-sidebar',
  imports: [SidebarItem],
  templateUrl: './sidebar.html',
})
export class Sidebar {
  activeRoute: string = '';
  private readonly authService = inject(AuthService);

  userTypes: Set<UserType> = new Set();

  readonly sidebarItems: SidebarItemConfig[] = [
    // student items
    { title: 'Tableau de bord', icon: 'house', route: '/dashboard', roles: [UserType.Student] },
    { title: 'Dossier étudiant', icon: 'file', route: '/student-file', roles: [UserType.Student] },
    { title: 'Enquêtes', icon: 'pencil', route: '/student-survey', roles: [UserType.Student] },

    // teacher items
    { title: 'Mes étudiants', icon: 'graduation-cap', route: '/teacher-my-students', roles: [UserType.Teacher] },

    // respPeda items
    { title: 'Enquêtes', icon: 'pencil', route: '/resp-peda-survey', roles: [UserType.RespPeda] },

    // shared items
    { title: 'Tableau de bord', icon: 'house', route: '/admin-dashboard', roles: [UserType.Admin] },
    { title: 'Cohortes', icon: 'users', route: '/cohort-overview', roles: [UserType.RespPeda, UserType.Secretariat, UserType.Admin, UserType.Direction] },
    // { title: 'Statistiques', icon: 'chart-bar', route: '/statistics', roles: [UserType.RespPeda, UserType.Admin, UserType.Direction] },
    { title: 'Import / Export', icon: 'arrow-left-right', route: '/import-export', roles: [UserType.Secretariat, UserType.Admin] },
    { title: 'Utilisateurs', icon: 'shield', route: '/admin-users', roles: [UserType.Admin] },
  ];

  constructor(private router: Router) {
    this.activeRoute = this.router.url;
    this.updateUserTypes(this.authService.getCurrentUser());

    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.activeRoute = event.urlAfterRedirects;
      });

    this.authService.currentUser$.subscribe(user => {
      this.updateUserTypes(user);
    });
  }

  private updateUserTypes(user: UserModel | null): void {
    this.userTypes = new Set();
    if (!user) return;
    this.userTypes.add(user.type);
    for (const role of user.roles ?? []) {
      this.userTypes.add(role.name as UserType);
    }
  }

  isItemVisible(item: SidebarItemConfig): boolean {
    return item.roles.some(role => this.userTypes.has(role));
  }
}
