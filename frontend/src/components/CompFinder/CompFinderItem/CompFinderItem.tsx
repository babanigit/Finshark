import { Link } from "react-router-dom";

type Props = {
  ticker: string;
};

const CompFinderItem = ({ ticker }: Props) => {
  return (
    <Link
      to={`/company/${ticker}/company-profile`}
      className="peer-link"
    >
      {ticker}
    </Link>
  );
};

export default CompFinderItem;
