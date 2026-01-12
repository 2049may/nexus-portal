import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-internships',
  imports: [LucideAngularModule, CommonModule],
  templateUrl: './internships.html',
  styleUrl: './internships.css',
})
export class Internships {
  isCollapsed = false;

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }

}
