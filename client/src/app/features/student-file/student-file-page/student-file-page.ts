import { Component } from '@angular/core';
import { AdministrativeData } from '../components/administrative-data/administrative-data';
import { AcademicBackground } from '../components/academic-background/academic-background';
import { ProfessionalBackground } from '../components/professional-background/professional-background';

@Component({
  selector: 'app-student-file-page',
  imports: [AdministrativeData, AcademicBackground, ProfessionalBackground],
  templateUrl: './student-file-page.html',
  styleUrl: './student-file-page.css',
})
export class StudentFilePage {

}
