import { Component, inject, OnInit, signal } from '@angular/core';
import { LucideAngularModule } from "lucide-angular";
import { UserService } from '../../core/services/user/user-service';
import { UserModel } from '../../models/user-model';
import { map, Observable, tap } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-admin-users-page',
  imports: [LucideAngularModule, AsyncPipe],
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

    toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }

}
