using Finshark.Interfaces;
using Newtonsoft.Json.Linq;

namespace Finshark.Services;

public sealed class StaticFinancialDataSource(IWebHostEnvironment environment) : IFinancialDataSource
{
    private static readonly IReadOnlyDictionary<FinancialResource, string> Files =
        new Dictionary<FinancialResource, string>
        {
            [FinancialResource.Search] = "search_data.json",
            [FinancialResource.Profile] = "profile.json",
            [FinancialResource.KeyMetrics] = "key_metrics.json",
            [FinancialResource.IncomeStatement] = "income_statement.json",
            [FinancialResource.BalanceSheet] = "balance_sheet_statement.json",
            [FinancialResource.CashFlow] = "cash_flow_statement.json",
            [FinancialResource.Peers] = "stock_peer.json",
            [FinancialResource.SecCompany] = "sec_filings.json",
            [FinancialResource.PriceHistory] = "historicalDivident.json",
            [FinancialResource.Dividends] = "dividends.json"
        };

    public async Task<JArray> GetDataAsync(FinancialResource resource, string query, CancellationToken cancellationToken)
    {
        var path = Path.Combine(environment.ContentRootPath, "jsons", Files[resource]);
        if (!File.Exists(path)) throw new FinancialDataException("Static data file is unavailable.", 503);
        var json = JToken.Parse(await File.ReadAllTextAsync(path, cancellationToken));
        var rows = json as JArray ?? json["data"] as JArray ?? new JArray();
        if (resource == FinancialResource.Search)
            return new JArray(rows.Where(row =>
                (row.Value<string>("symbol") ?? "").Contains(query, StringComparison.OrdinalIgnoreCase) ||
                (row.Value<string>("name") ?? "").Contains(query, StringComparison.OrdinalIgnoreCase)));

        // The bundled peer snapshot belongs to AAPL and contains peer symbols.
        if (resource == FinancialResource.Peers)
            return query.Equals("AAPL", StringComparison.OrdinalIgnoreCase) ? rows : new JArray();

        return new JArray(rows.Where(row =>
            string.Equals(row.Value<string>("symbol"), query, StringComparison.OrdinalIgnoreCase)));
    }
}
