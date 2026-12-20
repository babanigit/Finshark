using Finshark.Interfaces;
using Finshark.Models;
using Newtonsoft.Json.Linq;

namespace Finshark.Services;

public sealed class FinancialDataException(string message, int statusCode = 502) : Exception(message)
{
    public int StatusCode { get; } = statusCode;
}

public sealed class FMPService(
    IConfiguration configuration,
    StaticFinancialDataSource staticSource,
    LiveFinancialDataSource liveSource) : IFMPService
{
    public string Mode => configuration["FinancialData:Mode"] ?? "Static";

    public Task<JArray> GetDataAsync(FinancialResource resource, string query, CancellationToken cancellationToken = default)
    {
        IFinancialDataSource source = Mode.ToLowerInvariant() switch
        {
            "static" => staticSource,
            "live" => liveSource,
            _ => throw new FinancialDataException("Financial data mode must be Static or Live.", 503)
        };
        return source.GetDataAsync(resource, query.Trim(), cancellationToken);
    }

    public async Task<Stock?> FindStockBySymbolAsync(string symbol)
    {
        var profiles = await GetDataAsync(FinancialResource.Profile, symbol);
        if (profiles.FirstOrDefault() is not JObject profile) return null;
        return new Stock
        {
            Symbol = profile.Value<string>("symbol") ?? symbol,
            CompanyName = profile.Value<string>("companyName") ?? "",
            Purchase = profile.Value<decimal?>("price") ?? 0,
            LastDiv = profile.Value<decimal?>("lastDividend") ?? 0,
            Industry = profile.Value<string>("industry") ?? "",
            MarketCap = profile.Value<long?>("marketCap") ?? 0
        };
    }
}
