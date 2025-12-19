import { Component } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { Absences } from '../absences/absences';
import { Competencies } from "../competencies/competencies";

@Component({
  selector: 'app-academic-background',
  imports: [LucideAngularModule, Absences, Competencies],
  templateUrl: './academic-background.html',
  styleUrl: './academic-background.css',
})
export class AcademicBackground {
  isCollapsed = false;

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }
}
