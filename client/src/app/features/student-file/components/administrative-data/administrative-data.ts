import { Component, inject, input, signal } from '@angular/core';
import { LucideAngularModule, User } from 'lucide-angular';
import { UserService } from '../../../../core/services/user/user-service';
import { Observable } from 'rxjs';
import { UserModel } from '../../../../models/user-model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-administrative-data',
  imports: [LucideAngularModule, CommonModule],
  templateUrl: './administrative-data.html',
  styleUrl: './administrative-data.css',
})
export class AdministrativeData {
  private readonly userService = inject(UserService);
  user$!: Observable<UserModel>;
  isCollapsed = false;

  userCode = signal<string>('');

  ngOnInit(): void {
    this.userCode.set('p2302844');

    this.user$ = this.userService.getUserById(1); // TODO : remplacer par l'id de l'user co apres auth lol..
    this.user$.subscribe((user) => {
      console.log('User received in administrative data card:', user);
    });
  }

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }
}
