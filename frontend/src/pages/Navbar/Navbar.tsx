import { useContext, useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { CiLight } from "react-icons/ci";
import { MdDarkMode, MdMenu, MdClose } from "react-icons/md";
import logo from "./logo2.png";
import "./Navbar.css";
import { useAuth } from "../../Context/useAuth";
import { ThemeDataType } from "../../assets/theme";
import { SetThemeContext } from "../../App";

interface INavBarProps { theme: ThemeDataType }

const Navbar = ({ theme }: INavBarProps) => {
  const { isLoggedIn, user, logout } = useAuth();
  const setTheme = useContext(SetThemeContext);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <header className="site-header">
      <nav className="page-wrap site-nav" aria-label="Main navigation">
        <Link to="/" className="brand" aria-label="Finshark home">
          <img src={logo} alt="" />
          <span>Finshark</span>
        </Link>
        <div className={`nav-links ${open ? "is-open" : ""}`} id="main-navigation">
          <NavLink to="/search" className="nav-link" onClick={() => setOpen(false)}>Search &amp; portfolio</NavLink>
          {isLoggedIn() ? (
            <>
              <span className="nav-user">Hi, {user?.userName}</span>
              <button className="secondary-action" onClick={() => { logout(); setOpen(false); }}>Log out</button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="nav-link" onClick={() => setOpen(false)}>Log in</NavLink>
              <Link to="/register" className="primary-action" onClick={() => setOpen(false)}>Sign up</Link>
            </>
          )}
        </div>
        <div className="nav-tools">
          <button className="icon-button" aria-label={theme.name === "light" ? "Switch to dark theme" : "Switch to light theme"}
            onClick={() => setTheme(theme.name === "light" ? "dark" : "light")}>
            {theme.name === "light" ? <MdDarkMode size={22} /> : <CiLight size={24} />}
          </button>
          <button className="icon-button menu-toggle" aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>
            {open ? <MdClose size={24} /> : <MdMenu size={24} />}
          </button>
        </div>
      </nav>
    </header>
  );
};
export default Navbar;
