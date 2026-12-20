using Finshark.DTOs.accounts;
using Finshark.Interfaces;
using Finshark.Services;
using Microsoft.AspNetCore.Mvc;

namespace Finshark.Controllers;

[ApiController]
public sealed class FmpController(IFMPService service) : ControllerBase
{
    private static readonly Dictionary<string, FinancialResource> Resources = new(StringComparer.OrdinalIgnoreCase)
    {
        ["search"] = FinancialResource.Search, ["searchcompany"] = FinancialResource.Search,
        ["profile"] = FinancialResource.Profile,
        ["key-metrics"] = FinancialResource.KeyMetrics, ["getkeymetrics"] = FinancialResource.KeyMetrics,
        ["getfmp"] = FinancialResource.KeyMetrics,
        ["income-statement"] = FinancialResource.IncomeStatement, ["incomestatement"] = FinancialResource.IncomeStatement,
        ["balance-sheet"] = FinancialResource.BalanceSheet, ["balancesheetstatement"] = FinancialResource.BalanceSheet,
        ["cash-flow"] = FinancialResource.CashFlow, ["cashflowstatement"] = FinancialResource.CashFlow,
        ["peers"] = FinancialResource.Peers, ["stockpeers"] = FinancialResource.Peers,
        ["sec-company"] = FinancialResource.SecCompany, ["secfilings"] = FinancialResource.SecCompany,
        ["price-history"] = FinancialResource.PriceHistory, ["historicalpricefull"] = FinancialResource.PriceHistory,
        ["dividends"] = FinancialResource.Dividends
    };

    [HttpGet("/api/financial/source")]
    public IActionResult Source() => Ok(new { mode = service.Mode });

    [HttpGet("/api/financial/{resource}")]
    public Task<IActionResult> Get(string resource, [FromQuery] string? symbol, [FromQuery] string? query,
        CancellationToken cancellationToken) => Fetch(resource, query ?? symbol, cancellationToken);

    // Keep existing POST routes available to existing clients. Fixture locations are selected by the server.
    [HttpPost("/api/fmp/{resource}")]
    public Task<IActionResult> Legacy(string resource, [FromBody] FmpDto body, CancellationToken cancellationToken)
        => Fetch(resource, body.Symbol, cancellationToken);

    private async Task<IActionResult> Fetch(string resource, string? query, CancellationToken cancellationToken)
    {
        if (!Resources.TryGetValue(resource, out var kind)) return NotFound();
        if (string.IsNullOrWhiteSpace(query) || query.Length > 100) return BadRequest(new { message = "A query or symbol is required." });
        try
        {
            return Ok(await service.GetDataAsync(kind, query, cancellationToken));
        }
        catch (FinancialDataException error)
        {
            return StatusCode(error.StatusCode, new { message = error.Message });
        }
    }
}
