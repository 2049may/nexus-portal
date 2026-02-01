import { Component } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { Absences } from '../absences/absences';
import { Competencies } from "../competencies/competencies";
import { map, Observable, of } from 'rxjs';
import { EvaluationPeriodDetailsModel } from '../../../../models/evaluation-period-details-model';
import { EvaluationPeriodResults } from '../evaluation-period-results/evaluation-period-results';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-results',
  imports: [LucideAngularModule, CommonModule, EvaluationPeriodResults],
  templateUrl: './results.html',
  styleUrl: './results.css',
})
export class Results {
  isCollapsed = false;
  evaluationPeriodDetails$!: Observable<EvaluationPeriodDetailsModel[]>;

  ngOnInit(): void {
    this.evaluationPeriodDetails$ = of<EvaluationPeriodDetailsModel[]>([
      {
        name: 'B.U.T. 1 - Semestre 1',
        year: 1,
        order: 1,
        teachingUnits: [
          { id: 1, label: 'UE11', order: 1 },
          { id: 2, label: 'UE12', order: 2 },
          { id: 3, label: 'UE13', order: 3 },
          { id: 4, label: 'UE14', order: 4 },
          { id: 5, label: 'UE15', order: 5 },
          { id: 6, label: 'UE16', order: 6 },
        ],
        rows: [
          {
            id: 1,
            label: 'S1.01 Implémentation d\'un besoin client',
            order: 1,
            value: 12,
            coefficients: [{ teachingUnitId: 1, value: 40 }]
          },
          {
            id: 2,
            label: 'S1.02 Comparaison d\'approches algorithmiques',
            order: 2,
            value: 12,
            coefficients: [{ teachingUnitId: 2, value: 40 }]
          },
          {
            id: 3,
            label: 'S1.03 Installation d\'un poste pour le développement',
            order: 3,
            value: 14.9,
            coefficients: [{ teachingUnitId: 3, value: 40 }]
          },
          {
            id: 4,
            label: 'S1.04 Création d\'une base de données',
            order: 4,
            value: 13.75,
            coefficients: [{ teachingUnitId: 4, value: 40 }]
          },
          {
            id: 5,
            label: 'S1.05 Recueil des besoins',
            order: 5,
            value: 11.481,
            coefficients: [{ teachingUnitId: 5, value: 40 }]
          },
          {
            id: 6,
            label: 'S1.06 Découverte de l\'environnement économique et écologique',
            order: 6,
            value: 9.375,
            coefficients: [{ teachingUnitId: 6, value: 40 }]
          },
          {
            id: 7,
            label: 'R1.01-1 Algorithmique',
            order: 7,
            value: 13.43,
            coefficients: [
              { teachingUnitId: 1, value: 18 },
              { teachingUnitId: 2, value: 10 }
            ]
          },
          {
            id: 8,
            label: 'R1.0-2 C et GIT (4h)',
            order: 8,
            value: 12.25,
            coefficients: [
              { teachingUnitId: 1, value: 24 },
              { teachingUnitId: 2, value: 14 }
            ]
          },
          {
            id: 9,
            label: 'R1.02 Développement d\'interfaces web',
            order: 9,
            value: 14.75,
            coefficients: [
              { teachingUnitId: 1, value: 12 },
              { teachingUnitId: 5, value: 18 },
              { teachingUnitId: 6, value: 5 }
            ]
          },
          {
            id: 10,
            label: 'R1.03 Introduction à l\'architecture des ordinateurs',
            order: 10,
            value: 14.25,
            coefficients: [
              { teachingUnitId: 2, value: 3 },
              { teachingUnitId: 3, value: 21 }
            ]
          },
          {
            id: 11,
            label: 'R1.04 Introduction aux systèmes d\'exploitation et à leur fonctionnement',
            order: 11,
            value: 7.5,
            coefficients: [
              { teachingUnitId: 2, value: 3 },
              { teachingUnitId: 3, value: 21 }
            ]
          },
          {
            id: 12,
            label: 'R1.05-1 Conception BD',
            order: 12,
            value: 16.9,
            coefficients: [
              { teachingUnitId: 4, value: 14 }
            ]
          },
          {
            id: 13,
            label: 'R1.05-2 SQL',
            order: 13,
            value: 14.5,
            coefficients: [
              { teachingUnitId: 4, value: 22 }
            ]
          },
          {
            id: 14,
            label: 'R1.06 Mathématiques discrètes',
            order: 14,
            value: 15.8,
            coefficients: [
              { teachingUnitId: 2, value: 15 },
              { teachingUnitId: 4, value: 18 }
            ]
          },
          {
            id: 15,
            label: 'R1.07 Outils mathématiques fondamentaux',
            order: 15,
            value: 13.6,
            coefficients: [
              { teachingUnitId: 2, value: 15 }
            ]
          },
          {
            id: 16,
            label: 'R1.08 Gestion des organisations',
            order: 16,
            value: 14.75,
            coefficients: [
              { teachingUnitId: 5, value: 27 },
              { teachingUnitId: 6, value: 11 }
            ]
          },
          {
            id: 17,
            label: 'R1.09 Économie durable et numérique',
            order: 17,
            value: 11.375,
            coefficients: [
              { teachingUnitId: 5, value: 6 },
              { teachingUnitId: 6, value: 11 }
            ]
          },
          {
            id: 18,
            label: 'R1.10 Anglais technique',
            order: 18,
            value: 13.09,
            coefficients: [
              { teachingUnitId: 1, value: 6 },
              { teachingUnitId: 3, value: 12 },
              { teachingUnitId: 6, value: 11 }
            ]
          },
          {
            id: 19,
            label: 'R1.11 Bases de la communication',
            order: 19,
            value: 14.766,
            coefficients: [
              { teachingUnitId: 3, value: 6 },
              { teachingUnitId: 5, value: 15 },
              { teachingUnitId: 6, value: 11 }
            ]
          },
          {
            id: 20,
            label: 'R1.12 Projet Professionnel et Personnel',
            order: 20,
            value: 18.25,
            coefficients: [
              { teachingUnitId: 6, value: 11 }
            ]
          }
        ]
      },
      {
        name: 'B.U.T. 1 - Semestre 2',
        year: 1,
        order: 2,
        teachingUnits: [
          { id: 1, label: 'UE11', order: 1 },
          { id: 2, label: 'UE12', order: 2 },
          { id: 3, label: 'UE13', order: 3 },
          { id: 4, label: 'UE14', order: 4 },
          { id: 5, label: 'UE15', order: 5 },
          { id: 6, label: 'UE16', order: 6 },
        ],
        rows: [
          {
            id: 1,
            label: 'S1.01 Implémentation d\'un besoin client',
            order: 1,
            value: 12,
            coefficients: [{ teachingUnitId: 1, value: 40 }]
          },
          {
            id: 2,
            label: 'S1.02 Comparaison d\'approches algorithmiques',
            order: 2,
            value: 12,
            coefficients: [{ teachingUnitId: 2, value: 40 }]
          },
          {
            id: 3,
            label: 'S1.03 Installation d\'un poste pour le développement',
            order: 3,
            value: 14.9,
            coefficients: [{ teachingUnitId: 3, value: 40 }]
          },
          {
            id: 4,
            label: 'S1.04 Création d\'une base de données',
            order: 4,
            value: 13.75,
            coefficients: [{ teachingUnitId: 4, value: 40 }]
          },
          {
            id: 5,
            label: 'S1.05 Recueil des besoins',
            order: 5,
            value: 11.481,
            coefficients: [{ teachingUnitId: 5, value: 40 }]
          },
          {
            id: 6,
            label: 'S1.06 Découverte de l\'environnement économique et écologique',
            order: 6,
            value: 9.375,
            coefficients: [{ teachingUnitId: 6, value: 40 }]
          },
          {
            id: 7,
            label: 'R1.01-1 Algorithmique',
            order: 7,
            value: 13.43,
            coefficients: [
              { teachingUnitId: 1, value: 18 },
              { teachingUnitId: 2, value: 10 }
            ]
          },
          {
            id: 8,
            label: 'R1.0-2 C et GIT (4h)',
            order: 8,
            value: 12.25,
            coefficients: [
              { teachingUnitId: 1, value: 24 },
              { teachingUnitId: 2, value: 14 }
            ]
          },
          {
            id: 9,
            label: 'R1.02 Développement d\'interfaces web',
            order: 9,
            value: 14.75,
            coefficients: [
              { teachingUnitId: 1, value: 12 },
              { teachingUnitId: 5, value: 18 },
              { teachingUnitId: 6, value: 5 }
            ]
          },
          {
            id: 10,
            label: 'R1.03 Introduction à l\'architecture des ordinateurs',
            order: 10,
            value: 14.25,
            coefficients: [
              { teachingUnitId: 2, value: 3 },
              { teachingUnitId: 3, value: 21 }
            ]
          },
          {
            id: 11,
            label: 'R1.04 Introduction aux systèmes d\'exploitation et à leur fonctionnement',
            order: 11,
            value: 7.5,
            coefficients: [
              { teachingUnitId: 2, value: 3 },
              { teachingUnitId: 3, value: 21 }
            ]
          },
          {
            id: 12,
            label: 'R1.05-1 Conception BD',
            order: 12,
            value: 16.9,
            coefficients: [
              { teachingUnitId: 4, value: 14 }
            ]
          },
          {
            id: 13,
            label: 'R1.05-2 SQL',
            order: 13,
            value: 14.5,
            coefficients: [
              { teachingUnitId: 4, value: 22 }
            ]
          },
          {
            id: 14,
            label: 'R1.06 Mathématiques discrètes',
            order: 14,
            value: 15.8,
            coefficients: [
              { teachingUnitId: 2, value: 15 },
              { teachingUnitId: 4, value: 18 }
            ]
          },
          {
            id: 15,
            label: 'R1.07 Outils mathématiques fondamentaux',
            order: 15,
            value: 13.6,
            coefficients: [
              { teachingUnitId: 2, value: 15 }
            ]
          },
          {
            id: 16,
            label: 'R1.08 Gestion des organisations',
            order: 16,
            value: 14.75,
            coefficients: [
              { teachingUnitId: 5, value: 27 },
              { teachingUnitId: 6, value: 11 }
            ]
          },
          {
            id: 17,
            label: 'R1.09 Économie durable et numérique',
            order: 17,
            value: 11.375,
            coefficients: [
              { teachingUnitId: 5, value: 6 },
              { teachingUnitId: 6, value: 11 }
            ]
          },
          {
            id: 18,
            label: 'R1.10 Anglais technique',
            order: 18,
            value: 13.09,
            coefficients: [
              { teachingUnitId: 1, value: 6 },
              { teachingUnitId: 3, value: 12 },
              { teachingUnitId: 6, value: 11 }
            ]
          },
          {
            id: 19,
            label: 'R1.11 Bases de la communication',
            order: 19,
            value: 14.766,
            coefficients: [
              { teachingUnitId: 3, value: 6 },
              { teachingUnitId: 5, value: 15 },
              { teachingUnitId: 6, value: 11 }
            ]
          },
          {
            id: 20,
            label: 'R1.12 Projet Professionnel et Personnel',
            order: 20,
            value: 18.25,
            coefficients: [
              { teachingUnitId: 6, value: 11 }
            ]
          }
        ]
      }
    ]).pipe(
      map(periods =>
        [...periods].sort((a, b) => b.order - a.order)
    ));
  }

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }
}
