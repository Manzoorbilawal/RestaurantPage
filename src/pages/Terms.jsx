import Layout from "../components/Layout.jsx";
import { site } from "../site.js";

export default function Terms() {
  return (
    <Layout title="Handelsbetingelser | Retro Shawarma" description="Handelsbetingelser for Retro Shawarma, Vestergade 33C, 7100 Vejle.">
      <article className="prose" id="indhold">
        <h1>Handelsbetingelser</h1>
        <p>Retro Shawarma, Vestergade 33C, 7100 Vejle. Mad betales ved afhentning eller levering, medmindre vi har aftalt noget andet skriftligt.</p>
        {site.tableBooking && (
          <p>En bordbestilling er en forespørgsel på op til 8 personer. Bordet er først reserveret, når vi har bekræftet det. Er I flere, så brug formularen til arrangement.</p>
        )}
        <p>Arrangementer for 20 eller flere aftales direkte med os. Afhentning sker i restauranten. Levering aftales, når vi kender adressen.</p>
        <p>Spørg os om allergener, før du bestiller. Køkkenet kan ikke love, at en ret er helt fri for spor.</p>
        <p>Kontakt: <a href={site.phoneHref}>{site.phone}</a> eller <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
      </article>
    </Layout>
  );
}
