import { Component, inject } from '@angular/core';
import { AdministrativeData } from "../../student-file/components/administrative-data/administrative-data";
import { ProfileAdministrativeData } from "../components/profile-administrative-data/profile-administrative-data";
import { AuthService } from '../../../core/services/auth-service';
import { LucideAngularModule } from "lucide-angular";
import { AnnotationsComponent } from "../components/annotations-component/annotations-component";

@Component({
  selector: 'app-student-profile',
  imports: [ProfileAdministrativeData, LucideAngularModule, AnnotationsComponent],
  templateUrl: './student-profile.html',
  styleUrl: './student-profile.css',
})
export class StudentProfile {
  private readonly authService = inject(AuthService);
  user = this.authService.getCurrentUser();
}
