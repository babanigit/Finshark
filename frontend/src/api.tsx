import {
  CompanyBalanceSheet, CompanyCashFlow, CompanyCompData, CompanyIncomeStatement,
  CompanyKeyMetrics, CompanyProfile2, CompanySearch, CompanyTenK,
} from "./company";
import { HistoricalPriceEntry } from "./Models/Historic_Divident";

export interface DividendEntry {
  symbol: string;
  date: string;
  dividend: number;
}

const configuredBase = (import.meta.env.VITE_BACKEND_API_URL || "").replace(/\/+$/, "");
const apiBase = configuredBase.replace(/\/api$/, "");

async function financialData<T>(resource: string, query: string, search = false): Promise<{ data: T[] }> {
  const params = new URLSearchParams({ [search ? "query" : "symbol"]: query });
  const response = await fetch(`${apiBase}/api/financial/${resource}?${params}`);
  if (!response.ok) {
    throw new Error(response.status === 429
      ? "Financial data request limit reached. Please try again later."
      : "Unable to load financial data. Please try again.");
  }
  return { data: await response.json() as T[] };
}

export const searchCompanies = (query: string) => financialData<CompanySearch>("search", query, true);
export const getCompanyProfile = (symbol: string) => financialData<CompanyProfile2>("profile", symbol);
export const getKeyMetrics = (symbol: string) => financialData<CompanyKeyMetrics>("key-metrics", symbol);
export const getIncomeStatement = (symbol: string) => financialData<CompanyIncomeStatement>("income-statement", symbol);
export const getBalanceSheet = (symbol: string) => financialData<CompanyBalanceSheet>("balance-sheet", symbol);
export const getCashFlow = (symbol: string) => financialData<CompanyCashFlow>("cash-flow", symbol);
export const getCompData = (symbol: string) => financialData<CompanyCompData>("peers", symbol);
export const getTenK = (symbol: string) => financialData<CompanyTenK>("sec-company", symbol);
export const getHistoricalPrice = (symbol: string) => financialData<HistoricalPriceEntry>("price-history", symbol);
export const getHistoricalDividend = (symbol: string) => financialData<DividendEntry>("dividends", symbol);

export async function getFinancialSource(): Promise<{ mode: string }> {
  const response = await fetch(`${apiBase}/api/financial/source`);
  if (!response.ok) throw new Error("Data source unavailable.");
  return response.json();
}
