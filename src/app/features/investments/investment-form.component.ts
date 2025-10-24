import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { IInvestment } from '../../core/models/investment.model';
import { Store } from '@ngrx/store';
import { addInvestment } from '../../core/stores/investment-store/investment.action';
import { Router } from '@angular/router';

@Component({
    selector: 'app-investment-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './investment-form.component.html',
    styleUrls: ['./investment-form.component.scss']
})
export class InvestmentFormComponent implements OnInit {
    fb = inject(FormBuilder);
    investmentForm!: FormGroup;

    submitted = false;
    reviewData: IInvestment | null = null;

    assetTypes: string[] = ['Equity', 'Debt', 'Gold', 'Cash'];

    constructor(private store: Store, private router: Router) { }

    ngOnInit() {
        this.investmentForm = this.fb.group({
            assetType: ['', Validators.required],
            quantity: [null, [Validators.required, Validators.min(1)]],
            purchasePrice: [null, [Validators.required, Validators.min(0.01)]],
            purchaseDate: ['', Validators.required]
        });
    }

    submitForm(): void {
        this.submitted = true;

        if (this.investmentForm.valid) {
            this.reviewData = this.investmentForm.value as IInvestment;;
        }
    }

    confirmSubmission(): void {
        if (this.reviewData) {
            this.store.dispatch(addInvestment({ investment: this.reviewData }));
            this.investmentForm.reset();
            this.submitted = false;
            this.reviewData = null;
            alert('Investment submitted successfully!');
            this.router.navigate(['/reports']);
        }
    }

    cancelReview(): void {
        this.reviewData = null;
    }

    get form() {
        return this.investmentForm?.controls;
    }
}
