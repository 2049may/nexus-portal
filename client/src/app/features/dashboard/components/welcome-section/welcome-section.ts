import { Component, inject, input, OnInit } from '@angular/core';
import { AuthService } from '../../../../core/services/auth-service';

@Component({
  selector: 'app-welcome-section',
  imports: [],
  templateUrl: './welcome-section.html',
  styleUrl: './welcome-section.css',
})
export class WelcomeSection implements OnInit {
  private readonly authService = inject(AuthService)
  user = this.authService.getCurrentUser
  role = this.authService.getUserRole

  ngOnInit(): void {
    this.authService.logout();
    this.authService.login('jean.dupont@etu.univ-lyon1.fr', 'password').subscribe();

  }
}