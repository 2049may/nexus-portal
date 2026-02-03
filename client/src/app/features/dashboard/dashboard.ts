import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { WelcomeSection } from './components/welcome-section/welcome-section';
import { DashboardInfoCard } from "./components/dashboard-info-card/dashboard-info-card";
import { CompetenciesCard } from "./components/competencies-card/competencies-card";
import { DashboardAlert } from "./components/dashboard-alert-card/dashboard-alert-card";
import { InfoCardModel } from '../../models/info-card-model';
import { SurveyService } from '../../core/services/survey-service';
import { Observable } from 'rxjs';
import { SurveyModel } from '../../models/survey-model';
import { SurveyType } from '@server/db/generated/enums';
import { AnnotationService } from '../../core/services/annotation/annotation-service';

@Component({
  selector: 'app-dashboard',
  imports: [WelcomeSection, DashboardInfoCard, CompetenciesCard, DashboardAlert],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {

  private readonly surveyService = inject(SurveyService)
  private readonly annotationService = inject(AnnotationService)
  private mandatorySurveysCount = signal<number>(0);
  private optionalSurveysCount = signal<number>(0);
  private annotationsCount = signal<number>(0);
  readonly criticalSkillsCount = signal<number>(0);
  surveys$: Observable<SurveyModel[]> | undefined; // TODO : remplacer par l'id de l'user co

  infos = computed<InfoCardModel[]>(() => [
    {
      title: 'Enquêtes obligatoires',
      value: this.mandatorySurveysCount(),
      icon: 'file',
      color: 'red'
    },
    {
      title: 'Enquêtes facultatives',
      value: this.optionalSurveysCount(),
      icon: 'file',
      color: 'green'
    },
    {
      title: 'Annotations',
      value: this.annotationsCount(),
      icon: 'pencil',
      color: 'blue'
    },
    {
      title: 'Compétences critiques',
      value: this.criticalSkillsCount(),
      icon: 'settings',
      color: 'orange'
    },
  ]);

  constructor() {
    effect(() => {
      this.annotationService.getAnnotationCountByRecipientId(1).subscribe(count => {
        this.annotationsCount.set(count);
      });

      this.surveys$ = this.surveyService.GetOngoingSurveysByStudentId(1);
      this.surveys$.subscribe((surveys) => {
        this.mandatorySurveysCount.set(0);
        this.optionalSurveysCount.set(0);

        surveys.forEach((survey) => {
          if (survey.type == SurveyType.Mandatory) {
            this.mandatorySurveysCount.update(count => count + 1);
          } else if (survey.type == SurveyType.Optionnal) {
            this.optionalSurveysCount.update(count => count + 1);
          }
        });
      });
    });
  }
}
