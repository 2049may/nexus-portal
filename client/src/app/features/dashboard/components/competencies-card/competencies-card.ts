import { Component, input } from '@angular/core';
import { LucideAngularModule } from "lucide-angular";
import { CompetenceBadge } from "../competence-badge/competence-badge";

@Component({
  selector: 'app-competencies-card',
  imports: [LucideAngularModule, CompetenceBadge],
  templateUrl: './competencies-card.html',
  styleUrl: './competencies-card.css',
})
export class CompetenciesCard {
  isCollapsed = false;
  semester =  input.required<string>();

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }

}
