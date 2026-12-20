using Finshark.Interfaces;
using Newtonsoft.Json.Linq;

namespace Finshark.Services;

public sealed class LiveFinancialDataSource(HttpClient client, IConfiguration configuration) : IFinancialDataSource
{
    private static readonly IReadOnlyDictionary<FinancialResource, string> Endpoints =
        new Dictionary<FinancialResource, string>
        {
            [FinancialResource.Profile] = "profile",
            [FinancialResource.KeyMetrics] = "key-metrics",
            [FinancialResource.IncomeStatement] = "income-statement",
            [FinancialResource.BalanceSheet] = "balance-sheet-statement",
            [FinancialResource.CashFlow] = "cash-flow-statement",
            [FinancialResource.Peers] = "stock-peers",
            [FinancialResource.SecCompany] = "sec-filings-company-search/symbol",
            [FinancialResource.PriceHistory] = "historical-price-eod/full",
            [FinancialResource.Dividends] = "dividends"
        };

    public async Task<JArray> GetDataAsync(FinancialResource resource, string query, CancellationToken cancellationToken)
    {
        var key = configuration["FMPKey"];
        if (string.IsNullOrWhiteSpace(key))
            throw new FinancialDataException("Live financial data is not configured.", 503);

        async Task<JArray> Fetch(string endpoint, string parameter)
        {
            var address = $"https://financialmodelingprep.com/stable/{endpoint}?{parameter}={Uri.EscapeDataString(query)}&apikey={Uri.EscapeDataString(key)}";
            try
            {
                using var response = await client.GetAsync(address, cancellationToken);
                if (!response.IsSuccessStatusCode)
                    throw new FinancialDataException($"Financial data provider returned HTTP {(int)response.StatusCode}.",
                        (int)response.StatusCode == 429 ? 429 : 502);
                var token = JToken.Parse(await response.Content.ReadAsStringAsync(cancellationToken));
                if (token is JArray array) return array;
                if (token is JObject obj)
                {
                    if (obj["historical"] is JArray historical) return historical;
                    if (obj["data"] is JArray data) return data;
                }
                throw new FinancialDataException("Financial data provider returned an unexpected response.");
            }
            catch (HttpRequestException)
            {
                throw new FinancialDataException("Financial data provider is unavailable.");
            }
            catch (Newtonsoft.Json.JsonException)
            {
                throw new FinancialDataException("Financial data provider returned an invalid response.");
            }
            catch (OperationCanceledException) when (!cancellationToken.IsCancellationRequested)
            {
                throw new FinancialDataException("Financial data provider timed out.", 504);
            }
        }

        if (resource == FinancialResource.Search)
        {
            var results = await Task.WhenAll(Fetch("search-symbol", "query"), Fetch("search-name", "query"));
            return new JArray(results.SelectMany(array => array)
                .GroupBy(row => row.Value<string>("symbol"), StringComparer.OrdinalIgnoreCase)
                .Select(group => group.First()).Take(50));
        }

        var rows = await Fetch(Endpoints[resource], "symbol");
        if (resource == FinancialResource.Peers && rows.FirstOrDefault() is JObject peer &&
            peer["peersList"] is JArray symbols)
            return new JArray(symbols.Select(symbol => new JObject { ["symbol"] = symbol.DeepClone() }));
        return rows;
    }
}
