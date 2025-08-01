import { Component, OnInit, OnDestroy, PLATFORM_ID, Inject } from '@angular/core';
import { ChartModule } from 'primeng/chart';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-analytics-chart',
  standalone: true,
  imports: [ChartModule],
  templateUrl: './analyticsChart.component.html',
  styleUrl: './analyticsChart.component.scss',
})
export class AnalyticsChartComponent implements OnInit, OnDestroy {
  basicData: any;
  basicOptions: any;
  private chart: any;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.initChart();
      window.addEventListener('resize', this.updateChart.bind(this));
    }
  }

  ngOnDestroy() {
    if (isPlatformBrowser(this.platformId)) {
      window.removeEventListener('resize', this.updateChart.bind(this));
    }
  }

  private initChart() {
    this.basicData = {
      labels: ['Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sáb', 'Dom'],
      datasets: [
        {
          label: 'Visita semanal',
          data: [540, 325, 702, 620, 200, 450, 154],
          backgroundColor: ['rgb(43, 47, 118)', 'rgb(88, 93, 177)'],
          borderColor: ['rgb(36, 41, 91)', 'rgb(41, 45, 116)'],
          borderWidth: 1
        }
      ]
    };

    this.updateChartOptions();
  }

  private updateChartOptions() {
    const documentStyle = getComputedStyle(document.documentElement);
    const textColor = documentStyle.getPropertyValue('--text-color');
    const textColorSecondary = documentStyle.getPropertyValue('--text-color-secondary');
    const surfaceBorder = documentStyle.getPropertyValue('--surface-border');
    const isMobile = window.innerWidth < 768;

    this.basicOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: isMobile ? 'bottom' : 'top',
          labels: {
            color: textColor,
            font: {
              size: isMobile ? 12 : 14
            }
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            color: textColorSecondary,
            font: {
              size: isMobile ? 10 : 12
            }
          },
          grid: {
            color: surfaceBorder,
            drawBorder: false
          }
        },
        x: {
          ticks: {
            color: textColorSecondary,
            font: {
              size: isMobile ? 10 : 12
            }
          },
          grid: {
            color: surfaceBorder,
            drawBorder: false
          }
        }
      },
      animation: {
        duration: 0
      }
    };
  }

  private updateChart() {
    this.updateChartOptions();
    
    this.basicOptions = {...this.basicOptions};

    if (this.chart) {
      this.chart.refresh();
    }
  }

  onChartInit(chart: any) {
    this.chart = chart;
  }
}