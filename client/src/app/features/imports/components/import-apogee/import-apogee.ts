import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { PromotionService } from '../../../../core/services/promotion/promotion-service';
import { Observable } from 'rxjs';
import { PromotionModel } from '../../../../models/promotion-model';
import { SemesterService } from '../../../../core/services/semester/semester-service';
import { SemesterModel } from '../../../../models/semester-model';

@Component({
  selector: 'app-import-apogee',
  imports: [LucideAngularModule, CommonModule],
  templateUrl: './import-apogee.html',
  styleUrl: './import-apogee.css',
})
export class ImportApogee {
  private readonly promotionService = inject(PromotionService);
  private readonly semesterService = inject(SemesterService);

  promotions$!: Observable<PromotionModel[]>;
  semesters$!: Observable<SemesterModel[]>;

  isCollapsed: boolean = false;
  fileName: string = "Aucun fichier sélectionné.";
  selectedPromotion: number | null = null;
  selectedSemester: number | null = null;

  ngOnInit(): void {
    this.promotions$ = this.promotionService.getPromotions();
  }

  onPromotionChange(event: Event): void {
    this.selectedPromotion = parseInt((event.target as HTMLSelectElement).value);
    if (this.selectedPromotion) {
      this.selectedSemester = null;
      this.semesters$ = this.semesterService.getSemestersByPromotionId(this.selectedPromotion);
    }
    console.log("Promotion : " + this.selectedPromotion);
  }

  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      this.fileName = file.name;
      console.log(file);
    }
  }

  importGrades() {}

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }

}
