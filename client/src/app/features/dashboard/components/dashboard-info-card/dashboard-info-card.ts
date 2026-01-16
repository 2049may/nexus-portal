import { Component, computed, input } from '@angular/core';
import { LucideAngularModule } from "lucide-angular";
import { COLOR_MAP } from '../../../../shared/color-map';

@Component({
  selector: 'app-dashboard-card',
  imports: [LucideAngularModule],
  templateUrl: './dashboard-info-card.html',
  styleUrl: './dashboard-info-card.css',
})
export class DashboardInfoCard {

  readonly title = input<string>('meowwww');
  readonly value = input<number>(5);
  readonly icon = input.required<string>();
  readonly color = input.required<string>();
  
  readonly textColor = computed(
    () => COLOR_MAP[this.color()]?.text ?? 'text-black'
  );

  readonly backgroundColor = computed(
    () => COLOR_MAP[this.color()]?.bg ?? 'bg-white'
  );



}
