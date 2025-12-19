import { Component } from '@angular/core';
import { WelcomeSection } from './components/welcome-section/welcome-section';
import { DashboardCard } from "./components/dashboard-card/dashboard-card";

@Component({
  selector: 'app-dashboard',
  imports: [WelcomeSection, DashboardCard],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {

}
