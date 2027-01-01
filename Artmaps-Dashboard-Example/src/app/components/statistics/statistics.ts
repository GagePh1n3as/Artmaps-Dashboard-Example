import { Component } from '@angular/core';
import { TotalAssessmentsComponent } from '../total-assessments/total-assessments/total-assessments';

@Component({
  selector: 'app-statistics',
  standalone: true,
  imports: [TotalAssessmentsComponent],
  templateUrl: './statistics.html',
  styleUrl: './statistics.css'
})
export class StatisticsComponent {

}