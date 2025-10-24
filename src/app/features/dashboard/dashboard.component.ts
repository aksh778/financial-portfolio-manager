import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { CommonModule } from '@angular/common';
import { loadDashboard } from '../../core/stores/dashboard-store/dashboard.action';
import { BaseChartDirective } from 'ng2-charts';
import { selectDashboardData, selectDashboardLoading } from '../../core/stores/dashboard-store/dashboard.selector';
import { IAssetAllocation, IDashboardData, IMarketTrend } from '../../core/models/dashboard.model';
import { Observable } from 'rxjs';
import { Chart, ChartOptions, registerables } from 'chart.js';

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [CommonModule, BaseChartDirective],
    templateUrl: './dashboard.component.html',
    styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit {
    data$!: Observable<IDashboardData | null>;
    loading$!: Observable<boolean>;
    lineChartOptions: ChartOptions<'line'> = {
        responsive: true,
        plugins: {
            legend: {
                position: 'top' as const
            },
            title: {
                display: true,
                text: 'Portfolio vs Benchmark'
            }
        },
        scales: {
            y: { beginAtZero: false }
        }
    };

    constructor(private store: Store) {
        Chart.register(...registerables);
    }

    ngOnInit(): void {
        this.data$ = this.store.select(selectDashboardData);
        this.loading$ = this.store.select(selectDashboardLoading);
        this.store.dispatch(loadDashboard());
    }

    getPieChartConfig(data: IAssetAllocation[]) {
        return {
            labels: data.map((x: IAssetAllocation) => x.category),
            datasets: [
                { data: data.map((x: IAssetAllocation) => x.value), label: 'Asset Allocation' },
            ],
        };
    }

    getLineChartConfig(marketTrends: IMarketTrend[]) {
        return {
            labels: marketTrends?.map(d => d.date),
            datasets: [
                { data: marketTrends?.map(d => d.indexValue), label: 'Portfolio Value', borderColor: '#3498db', fill: false },
                { data: marketTrends?.map(d => d.benchmarkValue), label: 'Benchmark', borderColor: '#e74c3c', borderDash: [5, 5], fill: false }
            ]
        };
    }
}
