using Finshark.Models;
using Newtonsoft.Json.Linq;

namespace Finshark.Interfaces;

public enum FinancialResource
{
    Search, Profile, KeyMetrics, IncomeStatement, BalanceSheet, CashFlow,
    Peers, SecCompany, PriceHistory, Dividends
}

public interface IFMPService
{
    string Mode { get; }
    Task<JArray> GetDataAsync(FinancialResource resource, string query, CancellationToken cancellationToken = default);
    Task<Stock?> FindStockBySymbolAsync(string symbol);
}

public interface IFinancialDataSource
{
    Task<JArray> GetDataAsync(FinancialResource resource, string query, CancellationToken cancellationToken);
}
