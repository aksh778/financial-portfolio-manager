import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReportComponent } from './report.component';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { IInvestment } from '../../core/models/investment.model';
import { selectAllInvestments } from '../../core/stores/investment-store/investment.selector';

describe('ReportComponent', () => {
    let component: ReportComponent;
    let fixture: ComponentFixture<ReportComponent>;
    let store: MockStore;

    const mockInvestments: IInvestment[] = [
        { assetType: 'Equity', quantity: 10, purchasePrice: 5000, purchaseDate: '2025-01-01' },
        { assetType: 'Debt', quantity: 5, purchasePrice: 10000, purchaseDate: '2025-06-01' },
    ];

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [ReportComponent],
            providers: [
                provideMockStore()
            ],
        }).compileComponents();

        store = TestBed.inject(MockStore);
        store.overrideSelector(selectAllInvestments, mockInvestments);

        fixture = TestBed.createComponent(ReportComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create the component', () => {
        expect(component).toBeTruthy();
    });

    it('should select investments$ from store', (done) => {
        component.ngOnInit();
        component.investments$.subscribe((investments) => {
            expect(investments).toEqual(mockInvestments);
            done();
        });
    });
});
