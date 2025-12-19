import { Component, input, signal } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-administrative-data',
  imports: [LucideAngularModule],
  templateUrl: './administrative-data.html',
  styleUrl: './administrative-data.css',
})
export class AdministrativeData {
  isCollapsed = false;
  identity = signal<string>('');
  highSchool = signal<string>('');
  baccalaureate = signal<string>('');

  ngOnInit(): void {
    this.identity.set("Jean Dupont");
    this.highSchool.set("Lycée général Blaise Pascal");
    this.baccalaureate.set("Baccalauréat général | Spécialités : Mathématiques, NSI | Options : Théâtre");
  }

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }
}
