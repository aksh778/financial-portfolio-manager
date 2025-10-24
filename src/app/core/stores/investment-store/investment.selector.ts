import { createFeatureSelector, createSelector } from '@ngrx/store';
import { InvestmentState } from './investment.reducer';

export const selectInvestmentState =
    createFeatureSelector<InvestmentState>('investments');

export const selectAllInvestments = createSelector(
    selectInvestmentState,
    (state) => state.investments
);
