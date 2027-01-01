
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-total-assessments',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './total-assessments.html',
  styleUrl: './total-assessments.css'
})
export class TotalAssessmentsComponent {

  // Fictional demonstration data
  totalAssessments: number = 1199;

}
