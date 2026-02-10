import { Component, inject } from '@angular/core';
import { AdministrativeData } from "../../student-file/components/administrative-data/administrative-data";
import { ProfileAdministrativeData } from "../components/profile-administrative-data/profile-administrative-data";
import { LucideAngularModule } from "lucide-angular";
import { AnnotationsComponent } from "../components/annotations-component/annotations-component";
import { AuthService } from '../../../core/auth-service';
import { TitleCasePipe } from '@angular/common';

@Component({
  selector: 'app-student-profile',
  imports: [ProfileAdministrativeData, LucideAngularModule, AnnotationsComponent, TitleCasePipe],
  templateUrl: './student-profile.html',
  styleUrl: './student-profile.css',
})
export class StudentProfile {
  private readonly authService = inject(AuthService);
  user = this.authService.getCurrentUser();
  firstName = this.user?.first_name || '';
  lastName = this.user?.last_name || '';
  avatarUrl = this.user?.avatar_url || '';
}
