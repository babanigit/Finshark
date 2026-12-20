import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getCompanyProfile } from "../../api";
import Sidebar from "../../components/Sidebar/Sidebar";
import CompanyDashboard from "../../components/CompanyDashboard/CompanyDashboard";
import Tile from "../../components/Tile/Tile";
import Spinner from "../../components/Spinners/Spinner";
import CompFinder from "../../components/CompFinder/CompFinder";
import { CompanyProfile2 } from "../../company";
import "./CompanyPage.css";

const CompanyPage = () => {
  const { ticker } = useParams();
  const [company, setCompany] = useState<CompanyProfile2>();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let current = true;
    setCompany(undefined);
    setLoaded(false);
    getCompanyProfile(ticker!).then((result) => {
      if (current) {
        setCompany(result?.data[0]);
        setLoaded(true);
      }
    }).catch(() => { if (current) setLoaded(true); });
    return () => { current = false; };
  }, [ticker]);

  if (!loaded) return <Spinner />;
  if (!company) return <main className="page-wrap empty-state">Company profile unavailable.</main>;

  return (
    <div className="page-wrap company-layout">
      <Sidebar />
      <CompanyDashboard ticker={ticker!}>
        <header className="company-heading">
          <span className="eyebrow">COMPANY RESEARCH</span>
          <h1 className="page-heading">{company.companyName}</h1>
          <p className="muted">{ticker} · {company.exchange}</p>
        </header>
        <div className="metric-grid">
          <Tile title="Company" subTitle={company.companyName} />
          <Tile title="Price" subTitle={`$${company.price?.toLocaleString() ?? "—"}`} />
          <Tile title="Sector" subTitle={company.sector || "—"} />
        </div>
        <details className="company-description panel">
          <summary>About the company</summary>
          <p>{company.description || "No description available."}</p>
        </details>
        <CompFinder ticker={company.symbol} />
      </CompanyDashboard>
    </div>
  );
};
export default CompanyPage;
