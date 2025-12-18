import { Component } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-administrative-data',
  imports: [LucideAngularModule],
  templateUrl: './administrative-data.html',
  styleUrl: './administrative-data.css',
})
export class AdministrativeData {
  isCollapsed = false;

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }
}
