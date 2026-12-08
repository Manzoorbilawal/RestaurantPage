import Layout from "../components/Layout.jsx";
import { site } from "../site.js";

export default function Privacy() {
  return (
    <Layout title="Privatlivspolitik | Retro Shawarma" description="Privatlivspolitik for Retro Shawarma, Vestergade 33C, 7100 Vejle.">
      <article className="prose" id="indhold">
        <h1>Privatlivspolitik</h1>
        <p>Retro Shawarma, Vestergade 33C, 7100 Vejle, er ansvarlig for de oplysninger, du selv skriver til os.</p>
        <p>
          I formularen beder vi om navn, telefon og e-mail, så vi kan {site.tableBooking ? "bekræfte et bord eller svare på et arrangement" : "svare på et arrangement"}. Ved levering beder vi også om adresse. Firma og CVR er frivilligt.
        </p>
        <p>
          Når du trykker send, bliver formularen sendt som e-mail til <a href={`mailto:${site.email}`}>{site.email}</a>. Emnet fortæller, om det er {site.tableBooking ? "en bordbestilling eller et arrangement" : "et arrangement"}, og mailen indeholder de felter, du har udfyldt. Vi bruger oplysningerne kun til at svare på henvendelsen.
        </p>
        <p>Vil du have noget rettet eller slettet, så skriv til <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
      </article>
    </Layout>
  );
}
