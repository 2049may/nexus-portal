import { Component, input, inject } from '@angular/core';
import { LucideAngularModule } from "lucide-angular";
import { AuthService } from '../../../core/auth-service';
import { AsyncPipe, TitleCasePipe } from '@angular/common';
import { Observable } from 'rxjs';
import { UserModel } from '../../../models/user-model';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [LucideAngularModule, AsyncPipe, TitleCasePipe],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  private readonly authService = inject(AuthService);
  
  title = input<string>('Suivi du Cursus Étudiant');
  user$: Observable<UserModel | null> = this.authService.currentUser$;

  logout(): void {
    this.authService.logout();
  }

  ngOnInit(): void {
    this.user$.subscribe();
  }
}