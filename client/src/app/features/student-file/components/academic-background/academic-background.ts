import { Component } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { Absences } from '../absences/absences';

@Component({
  selector: 'app-academic-background',
  imports: [LucideAngularModule, Absences],
  templateUrl: './academic-background.html',
  styleUrl: './academic-background.css',
})
export class AcademicBackground {
  isCollapsed = false;

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }
}
