import { FormEvent } from "react";
import { Link } from "react-router-dom";
import { CompanySearch } from "../../company";
import AddPortfolio from "../Portfolio/AddPortfolio/AddPortfolio";

interface Props {
  id: string;
  searchResult: CompanySearch;
  onPortfolioCreate: (e: FormEvent<HTMLFormElement>) => void;
}

const Card = ({ id, searchResult, onPortfolioCreate }: Props) => (
  <article className="result-card panel" id={id}>
    <div className="result-info">
      <Link to={`/company/${searchResult.symbol}/company-profile`} className="result-name">{searchResult.name}</Link>
      <div className="result-meta">
        <span className="ticker-badge">{searchResult.symbol}</span>
        <span>{[searchResult.exchangeShortName, searchResult.stockExchange, searchResult.currency].filter(Boolean).join(" · ")}</span>
      </div>
    </div>
    <AddPortfolio onPortfolioCreate={onPortfolioCreate} symbol={searchResult.symbol} />
  </article>
);
export default Card;
