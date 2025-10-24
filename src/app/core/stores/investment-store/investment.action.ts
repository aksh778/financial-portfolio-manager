import { createAction, props } from '@ngrx/store';
import { IInvestment } from '../../models/investment.model';

export const addInvestment = createAction(
    '[Investment] Add Investment',
    props<{ investment: IInvestment }>()
);

export const loadInvestments = createAction('[Investment] Load Investments');

export const loadInvestmentsSuccess = createAction(
    '[Investment] Load Investments Success',
    props<{ investments: IInvestment[] }>()
);
