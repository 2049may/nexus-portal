import { Component, computed, input } from '@angular/core';
import { LucideAngularModule } from "lucide-angular";

@Component({
  selector: 'app-dashboard-card',
  imports: [LucideAngularModule],
  templateUrl: './dashboard-card.html',
  styleUrl: './dashboard-card.css',
})
export class DashboardCard {

  readonly title = input<string>('meowwww');
  readonly value = input<number>(5);
  readonly icon = input.required<string>();
  readonly color = input.required<string>();

  private readonly colorMap: { [key: string]: { text: string; bg: string } } = {
    red: { text: 'text-red', bg: 'bg-light-red' },
    green: { text: 'text-green', bg: 'bg-light-green' },
    blue: { text: 'text-blue', bg: 'bg-light-blue' },
    orange: { text: 'text-orange', bg: 'bg-light-orange' },
    yellow: { text: 'text-yellow', bg: 'bg-light-yellow' },
  };
  
  readonly textColor = computed(() => 
    this.colorMap[this.color()]?.text || 'text-black'
  );

  readonly backgroundColor = computed(() => 
    this.colorMap[this.color()]?.bg || 'bg-white'
  );



}
