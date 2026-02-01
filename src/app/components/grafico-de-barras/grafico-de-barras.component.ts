import {
  Component,
  Input,
  OnInit,
  OnChanges,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { BaseChartDirective } from 'ng2-charts';
import {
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
  selector: 'app-grafico-de-barras',
  templateUrl: './grafico-de-barras.component.html',
  styleUrls: ['./grafico-de-barras.component.scss'],
  imports: [BaseChartDirective],
})
export class GraficoDeBarrasComponent implements OnInit, OnChanges {
  @Input() titulo: string = '';
  @Input() datos: any;
  @ViewChild(BaseChartDirective) chart!: BaseChartDirective;

  barChartConfig: any;

  ngOnInit() {
    this.buildChart();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['datos'] && this.datos) {
      this.buildChart();
      // Actualizar el gráfico después de que Angular actualice la vista
      setTimeout(() => {
        if (this.chart && this.chart.chart) {
          this.chart.chart.update();
        }
      }, 0);
    }
  }

  private buildChart() {
    console.log('Datos recibidos:', this.datos);

    if (!this.datos) {
      console.warn('Datos vacíos');
      return;
    }

    // Si los datos contienen type, data y options (configuración completa)
    if (this.datos.type && this.datos.data) {
      this.barChartConfig = this.datos;
    } else if (this.datos.labels) {
      // Si solo contiene labels y datasets
      this.barChartConfig = {
        type: 'bar',
        data: this.datos,
        options: {
          responsive: true,
          maintainAspectRatio: true,
          plugins: {
            legend: {
              display: true,
            },
          },
          scales: {
            y: {
              beginAtZero: true,
            },
          },
        },
      };
    }
    console.log('valor de bac', this.barChartConfig?.data?.labels);
  }
}
