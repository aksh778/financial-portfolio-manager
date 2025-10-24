import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';

import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { mockApiInterceptor } from './core/interceptors/mock-api.interceptor';
import { provideState, provideStore } from '@ngrx/store';
import { dashboardReducer } from './core/stores/dashboard-store/dashboard.reducer';
import { provideEffects } from '@ngrx/effects';
import { DashboardEffects } from './core/stores/dashboard-store/dashboard.effect';
import { investmentReducer } from './core/stores/investment-store/investment.reducer';
import { InvestmentEffects } from './core/stores/investment-store/investment.effect';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(withInterceptors([mockApiInterceptor])),
    provideStore(),
    provideState('dashboard', dashboardReducer),
    provideState('investments', investmentReducer),
    provideEffects([DashboardEffects, InvestmentEffects]),
    provideAnimations(),
  ]
};
