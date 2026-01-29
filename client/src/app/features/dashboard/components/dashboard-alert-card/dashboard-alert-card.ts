import { Component, inject, signal } from '@angular/core';
import { LucideAngularModule } from "lucide-angular";
import { AlertItem } from "../alert-item/alert-item";
import { AlertModel } from '../../../../models/alert-model';
import { AlertService } from '../../../../core/services/alert/alert-service';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-dashboard-alert-card',
  imports: [LucideAngularModule, AlertItem, AsyncPipe],
  templateUrl: './dashboard-alert-card.html',
  styleUrl: './dashboard-alert-card.css',
})
export class DashboardAlert {
  isCollapsed = false;
  private readonly alertsService = inject(AlertService);
  alerts$!: Observable<AlertModel[]>;

  ngOnInit(): void {
    this.alerts$ = this.alertsService.getAlertsByUserId(1); // TODO : remplacer par l'id de l'user co apres auth lol..
    this.alerts$.subscribe((alerts) => {
      console.log('Alerts received in dashboard alert card:', alerts);
    });
  }

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }


}
