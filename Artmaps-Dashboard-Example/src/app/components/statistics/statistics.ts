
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

  // TypeScript <--> HTML canvas connection
  @ViewChild('yearlyChart')
  yearlyChart!: ElementRef<HTMLCanvasElement>;
  @ViewChild('provincialChart')
  provincialChart!: ElementRef<HTMLCanvasElement>;
  private chartInstance?: Chart;
  private provincialChartInstance?: Chart;

  // FICTIONAL ASSESSMENT DATA. CHANGE LATER.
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
  // FICTIONAL PROVINCIAL ASSESSMENT DATA. CHANGE LATER.
provincialAssessments = [
  { province: 'Ontario', assessments: 390 },
  { province: 'Quebec', assessments: 220 },
  { province: 'British Columbia', assessments: 185 },
  { province: 'Alberta', assessments: 140 },
  { province: 'Manitoba', assessments: 65 },
  { province: 'Saskatchewan', assessments: 55 },
  { province: 'Nova Scotia', assessments: 48 },
  { province: 'New Brunswick', assessments: 35 },
  { province: 'Newfoundland and Labrador', assessments: 28 },
  { province: 'Prince Edward Island', assessments: 12 },
  { province: 'Yukon', assessments: 10 },
  { province: 'Northwest Territories', assessments: 7 },
  { province: 'Nunavut', assessments: 4 }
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
    // Provincial pie chart (PPC)
this.provincialChartInstance = new Chart(
  this.provincialChart.nativeElement,
  {
    type: 'pie',

    data: {
      labels: this.provincialAssessments.map(
        item => item.province
      ),

      datasets: [{
        data: this.provincialAssessments.map(
          item => item.assessments
        ),

        backgroundColor: [
          '#5276A7',
          '#E07A5F',
          '#81B29A',
          '#F2CC8F',
          '#9B8AC4',
          '#5C9EAD',
          '#D17AAB',
          '#A3A847',
          '#E6A157',
          '#7895B2',
          '#C27C65',
          '#8B9D83',
          '#B49FCC'
        ],

        borderWidth: 2,
        borderColor: '#FFFFFF'
      }]
    },

    options: {
      responsive: true,
      maintainAspectRatio: false,

      plugins: {
        legend: {
          display: true,
          position: 'bottom'
        },

        tooltip: {
          enabled: true
        }
      }
    }
  }
);
  }

  ngOnDestroy(): void {
    this.chartInstance?.destroy();
    this.provincialChartInstance?.destroy();
  }
}
