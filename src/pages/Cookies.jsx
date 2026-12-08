import Layout from "../components/Layout.jsx";
import { site } from "../site.js";

export default function Cookies() {
  return (
    <Layout title="Cookies | Retro Shawarma" description="Cookies på Retro Shawarmas hjemmeside.">
      <article className="prose" id="indhold">
        <h1>Cookies</h1>
        <p>Selve siden sætter ingen cookies. Vi bruger hverken statistik eller reklamer.</p>
        <p>Kortet under Find os kommer fra OpenStreetMap. Selve kortet sætter ikke cookies på denne side. Knappen til rutevejledning åbner Google Maps i en ny fane.</p>
        <p>Spørgsmål kan sendes til <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
      </article>
    </Layout>
  );
}
