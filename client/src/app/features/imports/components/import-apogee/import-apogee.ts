import { CommonModule } from '@angular/common';
import { Component, ElementRef, inject, ViewChild } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { PromotionService } from '../../../../core/services/promotion/promotion-service';
import { finalize, Observable } from 'rxjs';
import { PromotionModel } from '../../../../models/promotion-model';
import { SemesterService } from '../../../../core/services/semester/semester-service';
import { SemesterModel } from '../../../../models/semester-model';
import { FormsModule } from '@angular/forms';
import { GradeService } from '../../../../core/services/grade/grade-service';

@Component({
  selector: 'app-import-apogee',
  imports: [LucideAngularModule, CommonModule, FormsModule],
  templateUrl: './import-apogee.html',
  styleUrl: './import-apogee.css',
})
export class ImportApogee {
  private readonly promotionService = inject(PromotionService);
  private readonly semesterService = inject(SemesterService);
  private readonly gradeService = inject(GradeService);

  promotions$!: Observable<PromotionModel[]>;
  semesters$!: Observable<SemesterModel[]>;

  isCollapsed: boolean = false;
  fileName: string = "Aucun fichier sélectionné.";
  selectedPromotion: number | null = null;
  selectedSemester: number | null = null;

  selectedFile: File | null = null;
  isLoading: boolean = false;

  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  ngOnInit(): void {
    this.promotions$ = this.promotionService.getPromotions();
  }

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }

  onPromotionChange(promotionId: number): void {
    this.selectedSemester = null;
    this.semesters$ = this.semesterService.getSemestersByPromotionId(promotionId);
  }

  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
      this.fileName = this.selectedFile.name;
      console.log(this.selectedFile);
    }
  }

  importGrades() {
    if (!this.selectedFile || !this.selectedPromotion || !this.selectedSemester) return;

    const formData = new FormData();
    formData.append('file', this.selectedFile);
    formData.append('promotionId', this.selectedPromotion.toString());
    formData.append('semesterId', this.selectedSemester.toString());

    this.isLoading = true;

    this.gradeService.importGrades(formData)
      .pipe(
        finalize(() => {
          this.isLoading = false;
          console.log('Import terminé');
          console.log('isLoading :', this.isLoading);
        })
      )
      .subscribe({
        next: () => {
          console.log('Import terminé');
        },
        error: (err) => {
          console.error('Erreur import', err);
        },
      });
  }

  onCancel(): void {
    this.selectedPromotion = null;
    this.selectedSemester = null;
    this.selectedFile = null;
    this.fileName = 'Aucun fichier sélectionné.';
    this.fileInput.nativeElement.value = '';
  }

}
