import { useOutletContext } from "react-router-dom";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { getHistoricalDividend } from "../../api";
import { useFinancialData } from "../../Helpers/useFinancialData";
import Spinner from "../Spinners/Spinner";

const HistoricalDividend = () => {
  const ticker = useOutletContext<string>();
  const { data, error } = useFinancialData(getHistoricalDividend, ticker);
  if (error) return <p className="panel empty-state" role="alert">{error}</p>;
  if (!data) return <Spinner />;
  if (!data.length) return <p className="panel empty-state">No dividend history available for this company.</p>;
  const points = [...data].filter(row => Number.isFinite(row.dividend))
    .sort((a, b) => a.date.localeCompare(b.date));
  return (
    <div className="panel chart-panel">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={points} margin={{ top: 15, right: 15, left: 0, bottom: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#aab8c3" />
          <XAxis dataKey="date" tick={{ fontSize: 11 }} minTickGap={30} />
          <YAxis tick={{ fontSize: 11 }} width={55} />
          <Tooltip formatter={(value: number) => `$${value.toFixed(2)}`} />
          <Area dataKey="dividend" name="Dividend per share" stroke="#087e80" fill="#19a99f" fillOpacity={0.2} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
export default HistoricalDividend;
