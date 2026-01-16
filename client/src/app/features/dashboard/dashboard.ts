import { Component } from '@angular/core';
import { WelcomeSection } from './components/welcome-section/welcome-section';
import { DashboardInfoCard } from "./components/dashboard-info-card/dashboard-info-card";
import { CompetenciesCard } from "./components/competencies-card/competencies-card";
import { DashboardAlert } from "./components/dashboard-alert-card/dashboard-alert-card";

@Component({
  selector: 'app-dashboard',
  imports: [WelcomeSection, DashboardInfoCard, CompetenciesCard, DashboardAlert],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {

}
