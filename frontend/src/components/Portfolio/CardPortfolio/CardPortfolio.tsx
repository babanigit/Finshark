import { FormEvent } from "react";
import { Link } from "react-router-dom";
import { PortfolioGet } from "../../../Models/Portfolio";
import DeletePortfolio from "../DeletePortfolio/DeletePortfolio";

interface Props {
  portfolioValue: PortfolioGet;
  onPortfolioDelete: (e: FormEvent<HTMLFormElement>) => void;
}
const CardPortfolio = ({ portfolioValue, onPortfolioDelete }: Props) => (
  <article className="portfolio-card panel">
    <div>
      <span className="ticker-badge">{portfolioValue.symbol}</span>
      <Link to={`/company/${portfolioValue.symbol}/company-profile`} className="result-name portfolio-name">{portfolioValue.companyName}</Link>
      <p className="muted">{portfolioValue.industry}</p>
    </div>
    <dl className="portfolio-values">
      <div><dt>Market cap</dt><dd>${portfolioValue.marketCap.toLocaleString()}</dd></div>
      <div><dt>Purchase price</dt><dd>${portfolioValue.purchase.toFixed(2)}</dd></div>
    </dl>
    <DeletePortfolio portfolioValue={portfolioValue.symbol} onPortfolioDelete={onPortfolioDelete} />
  </article>
);
export default CardPortfolio;
