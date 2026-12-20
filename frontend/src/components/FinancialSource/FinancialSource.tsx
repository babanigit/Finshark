import { useEffect, useState } from "react";
import { getFinancialSource } from "../../api";

const FinancialSource = () => {
  const [mode, setMode] = useState("");
  useEffect(() => {
    let current = true;
    getFinancialSource().then(result => { if (current) setMode(result.mode); }).catch(() => {});
    return () => { current = false; };
  }, []);
  if (!mode) return null;
  return <span className="source-badge">{mode.toLowerCase() === "static" ? "Sample data" : mode.toLowerCase() === "live" ? "Live FMP" : mode}</span>;
};
export default FinancialSource;
