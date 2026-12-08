import { Link, NavLink } from "react-router-dom";
import { bookingLabel, site } from "../site.js";

export default function Nav() {
  return (
    <nav>
      <Link className="brand" to="/">Retro Shawarma</Link>
      <div className="nav-links">
        <Link to={{ pathname: "/", hash: "om-os" }}>Om os</Link>
        <Link to={{ pathname: "/", hash: "galleri" }}>Galleri</Link>
        <Link to={{ pathname: "/", hash: "find-os" }}>Find os</Link>
        <NavLink to="/arrangement">{bookingLabel}</NavLink>
        <a className="btn btn-fill" href={site.orderUrl}>Bestil mad</a>
      </div>
    </nav>
  );
}
