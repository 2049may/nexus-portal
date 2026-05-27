import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../../../../core/auth-service';
import { Router } from '@angular/router';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { getHomeRoute } from '../../../../core/utils/home-route';
import { LucideAngularModule } from 'lucide-angular';

const passwordsMatchValidator: ValidatorFn = (group: AbstractControl): ValidationErrors | null => {
  const newPassword = group.get('newPassword')?.value;
  const confirmPassword = group.get('confirmPassword')?.value;
  return newPassword === confirmPassword ? null : { passwordsMismatch: true };
};

const passwordTooShortValidator: ValidatorFn = (group: AbstractControl): ValidationErrors | null => {
  const newPassword = group.get('newPassword')?.value;
  return newPassword?.length >= 8 ? null : { minlength: true };
};

@Component({
  selector: 'app-change-password-page',
  imports: [ReactiveFormsModule, LucideAngularModule],
  templateUrl: './change-password-page.html',
  styleUrl: './change-password-page.css',
})
export class ChangePasswordPage {
  passwordForm = new FormGroup({
    oldPassword: new FormControl('', [Validators.required]),
    newPassword: new FormControl('', [Validators.required, Validators.minLength(8)]),
    confirmPassword: new FormControl('', [Validators.required]),
  }, { validators: [passwordsMatchValidator, passwordTooShortValidator] });

  error = signal<string>('');
  passwordsMismatch = signal(false);
  passwordTooShort = signal(false);
  showOldPassword = signal(false);
  showNewPassword = signal(false);
  showConfirmPassword = signal(false);
  private authService = inject(AuthService);
  private router = inject(Router);

  onSubmit() {
    this.passwordsMismatch.set(this.passwordForm.hasError('passwordsMismatch'));
    this.passwordTooShort.set(this.passwordForm.hasError('minlength'));
    this.error.set('');

    if (this.passwordForm.invalid) return;

    const { oldPassword, newPassword } = this.passwordForm.value;

    this.authService.changePassword(oldPassword!, newPassword!).subscribe({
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
