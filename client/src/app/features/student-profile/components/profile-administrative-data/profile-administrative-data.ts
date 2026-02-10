import { Component, inject, signal } from '@angular/core';
import { LucideAngularModule } from "lucide-angular";
import { AuthService } from '../../../../core/auth-service';

@Component({
  selector: 'app-profile-administrative-data',
  imports: [LucideAngularModule],
  templateUrl: './profile-administrative-data.html',
  styleUrl: './profile-administrative-data.css',
})
export class ProfileAdministrativeData {
  private readonly authService = inject(AuthService);
  private user = signal(this.authService.getCurrentUser());

  identity = signal<string>(`${this.user()?.first_name} ${this.user()?.last_name}`);
  email = signal<string>(this.user()?.school_email || '');
  alumniEmail = signal<string>(this.user() && 'alumniEmail' in this.user()! ? (this.user() as any).alumniEmail : '');
  studentCode = signal<string>(this.user()?.username || '');
  avatarUrl = signal<string>(this.user()?.avatar_url || '');

  ngOnInit(): void {
    }
}
