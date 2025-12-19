import { Component, input } from '@angular/core';

@Component({
  selector: 'app-welcome-section',
  imports: [],
  templateUrl: './welcome-section.html',
  styleUrl: './welcome-section.css',
})
export class WelcomeSection {
  readonly username = input<string>('John Doe');
  readonly role = input<string>('role (classe)');
}
