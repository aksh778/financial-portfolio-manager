import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IDashboardData } from '../models/dashboard.model';

@Injectable({ providedIn: 'root' })
export class PortfolioService {
    constructor(private http: HttpClient) { }

    getDashboardData(): Observable<IDashboardData> {
        return this.http.get<IDashboardData>('/dashboard');
    }
}
