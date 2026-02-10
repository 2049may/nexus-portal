import { Component, inject, signal } from '@angular/core';
import { LucideAngularModule } from "lucide-angular";
import { AuthService } from '../../../../core/auth-service';
import { TitleCasePipe } from '@angular/common';

@Component({
  selector: 'app-profile-administrative-data',
  imports: [LucideAngularModule, TitleCasePipe],
  templateUrl: './profile-administrative-data.html',
  styleUrl: './profile-administrative-data.css',
})
export class ProfileAdministrativeData {
  private readonly authService = inject(AuthService);
  private user = signal(this.authService.getCurrentUser());

  firstName = signal<string>(this.user()?.first_name || '');
  lastName = signal<string>(this.user()?.last_name || '');
  schoolEmail = signal<string>(this.user()?.school_email || '');
  alumniEmail = signal<string>(this.user() && 'alumniEmail' in this.user()! ? (this.user() as any).alumniEmail : '');
  studentCode = signal<string>(this.user()?.username || '');
  avatarUrl = signal<string>(this.user()?.avatar_url || '');

  ngOnInit(): void {
    }
}
