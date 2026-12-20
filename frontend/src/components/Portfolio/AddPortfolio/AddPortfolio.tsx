import { FormEvent } from "react";

interface Props {
  onPortfolioCreate: (e: FormEvent<HTMLFormElement>) => void;
  symbol: string;
}
const AddPortfolio = ({ onPortfolioCreate, symbol }: Props) => (
  <form onSubmit={onPortfolioCreate}>
    <input type="hidden" value={symbol} readOnly />
    <button type="submit" className="secondary-action">Add to portfolio</button>
  </form>
);
export default AddPortfolio;
