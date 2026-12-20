import { FormEvent } from "react";
import { CompanySearch } from "../../company";
import Card from "../Card/Card";

interface Props {
  searchResults: CompanySearch[];
  search: string | undefined;
  onPortfolioCreate: (e: FormEvent<HTMLFormElement>) => void;
}

const CardList = ({ searchResults = [], onPortfolioCreate }: Props) => {
  if (!searchResults.length) return null;
  return (
    <section className="results-section">
      <h2 className="section-title">Search results</h2>
      <div className="result-list">
        {searchResults.map((result) => (
          <Card id={result.symbol} key={result.symbol} searchResult={result} onPortfolioCreate={onPortfolioCreate} />
        ))}
      </div>
    </section>
  );
};
export default CardList;
