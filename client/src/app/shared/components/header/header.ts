import { Component, input, inject } from '@angular/core';
import { LucideAngularModule } from "lucide-angular";
import { AuthService } from '../../../core/services/auth-service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  private readonly authService = inject(AuthService);
  
  title = input<string>('Suivi du Cursus Étudiant');
  username = this.authService.getCurrentUser;
  role = this.authService.getUserRole();

  loginWithGitlab() {
    window.location.href = 'http://localhost:3000/auth/gitlab';
  }
}