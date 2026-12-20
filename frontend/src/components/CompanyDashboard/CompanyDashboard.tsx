import { ReactNode } from "react";
import { Outlet, useLocation } from "react-router-dom";

interface Props { children: ReactNode; ticker: string }

const titles: Record<string, string> = {
  "company-profile": "Key metrics",
  "income-statement": "Income statement",
  "balance-sheet": "Balance sheet",
  "cashflow-statement": "Cash flow statement",
  "historical-dividend": "Historical dividends",
};

const CompanyDashboard = ({ children, ticker }: Props) => {
  const { pathname } = useLocation();
  const title = titles[pathname.split("/").filter(Boolean).pop() ?? ""];
  return (
  <main className="company-content">
    {children}
    <section className="company-outlet">
      {title && <h2 className="section-title">{title}</h2>}
      <Outlet context={ticker} />
    </section>
  </main>
  );
};
export default CompanyDashboard;
