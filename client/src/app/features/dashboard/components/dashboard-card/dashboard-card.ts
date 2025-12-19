import { Component, input } from '@angular/core';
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

  private readonly colorMap = {
    red: { text: 'text-red', bg: 'bg-light-red' },
    green: { text: 'text-green', bg: 'bg-light-green' },
    blue: { text: 'text-blue', bg: 'bg-light-blue' },
    orange: { text: 'text-orange', bg: 'bg-light-orange' },
    yellow: { text: 'text-yellow', bg: 'bg-light-yellow' },
  };
  
  readonly textColor = () => this.colorMap[this.color() as keyof typeof this.colorMap]?.text || 'text-black';
  readonly backgroundColor = () => this.colorMap[this.color() as keyof typeof this.colorMap]?.bg || 'bg-white';



}
