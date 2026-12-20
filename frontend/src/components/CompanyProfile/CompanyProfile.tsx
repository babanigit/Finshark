import { useFinancialData } from "../../Helpers/useFinancialData";
import { useOutletContext } from "react-router-dom";
import { CompanyKeyMetrics } from "../../company";
import { getKeyMetrics } from "../../api";
import RatioList from "../RatioList/RatioList";
import Spinner from "../Spinners/Spinner";
import {
  formatLargeNonMonetaryNumber,
  formatRatio,
} from "../../Helpers/NumberFormatting";
// import StockComment from "../StockComment/StockComment";
// import StockComment from "../StockComment/StockComment";

const percentage = (value: number) => Number.isFinite(value) ? `${(value * 100).toFixed(2)}%` : "—";

const tableConfig = [
  { label: "Market cap", render: (c: CompanyKeyMetrics) => formatLargeNonMonetaryNumber(c.marketCap), subTitle: "Total market value of outstanding shares." },
  { label: "Enterprise value", render: (c: CompanyKeyMetrics) => formatLargeNonMonetaryNumber(c.enterpriseValue), subTitle: "Value of the business including debt and cash adjustments." },
  { label: "Current ratio", render: (c: CompanyKeyMetrics) => formatRatio(c.currentRatio), subTitle: "Current assets relative to current liabilities." },
  { label: "Return on equity", render: (c: CompanyKeyMetrics) => percentage(c.returnOnEquity) },
  { label: "Return on assets", render: (c: CompanyKeyMetrics) => percentage(c.returnOnAssets) },
  { label: "Free cash flow to equity", render: (c: CompanyKeyMetrics) => formatLargeNonMonetaryNumber(c.freeCashFlowToEquity) },
  { label: "Earnings yield", render: (c: CompanyKeyMetrics) => percentage(c.earningsYield) },
  { label: "Free cash flow yield", render: (c: CompanyKeyMetrics) => percentage(c.freeCashFlowYield) },
  { label: "Capital expenditure / revenue", render: (c: CompanyKeyMetrics) => percentage(c.capexToRevenue) },
  { label: "Graham number", render: (c: CompanyKeyMetrics) => formatRatio(c.grahamNumber) },
];

const CompanyProfile = () => {
  const ticker = useOutletContext<string>();
  const { data, error } = useFinancialData(getKeyMetrics, ticker);
  if (error) return <p className="panel empty-state" role="alert">{error}</p>;
  if (!data) return <Spinner />;
  if (!data.length) return <p className="panel empty-state">No key metrics available.</p>;
  return <RatioList config={tableConfig} data={data[0]} />;
};

export default CompanyProfile;
