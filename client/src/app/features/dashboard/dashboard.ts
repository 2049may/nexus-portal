import { Component } from '@angular/core';
import { WelcomeSection } from './components/welcome-section/welcome-section';
import { DashboardCard } from "./components/dashboard-card/dashboard-card";
import { CompetenciesCard } from "./components/competencies-card/competencies-card";

@Component({
  selector: 'app-dashboard',
  imports: [WelcomeSection, DashboardCard, CompetenciesCard],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {

}
