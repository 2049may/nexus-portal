import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../../../../core/auth-service';
import { Router } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { getHomeRoute } from '../../../../core/utils/home-route';

@Component({
  selector: 'app-change-avatar-page',
  imports: [ReactiveFormsModule],
  templateUrl: './change-avatar-page.html',
})
export class ChangeAvatarPage {
  avatarForm = new FormGroup({
    avatarUrl: new FormControl('', [Validators.required]),
  });

  error = signal<string>('');
  private authService = inject(AuthService);
  private router = inject(Router);

  onSubmit() {
    this.error.set('');

    if (this.avatarForm.invalid) return;

    const { avatarUrl } = this.avatarForm.value;

    this.authService.changeAvatarUrl(avatarUrl!).subscribe({
      next: () => {
        const user = this.authService.getCurrentUser();
        const homeRoute = user ? getHomeRoute(user.type) : '/student-dashboard';
        this.router.navigate([homeRoute]);
      },
      error: (err: { error: { message: string } }) => {
        this.error.set(err?.error?.message || 'Erreur inconnue');
      },
    });
  }
}
