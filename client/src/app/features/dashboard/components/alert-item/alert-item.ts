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
    readonly message = input<string>('');
    readonly type = input<string>('');
    readonly redirectUrl = input<string | undefined>(undefined);
    
    readonly icon = computed(() => {
      switch (this.type().toLowerCase()) {
        case 'critical':
          return 'triangle-alert';
        case 'warning':
          return 'triangle-alert';
        case 'info':
          return 'circle-alert';
        default:
          return 'circle-alert';
      }
    });

    readonly color = computed(() => {
      switch (this.type().toLowerCase()) {
        case 'critical':
          return 'red';
        case 'warning':
          return 'orange';
        case 'info':
          return 'blue';
        default:
          return 'blue';
      }
    });

  readonly textColor = computed(
    () => COLOR_MAP[this.color()]?.text ?? 'text-black'
  );

  readonly backgroundColor = computed(
    () => COLOR_MAP[this.color()]?.bg ?? 'bg-white'
  );

  readonly borderColor = computed(
    () => COLOR_MAP[this.color()]?.border ?? 'border-black'
  );
}
