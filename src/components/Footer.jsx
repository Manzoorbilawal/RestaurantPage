import { Link } from "react-router-dom";
import { formatHoursLine, openingHours } from "../hours.js";
import { site } from "../site.js";

export default function Footer() {
  return (
    <footer className="footer_section">
      <div className="container">
        <div className="row">
          <div className="col-md-4 footer-col">
            <div className="footer_contact">
              <h4>Kontakt os</h4>
              <div className="contact_link_box">
                <a href={site.directionsUrl} target="_blank" rel="noopener">
                  <i className="fa fa-map-marker" aria-hidden="true"></i>
                  <span>{site.address[0]}, {site.address[1]}</span>
                </a>
                <a href={site.phoneHref}>
                  <i className="fa fa-phone" aria-hidden="true"></i>
                  <span>Ring {site.phone}</span>
                </a>
                <a href={`mailto:${site.email}`}>
                  <i className="fa fa-envelope" aria-hidden="true"></i>
                  <span>{site.email}</span>
                </a>
              </div>
            </div>
          </div>
          <div className="col-md-4 footer-col">
            <div className="footer_detail">
              <Link to="/" className="footer-logo">{site.footerName}</Link>
              <p>CVR {site.cvr}</p>
              <p>Shawarma, pizza og grill på Vestergade i Vejle. Takeaway og levering.</p>
              <p>Allergener: Spørg os ved bestilling</p>
              <p className="footer-legal">
                <Link to="/privatliv">Privatlivspolitik</Link>
                {" · "}
                <Link to="/cookies">Cookiepolitik</Link>
                {" · "}
                <Link to="/handelsbetingelser">Handelsbetingelser</Link>
              </p>
            </div>
          </div>
          <div className="col-md-4 footer-col">
            <h4>Åbningstider</h4>
            {openingHours.map((row) => (
              <p key={row.label}>{formatHoursLine(row)}</p>
            ))}
          </div>
        </div>
        <div className="footer-info">
          <p>© {new Date().getFullYear()} <a href="https://mymenu.dk">mymenu.dk</a>. Alle rettigheder forbeholdes.</p>
          <a className="kontrol" href="https://www.findsmiley.dk" target="_blank" rel="noopener">
            <img src="/images/kontrol.gif" alt="Se kontrolrapport" />
          </a>
        </div>
      </div>
    </footer>
  );
}
