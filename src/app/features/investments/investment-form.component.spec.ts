import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { InvestmentFormComponent } from './investment-form.component';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { addInvestment } from '../../core/stores/investment-store/investment.action';

describe('InvestmentFormComponent', () => {
    let component: InvestmentFormComponent;
    let fixture: ComponentFixture<InvestmentFormComponent>;
    let store: MockStore;
    let routerSpy: jasmine.SpyObj<Router>;

    const initialState = {
        investments: {
            list: [],
        },
    };

    beforeEach(async () => {
        routerSpy = jasmine.createSpyObj('Router', ['navigate']);

        await TestBed.configureTestingModule({
            imports: [InvestmentFormComponent, ReactiveFormsModule, FormsModule],
            providers: [
                provideMockStore({ initialState }),
                { provide: Router, useValue: routerSpy }
            ],
        }).compileComponents();

        fixture = TestBed.createComponent(InvestmentFormComponent);
        component = fixture.componentInstance;
        store = TestBed.inject(MockStore);
        fixture.detectChanges();
    });

    it('should create the component', () => {
        expect(component).toBeTruthy();
    });

    it('should initialize form with default values', () => {
        expect(component.investmentForm).toBeTruthy();
        expect(component.investmentForm.value).toEqual({
            assetType: '',
            quantity: null,
            purchasePrice: null,
            purchaseDate: ''
        });
    });

    it('should mark form invalid when empty and submitted', () => {
        component.submitForm();
        expect(component.submitted).toBeTrue();
        expect(component.investmentForm.invalid).toBeTrue();
    });

    it('should set reviewData when form is valid', () => {
        component.investmentForm.setValue({
            assetType: 'Equity',
            quantity: 10,
            purchasePrice: 5000,
            purchaseDate: '2025-01-01'
        });

        component.submitForm();

        expect(component.submitted).toBeTrue();
        expect(component.reviewData).toEqual({
            assetType: 'Equity',
            quantity: 10,
            purchasePrice: 5000,
            purchaseDate: '2025-01-01'
        });
    });

    it('should dispatch addInvestment and navigate on confirmSubmission', () => {
        const dispatchSpy = spyOn(store, 'dispatch');
        const alertSpy = spyOn(window, 'alert');

        component.reviewData = {
            assetType: 'Debt',
            quantity: 5,
            purchasePrice: 10000,
            purchaseDate: '2025-06-01'
        };

        const expectedInvestment = { ...component.reviewData };

        component.confirmSubmission();

        expect(dispatchSpy).toHaveBeenCalledWith(addInvestment({ investment: expectedInvestment }));
        expect(component.investmentForm.value).toEqual({
            assetType: null,
            quantity: null,
            purchasePrice: null,
            purchaseDate: null
        });
        expect(component.submitted).toBeFalse();
        expect(component.reviewData).toBeNull();
        expect(alertSpy).toHaveBeenCalledWith('Investment submitted successfully!');
        expect(routerSpy.navigate).toHaveBeenCalledWith(['/reports']);
    });

    it('should cancel review correctly', () => {
        component.reviewData = { assetType: 'Gold', quantity: 2, purchasePrice: 2000, purchaseDate: '2025-01-01' };
        component.cancelReview();
        expect(component.reviewData).toBeNull();
    });

    it('should access form controls via getter', () => {
        expect(component.form).toEqual(component.investmentForm.controls);
    });
});
