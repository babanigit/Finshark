import { useEffect, useState } from "react";

export function useFinancialData<T>(load: (symbol: string) => Promise<{ data: T[] }>, symbol: string) {
  const [data, setData] = useState<T[]>();
  const [error, setError] = useState("");
  useEffect(() => {
    let current = true;
    setData(undefined);
    setError("");
    load(symbol).then(result => {
      if (current) setData(result.data);
    }).catch((reason: unknown) => {
      if (current) setError(reason instanceof Error ? reason.message : "Unable to load financial data.");
    });
    return () => { current = false; };
  }, [load, symbol]);
  return { data, error };
}
