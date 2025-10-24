import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { loadDashboard, loadDashboardSuccess, loadDashboardFailure } from './dashboard.action';
import { catchError, map, of, switchMap } from 'rxjs';
import { PortfolioService } from '../../services/portfolio.service';

@Injectable()
export class DashboardEffects {

    private actions$ = inject(Actions);
    private portfolioService = inject(PortfolioService);

    loadDashboard$ = createEffect(() =>
        this.actions$.pipe(
            ofType(loadDashboard),
            switchMap(() =>
                this.portfolioService.getDashboardData().pipe(
                    map((data) => loadDashboardSuccess({ data })),
                    catchError((err) => of(loadDashboardFailure({ error: err.message })))
                )
            )
        )
    );
}
