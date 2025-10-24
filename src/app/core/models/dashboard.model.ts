export interface IAssetAllocation {
    category: string;
    value: number;
}

export interface IMarketTrend {
    date: string;
    indexValue: number;
    benchmarkValue: number
}

export interface IPerformanceMetrics {
    totalValue: number;
    totalGain: number;
    returnPercent: number;
}

export interface IDashboardData {
    assetAllocation: IAssetAllocation[];
    marketTrends: IMarketTrend[];
    performanceMetrics: IPerformanceMetrics;
}
