import { Component } from '@angular/core';
import { OngoingSurveys } from '../components/ongoing-surveys/ongoing-surveys';
import { CompletedSurveys } from '../components/completed-surveys/completed-surveys';

@Component({
  selector: 'app-resp-peda-survey-page',
  imports: [OngoingSurveys, CompletedSurveys],
  templateUrl: './resp-peda-survey-page.html',
  styleUrl: './resp-peda-survey-page.css',
})
export class RespPedaSurvey {

}
