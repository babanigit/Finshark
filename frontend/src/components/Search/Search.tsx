import { ChangeEvent, SyntheticEvent } from "react";
import FinancialSource from "../FinancialSource/FinancialSource";
import { MdSearch } from "react-icons/md";

interface Props {
  onSearchSubmit: (e: SyntheticEvent) => void;
  search: string | undefined;
  handleSearchChange: (e: ChangeEvent<HTMLInputElement>) => void;
}

const Search = ({ onSearchSubmit, search, handleSearchChange }: Props) => (
  <section className="search-intro panel">
    <div className="source-heading"><span className="eyebrow">RESEARCH WORKSPACE</span><FinancialSource /></div>
    <h1 className="page-heading">Find a company</h1>
    <p className="muted">Search by company name or ticker to explore financials and manage your portfolio.</p>
    <form className="search-form" onSubmit={onSearchSubmit}>
      <label className="sr-only" htmlFor="search-input">Company name or ticker</label>
      <input id="search-input" placeholder="Company name or ticker" value={search ?? ""} onChange={handleSearchChange} />
      <button type="submit" className="primary-action" disabled={!search?.trim()}><MdSearch size={20} /> Search</button>
    </form>
  </section>
);
export default Search;
