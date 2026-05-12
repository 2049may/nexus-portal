import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-import-apogee',
  imports: [LucideAngularModule, CommonModule],
  templateUrl: './import-apogee.html',
  styleUrl: './import-apogee.css',
})
export class ImportApogee {
  isCollapsed: boolean = false;
  fileName: string = "Aucun fichier sélectionné.";

  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      this.fileName = file.name;
      console.log(file);
    }
  }

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }

}
