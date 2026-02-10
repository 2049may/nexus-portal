import { Component, inject } from '@angular/core';
import { AdministrativeData } from "../../student-file/components/administrative-data/administrative-data";
import { ProfileAdministrativeData } from "../components/profile-administrative-data/profile-administrative-data";
import { LucideAngularModule } from "lucide-angular";
import { AnnotationsComponent } from "../components/annotations-component/annotations-component";
import { AuthService } from '../../../core/auth-service';

@Component({
  selector: 'app-student-profile',
  imports: [ProfileAdministrativeData, LucideAngularModule, AnnotationsComponent],
  templateUrl: './student-profile.html',
  styleUrl: './student-profile.css',
})
export class StudentProfile {
  private readonly authService = inject(AuthService);
  user = this.authService.getCurrentUser();
  avatarUrl = this.user?.avatar_url || '';
}
