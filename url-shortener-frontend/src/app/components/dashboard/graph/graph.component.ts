import {
  Component,
  Input,
  OnInit,
  OnChanges,
  SimpleChanges,
  ViewChild,
  ElementRef,
  AfterViewInit,
} from '@angular/core';
import Chart from 'chart.js/auto';
import { CommonModule } from '@angular/common';
import { ClickData } from '../../../services/url-shortener';

@Component({
  selector: 'app-graph',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './graph.html',
  styleUrls: ['./graph.css'], // fixed here
})
export class GraphComponent implements OnInit, OnChanges, AfterViewInit {
  @Input() graphData: ClickData[] = [];
  @ViewChild('chartCanvas') chartCanvas: ElementRef | undefined;

  chart: any;
  chartData: any = {};
  chartOptions: any = {};

  ngOnInit() {
    this.updateChartData();
  }

  ngAfterViewInit() {
    this.createChart();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['graphData']) {
      if (this.graphData && !Array.isArray(this.graphData) && typeof this.graphData === 'object') {
        this.graphData = this.convertGraphData(this.graphData);
        this.graphData.sort((a, b) => a.clickDate.localeCompare(b.clickDate));
      }
      this.updateChartData();
      if (this.chart) {
        this.chart.data = this.chartData;
        this.chart.options = this.chartOptions;
        this.chart.update();
      }
    }
  }

  convertGraphData(obj: { [key: string]: number }): { clickDate: string; count: number }[] {
    return Object.entries(obj).map(([date, clicks]) => ({
      clickDate: date,
      count: clicks,
    }));
  }

  updateChartData() {
    const labels = this.graphData?.map((item) => `${item.clickDate}`);
    const userPerDay = this.graphData?.map((item) => item.count);

    this.chartData = {
      labels: this.graphData.length > 0 ? labels : Array(14).fill(''),
      datasets: [
        {
          label: 'Total Clicks',
          data: this.graphData.length > 0 ? userPerDay : [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          backgroundColor: this.graphData.length > 0 ? '#3b82f6' : 'rgba(25, 0, 255, 0.5)',
          borderColor: '#1D2327',
          fill: true,
          barThickness: 20,
          categoryPercentage: 1.5,
          barPercentage: 1.5,
        },
      ],
    };

    this.chartOptions = {
      maintainAspectRatio: false,
      responsive: true,
      plugins: { legend: { display: true } },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            callback: (value: any) => (Number.isInteger(value) ? value.toString() : ''),
          },
          title: {
            display: true,
            text: 'No. Of Clicks',
            font: { family: 'Arial', size: 16, weight: 'bold', color: '#FF0000' },
          },
        },
        x: {
          beginAtZero: true,
          title: {
            display: true,
            text: 'Date',
            font: { family: 'Arial', size: 16, weight: 'bold', color: '#FF0000' },
          },
        },
      },
    };
  }

  createChart() {
    if (this.chartCanvas) {
      const ctx = this.chartCanvas.nativeElement.getContext('2d');
      if (this.chart) {
        this.chart.destroy();
      }
      this.chart = new Chart(ctx, {
        type: 'bar',
        data: this.chartData,
        options: this.chartOptions,
      });
    }
  }
}
