import { Component, inject } from '@angular/core';
import { SidebarItem } from "../sidebar-item/sidebar-item";
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { AuthService } from '../../../core/auth-service';
import { UserType } from '@server/db/generated/enums';

@Component({
  selector: 'app-sidebar',
  imports: [SidebarItem],
  templateUrl: './sidebar.html',
})
export class Sidebar {
  activeRoute: string = '';
  private readonly authService = inject(AuthService);

  readonly UserType = UserType;
  userType: UserType | undefined;

  constructor(private router: Router) {
    this.activeRoute = this.router.url;
    this.userType = this.authService.getCurrentUser()?.type;

    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.activeRoute = event.urlAfterRedirects;
      });

    this.authService.currentUser$.subscribe(user => {
      this.userType = user?.type;
    });
  }

  get isStudent() { return this.userType === UserType.Student; }
  get isTeacher() { return this.userType === UserType.Teacher; }
  get isRespPeda() { return this.userType === UserType.RespPeda; }
  get isSecretariat() { return this.userType === UserType.Secretariat; }
  get isAdmin() { return this.userType === UserType.Admin; }
  get isDirection() { return this.userType === UserType.Direction; }
}
