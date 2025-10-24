import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { IInvestment } from '../../core/models/investment.model';
import { selectAllInvestments } from '../../core/stores/investment-store/investment.selector';

@Component({
    selector: 'app-reports',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './report.component.html',
    styleUrls: ['./report.component.scss']
})
export class ReportComponent implements OnInit {
    investments$!: Observable<IInvestment[]>

    constructor(private store: Store) { }

    ngOnInit(): void {
        this.investments$ = this.store.select(selectAllInvestments);
    }
}
