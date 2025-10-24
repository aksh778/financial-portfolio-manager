import { createReducer, on } from '@ngrx/store';
import { loadDashboard, loadDashboardSuccess, loadDashboardFailure } from './dashboard.action';
import { IDashboardData } from '../../models/dashboard.model';

export interface DashboardState {
    data: IDashboardData | null;
    loading: boolean;
    error: string | null;
}

export const initialState: DashboardState = {
    data: null,
    loading: false,
    error: null,
};

export const dashboardReducer = createReducer(
    initialState,
    on(loadDashboard, (state) => ({ ...state, loading: true })),
    on(loadDashboardSuccess, (state, { data }) => ({ ...state, loading: false, data })),
    on(loadDashboardFailure, (state, { error }) => ({ ...state, loading: false, error }))
);
