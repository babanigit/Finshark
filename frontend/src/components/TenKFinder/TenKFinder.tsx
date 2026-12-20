import { useFinancialData } from "../../Helpers/useFinancialData";
import { getTenK } from "../../api";
import TenKFinderItem from "./TenKFinderItem/TenKFinderItem";
import Spinner from "../Spinners/Spinner";

type Props = { ticker: string };

const TenKFinder = ({ ticker }: Props) => {
  const { data, error } = useFinancialData(getTenK, ticker);
  if (error) return <p role="alert">{error}</p>;
  if (!data) return <Spinner />;
  return <div className="peer-links">{data.slice(0, 5).map(item =>
    <TenKFinderItem key={item.symbol} tenK={item} />)}</div>;
};
export default TenKFinder;
