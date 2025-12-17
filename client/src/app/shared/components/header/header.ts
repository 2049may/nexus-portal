import { Component, input } from '@angular/core';
import { LucideAngularModule } from "lucide-angular";

@Component({
  selector: 'app-header',
  imports: [LucideAngularModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {

  // readonly title = input.required<string>();
  // readonly username = input.required<string>();
  // readonly role = input.required<string>();
  readonly class? = input<string>();

}
