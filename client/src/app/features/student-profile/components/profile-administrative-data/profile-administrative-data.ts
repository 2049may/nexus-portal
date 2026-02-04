import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../../../../core/services/auth-service';
import { LucideAngularModule } from "lucide-angular";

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
  studentCode = signal<string>(this.user() && 'studentCode' in this.user()! ? (this.user() as any).studentCode : '');

  ngOnInit(): void {
    }
}
