import { FormEvent } from "react";

interface Props {
  onPortfolioDelete: (e: FormEvent<HTMLFormElement>) => void;
  portfolioValue: string;
}

const DeletePortfolio = ({ onPortfolioDelete, portfolioValue }: Props) => {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete portfolio: ${portfolioValue}?`
    );

    if (!confirmDelete) {
      e.preventDefault(); // Stop the form from submitting
      return;
    }

    onPortfolioDelete(e); // Proceed if confirmed
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="hidden" value={portfolioValue} name="portfolioValue" />
        <button
          type="submit"
          className="remove-action"
        >
          Remove from portfolio
        </button>
      </form>
    </div>
  );
};

export default DeletePortfolio;
