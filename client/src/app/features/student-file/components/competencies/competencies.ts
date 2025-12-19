import { Component } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-competencies',
  imports: [LucideAngularModule],
  templateUrl: './competencies.html',
  styleUrl: './competencies.css',
})
export class Competencies {
  isCollapsed = false;

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }
}
