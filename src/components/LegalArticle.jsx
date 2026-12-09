import Layout from "./Layout.jsx";
import { site } from "../site.js";

export function legalSlug(title) {
  return title
    .toLowerCase()
    .replaceAll("æ", "ae")
    .replaceAll("ø", "oe")
    .replaceAll("å", "aa")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function LegalSection({ title, children }) {
  return (
    <section className="legal-block" id={legalSlug(title)}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export function LegalContact() {
  return (
    <address className="legal-address">
      <strong>{site.name}</strong><br />
      {site.address[0]}<br />
      {site.address[1]}, Danmark<br />
      Telefon: <a href={site.phoneHref}>{site.phone}</a><br />
      E-mail: <a href={`mailto:${site.email}`}>{site.email}</a>
    </address>
  );
}

export default function LegalArticle({ title, description, lede, children }) {
  return (
    <Layout light title={`${title} | ${site.name}`} description={description}>
      <article className="legal" id="indhold">
        <h1>{title}</h1>
        <p className="updated">Senest opdateret 9. december 2026</p>
        <p>{lede}</p>
        {children}
      </article>
    </Layout>
  );
}
