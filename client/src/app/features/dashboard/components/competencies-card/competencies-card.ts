import { Component } from '@angular/core';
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

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }

}
