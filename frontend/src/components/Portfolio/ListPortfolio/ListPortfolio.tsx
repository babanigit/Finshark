import { FormEvent } from "react";
import CardPortfolio from "../CardPortfolio/CardPortfolio";
import { PortfolioGet } from "../../../Models/Portfolio";

interface Props {
  portfolioValues: PortfolioGet[];
  onPortfolioDelete: (e: FormEvent<HTMLFormElement>) => void;
}

const ListPortfolio = ({ portfolioValues = [], onPortfolioDelete }: Props) => (
  <section className="portfolio-section" id="portfolio">
    <h2 className="section-title">My portfolio</h2>
    {portfolioValues.length ? (
      <div className="portfolio-grid">
        {portfolioValues.map((value) => (
          <CardPortfolio key={value.id} portfolioValue={value} onPortfolioDelete={onPortfolioDelete} />
        ))}
      </div>
    ) : <div className="panel empty-state">Your portfolio is empty. Search for a company to add it.</div>}
  </section>
);
export default ListPortfolio;
