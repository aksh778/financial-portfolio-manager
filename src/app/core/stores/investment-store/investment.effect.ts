import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { switchMap, delay } from 'rxjs/operators';
import { loadInvestments, loadInvestmentsSuccess } from './investment.action';
import { IInvestment } from '../../models/investment.model';

@Injectable()
export class InvestmentEffects {
    private actions$ = inject(Actions);

    loadInvestments$ = createEffect(() =>
        this.actions$.pipe(
            ofType(loadInvestments),
            switchMap(() => {
                const mockData: IInvestment[] = [];
                return of(loadInvestmentsSuccess({ investments: mockData })).pipe(delay(500));
            })
        )
    );
}
