import {
    HttpEvent,
    HttpHandlerFn,
    HttpRequest,
    HttpResponse,
} from '@angular/common/http';
import { Observable, of, delay } from 'rxjs';
import { IDashboardData } from '../models/dashboard.model';

export function mockApiInterceptor(
    req: HttpRequest<any>,
    next: HttpHandlerFn
): Observable<HttpEvent<any>> {
    console.log('req', req);
    if (req.url === '/dashboard') {
        const mockData: IDashboardData = {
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
                { date: '2024-09', indexValue: 1200, benchmarkValue: 1150 },
                { date: '2025-01', indexValue: 1300, benchmarkValue: 1250 },
            ],
            performanceMetrics: {
                totalValue: 2500000,
                totalGain: 250000,
                returnPercent: 11.1,
            },
        };
        return of(new HttpResponse({ status: 200, body: mockData })).pipe(delay(800));
    }
    return next(req);
}
