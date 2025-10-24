import { createReducer, on } from '@ngrx/store';
import { IInvestment } from '../../models/investment.model';
import { addInvestment, loadInvestmentsSuccess } from './investment.action';

export interface InvestmentState {
    investments: IInvestment[];
}

export const initialState: InvestmentState = {
    investments: []
};

export const investmentReducer = createReducer(
    initialState,
    on(addInvestment, (state, { investment }) => ({
        ...state,
        investments: [...state.investments, investment]
    })),
    on(loadInvestmentsSuccess, (state, { investments }) => ({
        ...state,
        investments
    }))
);
