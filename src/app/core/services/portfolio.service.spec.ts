import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { PortfolioService } from './portfolio.service';
import { IDashboardData } from '../models/dashboard.model';

describe('PortfolioService', () => {
    let service: PortfolioService;
    let httpMock: HttpTestingController;

    const mockDashboardData: IDashboardData = {
        assetAllocation: [
            { category: 'Equity', value: 50 },
            { category: 'Debt', value: 30 },
            { category: 'Gold', value: 10 },
            { category: 'Cash', value: 10 },
        ],
        marketTrends: [
            { date: '2024-01', indexValue: 1000, benchmarkValue: 950 },
            { date: '2024-03', indexValue: 1050, benchmarkValue: 1000 },
            { date: '2024-06', indexValue: 1100, benchmarkValue: 1080 },
        ],
        performanceMetrics: {
            totalValue: 2500000,
            totalGain: 250000,
            returnPercent: 11.1,
        },
    };

    beforeEach(() => {
        TestBed.configureTestingModule({
            imports: [HttpClientTestingModule],
            providers: [PortfolioService],
        });

        service = TestBed.inject(PortfolioService);
        httpMock = TestBed.inject(HttpTestingController);
    });

    afterEach(() => {
        httpMock.verify();
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    it('should fetch dashboard data', () => {
        service.getDashboardData().subscribe((data) => {
            expect(data).toEqual(mockDashboardData);
        });

        const req = httpMock.expectOne('/dashboard');
        expect(req.request.method).toBe('GET');

        req.flush(mockDashboardData);
    });

    it('should handle HTTP error', () => {
        const errorMsg = 'Failed to load dashboard';

        service.getDashboardData().subscribe({
            next: () => fail('Should have failed with 500 error'),
            error: (error) => {
                expect(error.status).toBe(500);
            },
        });

        const req = httpMock.expectOne('/dashboard');
        req.flush(errorMsg, { status: 500, statusText: 'Server Error' });
    });
});
