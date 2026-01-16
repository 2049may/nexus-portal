import { Component } from '@angular/core';
import { LucideAngularModule } from "lucide-angular";
import { AlertItem } from "../alert-item/alert-item";
import { AlertModel } from '../../../../models/alert-model';

@Component({
  selector: 'app-dashboard-alert-card',
  imports: [LucideAngularModule, AlertItem],
  templateUrl: './dashboard-alert-card.html',
  styleUrl: './dashboard-alert-card.css',
})
export class DashboardAlert {
  alerts: AlertModel[] = [
    {
      id: 1,
      message: "Semestre 1 non validé",
      type: "critical",
      date: new Date('2024-05-01T10:00:00'),
    },
    {
      id: 2,
      message: "Absence non justifiée",
      type: "warning",
      date: new Date('2024-05-02T12:30:00'),
      redirectUrl: "https://example.com/document"
    },
    {
      id: 3,
      message: "Nouvelle enquête disponible",
      type: "info",
      date: new Date('2024-05-03T09:15:00'),
      redirectUrl: "https://example.com/survey"
    }
  ]

  isCollapsed = false;

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }
}
