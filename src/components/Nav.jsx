import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { site } from "../site.js";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const close = () => setOpen(false);

  return (
    <header className="header_section">
      <div className="container">
        <nav className="navbar navbar-expand-lg custom_nav-container">
          <Link className="navbar-brand" to="/" onClick={close}>
            <img src="/images/logo.png" alt={site.name} />
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            aria-controls="navbarSupportedContent"
            aria-expanded={open}
            aria-label="Åbn menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span></span>
          </button>

          <div className={open ? "collapse navbar-collapse show" : "collapse navbar-collapse"} id="navbarSupportedContent">
            <ul className="navbar-nav mx-auto">
              <li className={pathname === "/" ? "nav-item active" : "nav-item"}>
                <Link className="nav-link" to="/" onClick={close}>Forside</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to={{ pathname: "/", hash: "menu" }} onClick={close}>Menu</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to={{ pathname: "/", hash: "om-os" }} onClick={close}>Om os</Link>
              </li>
              <li className={pathname === "/arrangement" ? "nav-item active" : "nav-item"}>
                <NavLink className="nav-link" to="/arrangement" onClick={close}>Arrangement</NavLink>
              </li>
            </ul>
            <div className="user_option">
              <a href={site.orderUrl} className="order_online">Bestil online</a>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
