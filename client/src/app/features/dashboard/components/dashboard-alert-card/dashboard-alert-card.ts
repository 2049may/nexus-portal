import { Component } from '@angular/core';
import { LucideAngularModule } from "lucide-angular";
import { AlertItem } from "../alert-item/alert-item";

@Component({
  selector: 'app-dashboard-alert-card',
  imports: [LucideAngularModule, AlertItem],
  templateUrl: './dashboard-alert-card.html',
  styleUrl: './dashboard-alert-card.css',
})
export class DashboardAlert {
  isCollapsed = false;

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }
}
