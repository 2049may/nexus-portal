import { Component } from '@angular/core';
import { WelcomeSection } from './components/welcome-section/welcome-section';

@Component({
  selector: 'app-dashboard',
  imports: [WelcomeSection],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {

}
