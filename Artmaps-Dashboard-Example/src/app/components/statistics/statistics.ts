
import { Component, AfterViewInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { TotalAssessmentsComponent } from '../total-assessments/total-assessments';

import { Chart, registerables } from 'chart.js';

// Register Chart.js components
Chart.register(...registerables);

@Component({
  selector: 'app-statistics',
  standalone: true,
  imports: [TotalAssessmentsComponent],
  templateUrl: './statistics.html',
  styleUrl: './statistics.css'
})
export class StatisticsComponent implements AfterViewInit, OnDestroy {

  // Connects our TypeScript code to the HTML canvas
  @ViewChild('yearlyChart')
  yearlyChart!: ElementRef<HTMLCanvasElement>;

  private chartInstance?: Chart;

  // Fictional assessment data
  yearlyAssessments = [
    { year: 2018, assessments: 65 },
    { year: 2019, assessments: 82 },
    { year: 2020, assessments: 94 },
    { year: 2021, assessments: 117 },
    { year: 2022, assessments: 143 },
    { year: 2023, assessments: 186 },
    { year: 2024, assessments: 224 },
    { year: 2025, assessments: 268 }
  ];

  ngAfterViewInit(): void {

    this.chartInstance = new Chart(this.yearlyChart.nativeElement, {
      type: 'bar',

      data: {
        labels: this.yearlyAssessments.map(item => item.year.toString()),

        datasets: [{
          label: 'Assessments',
          data: this.yearlyAssessments.map(item => item.assessments),
          backgroundColor: '#5276A7',
          borderRadius: 6,
          maxBarThickness: 45
        }]
      },

      options: {
        responsive: true,
        maintainAspectRatio: false,

        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            enabled: true
          }
        },

        scales: {
          y: {
            beginAtZero: true,
            title: {
              display: true,
              text: 'Number of Assessments'
            }
          },

          x: {
            title: {
              display: true,
              text: 'Year'
            }
          }
        }
      }
    });
  }

  ngOnDestroy(): void {
    this.chartInstance?.destroy();
  }
}
