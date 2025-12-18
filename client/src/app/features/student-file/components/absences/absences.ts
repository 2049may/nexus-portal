import { Component } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-absences',
  imports: [LucideAngularModule],
  templateUrl: './absences.html',
  styleUrl: './absences.css',
})
export class Absences {
  isCollapsed = false;

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }
}
