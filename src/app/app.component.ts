import {
  Component,
  OnInit,
  AfterViewInit,
  ViewChildren,
  QueryList,
} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BaseChartDirective } from 'ng2-charts';
import { fetchProjectMetrics } from '../api';
import {
  ChartConfiguration,
  Chart,
  BarController,
  LineController,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { GraficoDeBarrasComponent } from './components/grafico-de-barras/grafico-de-barras.component';

// Registrar los elementos de Chart.js
Chart.register(
  BarController,
  LineController,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
);

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, BaseChartDirective, GraficoDeBarrasComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit, AfterViewInit {
  @ViewChildren(BaseChartDirective) charts!: QueryList<BaseChartDirective>;

  title = 'dashboard-proyecto';
  projectMetrics: any = null;
  bugMetrics: any = null;

  // Configuración del gráfico de barras
  barChartConfig: ChartConfiguration<'bar'> = {
    type: 'bar',
    data: {
      labels: ['Proyecto A', 'Proyecto B', 'Proyecto C'],
      datasets: [
        {
          label: 'Tareas Completadas',
          data: [0, 0, 0],
          backgroundColor: '#42A5F5',
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: true },
      },
    },
  };

  // Configuración del gráfico de líneas
  lineChartConfig: ChartConfiguration<'line'> = {
    type: 'line',
    data: {
      labels: ['Proyecto A', 'Proyecto B', 'Proyecto C'],
      datasets: [
        {
          label: 'Bugs Reportados',
          data: [0, 0, 0],
          borderColor: '#EF5350',
          fill: false,
          tension: 0.3,
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: true },
      },
    },
  };

  ngOnInit() {
    this.title = 'Dashboard de Métricas del Proyecto';
  }

  ngAfterViewInit() {
    this.loadMetricsFromAPI();
  }

  async loadMetricsFromAPI() {
    // Obtener las métricas del API
    const data: any = await fetchProjectMetrics();

    if (data && data.projects) {
      // Asignar datos para ambas gráficas
      this.projectMetrics = {
        projects: data.projects.map((p: any) => ({
          name: p.nombre,
          completedTasks: p.tareasCompletadas,
        })),
      };

      this.bugMetrics = {
        projects: data.projects.map((p: any) => ({
          name: p.nombre,
          reportedBugs: p.bugsReportados,
        })),
      };

      this.updateBarChart();
      this.updateLineChart();
      console.log('Project Metrics:', this.projectMetrics);
      console.log('Bug Metrics:', this.bugMetrics);
    }
  }

  updateBarChart() {
    if (this.projectMetrics) {
      this.barChartConfig.data.labels = this.projectMetrics.projects.map(
        (p: any) => p.name,
      );
      this.barChartConfig.data.datasets[0].data =
        this.projectMetrics.projects.map((p: any) => p.completedTasks);

      // Crear una nueva instancia para que Angular detecte el cambio
      this.barChartConfig = { ...this.barChartConfig };

      // Usar microtask (setTimeout con 0) para esperar a que se renderice el canvas
      setTimeout(() => {
        if (this.charts && this.charts.length > 0) {
          this.charts.first.chart?.update();
        }
      }, 0);
    }
  }

  updateLineChart() {
    if (this.bugMetrics) {
      this.lineChartConfig.data.labels = this.bugMetrics.projects.map(
        (p: any) => p.name,
      );
      this.lineChartConfig.data.datasets[0].data = this.bugMetrics.projects.map(
        (p: any) => p.reportedBugs,
      );

      // Crear una nueva instancia para que Angular detecte el cambio
      this.lineChartConfig = { ...this.lineChartConfig };

      // Usar microtask (setTimeout con 0) para esperar a que se renderice el canvas
      setTimeout(() => {
        if (this.charts && this.charts.length > 1) {
          this.charts.toArray()[1].chart?.update();
        }
      }, 0);
    }
  }
}
