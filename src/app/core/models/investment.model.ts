export interface IInvestment {
    assetType: 'Equity' | 'Debt' | 'Gold' | 'Cash';
    quantity: number;
    purchasePrice: number;
    purchaseDate: string;
}