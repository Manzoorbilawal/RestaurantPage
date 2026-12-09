import { NavLink } from "react-router-dom";
import { site } from "../site.js";

export default function Footer() {
  return (
    <footer>
      <div>
        <p>
          <b>{site.name}</b><br />
          {site.address[0]}<br />
          {site.address[1]}
          {site.cvr ? <><br />CVR {site.cvr}</> : null}
        </p>
      </div>
      <div>
        <NavLink to="/privatliv">Privatlivspolitik</NavLink><br />
        <NavLink to="/cookies">Cookiepolitik</NavLink><br />
        <NavLink to="/handelsbetingelser">Handelsbetingelser</NavLink>
      </div>
      <div>
        <p>© 2026 <a href="https://mymenu.dk">mymenu.dk</a>. Alle rettigheder forbeholdes.</p>
        <a className="kontrol" href="https://www.findsmiley.dk" target="_blank" rel="noopener">
          <img src="/images/kontrol.gif" alt="Se kontrol rapport" />
        </a>
      </div>
    </footer>
  );
}
