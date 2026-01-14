import { Component, computed, input } from '@angular/core';
import { COLOR_MAP } from '../../../../shared/color-map';
import { LucideAngularModule } from "lucide-angular";

@Component({
  selector: 'app-alert-item',
  imports: [LucideAngularModule],
  templateUrl: './alert-item.html',
  styleUrl: './alert-item.css',
})
export class AlertItem {
    color: string = '';
    readonly redirectUrl = input<string>('https://example.com');
    readonly icon = input<string>('alert-triangle');

    constructor() {
        this.color = 'red';
    }

  readonly textColor = computed(
    () => COLOR_MAP[this.color]?.text ?? 'text-black'
  );

  readonly backgroundColor = computed(
    () => COLOR_MAP[this.color]?.bg ?? 'bg-white'
  );

  readonly borderColor = computed(
    () => COLOR_MAP[this.color]?.border ?? 'border-black'
  );
}
