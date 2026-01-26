import { Component } from '@angular/core';
import { OngoingSurveys } from './components/ongoing-surveys/ongoing-surveys';

@Component({
  selector: 'app-student-survey',
  imports: [OngoingSurveys],
  templateUrl: './student-survey.html',
  styleUrl: './student-survey.css',
})
export class StudentSurvey {

}
