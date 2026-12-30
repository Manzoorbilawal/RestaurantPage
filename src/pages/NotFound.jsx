import { Link } from "react-router-dom";
import Layout from "../components/Layout.jsx";
import { site } from "../site.js";

export default function NotFound() {
  return (
    <Layout
      sub
      title={`Siden blev ikke fundet | ${site.name}`}
      description={`Siden findes ikke på ${site.name}. Gå til forsiden for menu, åbningstider og bestilling.`}
      robots="noindex,follow"
    >
      <main className="booking-wrap" id="indhold">
        <h1>Siden blev ikke fundet</h1>
        <p className="booking-lead">Den side findes ikke. Gå tilbage til forsiden for menu, åbningstider og bestilling.</p>
        <p>
          <Link className="btn" to="/">Til forsiden</Link>
        </p>
      </main>
    </Layout>
  );
}
