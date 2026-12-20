import { useEffect, useState } from "react";
import CompFinderItem from "./CompFinderItem/CompFinderItem";
import { CompanyCompData } from "../../company";
import { getCompData } from "../../api";

type Props = { ticker: string };

const CompFinder = ({ ticker }: Props) => {
  const [companies, setCompanies] = useState<CompanyCompData[]>();
  const [error, setError] = useState(false);
  useEffect(() => {
    let current = true;
    setCompanies(undefined);
    setError(false);
    getCompData(ticker).then(value => {
      if (!current) return;
      if (value?.data.length) setCompanies(value.data);
      else setError(true);
    }).catch(() => { if (current) setError(true); });
    return () => { current = false; };
  }, [ticker]);

  return (
    <section className="peer-panel">
      <h2 className="section-title">Peer companies</h2>
      <div className="peer-links">
        {error ? <p className="muted">Peer companies unavailable.</p> :
          companies ? companies.map(item => <CompFinderItem key={item.symbol} ticker={item.symbol} />) :
          <p className="muted">Loading peers...</p>}
      </div>
    </section>
  );
};
export default CompFinder;
