import { Component } from '@angular/core';
import { AdministrativeData } from '../components/administrative-data/administrative-data';
import { AcademicBackground } from '../components/academic-background/academic-background';

@Component({
  selector: 'app-student-file-page',
  imports: [AdministrativeData, AcademicBackground],
  templateUrl: './student-file-page.html',
  styleUrl: './student-file-page.css',
})
export class StudentFilePage {

}
