import { Component } from '@angular/core';
import { WelcomeSection } from './components/welcome-section/welcome-section';
import { DashboardInfoCard } from "./components/dashboard-info-card/dashboard-info-card";
import { CompetenciesCard } from "./components/competencies-card/competencies-card";
import { DashboardAlert } from "./components/dashboard-alert-card/dashboard-alert-card";
import { InfoCardModel } from '../../models/info-card-model';

@Component({
  selector: 'app-dashboard',
  imports: [WelcomeSection, DashboardInfoCard, CompetenciesCard, DashboardAlert],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  infos: InfoCardModel[] = [
    {
    title: 'Enquêtes obligatoires',
      value: 3,
      icon: 'file',
      color: 'red'
    },
    {
    title: 'Enquêtes facultatives',
      value: 5,
      icon: 'file',
      color: 'green'
    },
    {
    title: 'Annotations',
      value: 4,
      icon: 'pencil',
      color: 'blue'
    },
    {
    title: 'Compétences critiques',
      value: 2,
      icon: 'settings',
      color: 'orange'
    },

  ]
}
