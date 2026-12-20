import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { FaHome, FaTable, FaMoneyBill } from "react-icons/fa";
import { FaTableCells } from "react-icons/fa6";
import { SlGraph } from "react-icons/sl";

const sections = [
  { path: "company-profile", label: "Company profile", Icon: FaHome },
  { path: "income-statement", label: "Income statement", Icon: FaTable },
  { path: "balance-sheet", label: "Balance sheet", Icon: FaTableCells },
  { path: "cashflow-statement", label: "Cash flow", Icon: FaMoneyBill },
  { path: "historical-dividend", label: "Dividends", Icon: SlGraph },
];

const Sidebar = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const current = pathname.split("/").filter(Boolean).pop() ?? "company-profile";
  return (
  <nav className="company-sidebar panel" aria-label="Company sections">
    <label className="mobile-section-picker">
      <span>Company section</span>
      <select value={sections.some(section => section.path === current) ? current : "company-profile"}
        onChange={event => navigate(event.target.value)}>
        {sections.map(({ path, label }) => <option key={path} value={path}>{label}</option>)}
      </select>
    </label>
    <div className="sidebar-heading">Company sections</div>
    <div className="sidebar-links">
      {sections.map(({ path, label, Icon }) => (
        <NavLink key={path} to={path} className={({ isActive }) => `section-link${isActive ? " active" : ""}`}>
          <Icon size={17} aria-hidden="true" /> <span>{label}</span>
        </NavLink>
      ))}
    </div>
  </nav>
  );
};
export default Sidebar;
