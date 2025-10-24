import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DashboardComponent } from './dashboard.component';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { loadDashboard } from '../../core/stores/dashboard-store/dashboard.action';
import { IAssetAllocation, IMarketTrend } from '../../core/models/dashboard.model';

describe('DashboardComponent', () => {
    let component: DashboardComponent;
    let fixture: ComponentFixture<DashboardComponent>;
    let store: MockStore;
    const initialState = {
        dashboard: {
            data: null,
            loading: false,
            error: null,
        },
    };

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [DashboardComponent],
            providers: [provideMockStore({ initialState })],
        }).compileComponents();

        fixture = TestBed.createComponent(DashboardComponent);
        component = fixture.componentInstance;
        store = TestBed.inject(MockStore);

        store.overrideSelector('selectDashboardData', null);
        store.overrideSelector('selectDashboardLoading', false);

        fixture.detectChanges();
    });

    it('should create the component', () => {
        expect(component).toBeTruthy();
    });

    it('should dispatch loadDashboard on ngOnInit', () => {
        const dispatchSpy = spyOn(store, 'dispatch');
        component.ngOnInit();
        expect(dispatchSpy).toHaveBeenCalledWith(loadDashboard());
    });

    it('should select data$ and loading$ from the store', () => {
        component.ngOnInit();
        component.data$.subscribe((data) => expect(data).toBeNull());
        component.loading$.subscribe((loading) => expect(loading).toBeFalse());
    });

    it('should return correct pie chart config', () => {
        const mockData: IAssetAllocation[] = [
            { category: 'Equity', value: 50 },
            { category: 'Debt', value: 30 },
        ];

        const pieConfig = component.getPieChartConfig(mockData);
        expect(pieConfig.labels).toEqual(['Equity', 'Debt']);
        expect(pieConfig.datasets[0].data).toEqual([50, 30]);
        expect(pieConfig.datasets[0].label).toBe('Asset Allocation');
    });

    it('should return correct line chart config', () => {
        const mockMarketTrends: IMarketTrend[] = [
            { date: '2024-01', indexValue: 1000, benchmarkValue: 950 },
            { date: '2024-06', indexValue: 1150, benchmarkValue: 1100 },
        ];

        const lineConfig = component.getLineChartConfig(mockMarketTrends);
        expect(lineConfig.labels).toEqual(['2024-01', '2024-06']);
        expect(lineConfig.datasets.length).toBe(2);
        expect(lineConfig.datasets[0].data).toEqual([1000, 1150]);
        expect(lineConfig.datasets[1].data).toEqual([950, 1100]);
    });
});
