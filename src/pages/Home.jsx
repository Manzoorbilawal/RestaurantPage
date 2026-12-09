import { Link } from "react-router-dom";
import Layout from "../components/Layout.jsx";
import { site } from "../site.js";

const reviews = [
  {
    name: "Isabella P",
    text: "Opdagede lige at der var kommet ny burgerbar i Vejle, og det måtte selvfølgelig testes. Jeg blev meget positivt overrasket. Virkelig gode burgere, saftig bøf og sindssygt lækker dressing. Helt klart en af Vejles bedste burgere, og absolut ikke sidste gang jeg bestiller derfra!",
  },
  {
    name: "Michael Slet",
    text: "Klart den bedste burger i byen. Virkelig god kvalitet af råvarer, fantastisk sammensætning af burgeren. 10/10 service.",
  },
  {
    name: "Daniel Panduro",
    text: "God boller, lækker bøf og fyld. Dejligt med en burger der er brugt lidt tid på at lægge sammen.",
  },
];

const bars = [
  ["5", "79%", "23"],
  ["4", "7%", "2"],
  ["3", "3%", "1"],
  ["2", "0%", "0"],
  ["1", "10%", "3"],
];

export default function Home() {
  return (
    <Layout
      title={`${site.name} | Vestergade, Vejle`}
      description="Hos Retro House får du shawarma, pizza og grillmad på Vestergade 33C i Vejle."
    >
      <header className="hero" id="indhold">
        <div className="hero-media">
          <img src="/images/background.jpeg" alt="" />
        </div>
        <h1>God mad.<br />Friske råvarer.<br />Ægte smag.</h1>
        <p>Hos Retro House får du lækker shawarma, sprøde pizzaer og velsmagende grillmad – tilberedt med fokus på gode råvarer og masser af smag.</p>
        <div className="actions">
          <a className="btn btn-fill" href={site.orderUrl}>Bestil mad</a>
          {site.tableBooking && <Link className="btn" to="/arrangement">Bestil bord</Link>}
        </div>
      </header>

      <section className="info" aria-label="Praktisk information">
        <div className="info-lead">
          <p>Uanset om du er på udkig efter en hurtig frokost, aftensmad med familien eller et lækkert måltid efter en lang dag, står vi klar til at servere god mad i hyggelige omgivelser.</p>
          <p>Kig forbi på Vestergade 33C i Vejle, og find din favorit hos os.</p>
        </div>
        <div>
          <h2>Åbningstider</h2>
          <p>Mandag–torsdag: 11–21<br />Fredag–lørdag: 11–23<br />Søndag: 12–21</p>
        </div>
        <div>
          <h2>Besøg os</h2>
          <p>
            {site.address[0]}<br />
            {site.address[1]}<br />
            Tlf. <a href={site.phoneHref}>{site.phone}</a><br />
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </div>
        <div>
          <h2>Godt at vide</h2>
          <p>Takeaway og levering<br />Korttidsparkering i Vestergade<br />Indgang i gadeplan<br />Spørg os om allergener</p>
        </div>
      </section>

      <section className="about" id="om-os">
        <div className="about-inner">
          <h2>Om os</h2>
          <p>Velkommen til Retro House – din lokale restaurant på Vestergade i Vejle.</p>
          <p>Vi serverer et udvalg af populære favoritter inden for shawarma, pizza og grillmad. Vores mål er enkelt: at give dig et godt måltid, hvor smag, kvalitet og god service går hånd i hånd.</p>
          <p>Fra frisklavet shawarma og varme pizzaer til saftige grillretter – hos os er der noget for enhver smag.</p>
          <p>Uanset om du spiser hos os, tager maden med hjem eller bestiller til en særlig anledning, glæder vi os til at byde dig velkommen.</p>
          <p><strong>Retro House – god mad, når sulten melder sig.</strong></p>
        </div>
      </section>

      <section className="gallery" id="galleri" aria-label="Galleri">
        <figure>
          <img src="/images/signatur.png" width="1024" height="640" alt="To shawarmaer skåret over, fyldt med kød, salat, tomat og rødkål" />
          <figcaption>Klassikeren, skåret over</figcaption>
        </figure>
        <figure>
          <img src="/images/lokalet.webp" width="1024" height="768" alt="Siddepladser ved vinduet ud mod Vestergade med høje stole og træborde" />
          <figcaption>Ved vinduet på Vestergade</figcaption>
        </figure>
        <figure>
          <img src="/images/koekken.webp" width="768" height="768" alt="Tre shawarmaspyd med lag af kød i køkkenet" />
          <figcaption>Spyddene bag disken</figcaption>
        </figure>
      </section>

      <section className="reviews" id="anmeldelser" aria-label="Google-anmeldelser">
        <h2>Det siger gæsterne</h2>
        <div className="rating">
          <div>
            <p className="rating-score">4,4</p>
            <p className="stars" aria-label="4,4 ud af 5 stjerner på Google"><span aria-hidden="true">★★★★<span className="star-partial">★</span></span></p>
            <p className="rating-meta">29 anmeldelser på Google</p>
          </div>
          <ul className="bars">
            {bars.map(([score, width, count]) => (
              <li key={score}>
                <span>{score}</span>
                <span className="bar"><span style={{ width }}></span></span>
                <span>{count}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="review-grid">
          {reviews.map((review) => (
            <blockquote className="review-card" key={review.name}>
              <p className="stars" aria-label="5 stjerner">★★★★★</p>
              <p>{review.text}</p>
              <p className="reviewer">{review.name} · Google</p>
            </blockquote>
          ))}
        </div>
        <p className="reviews-more">
          <a className="btn" href={site.mapsUrl} target="_blank" rel="noopener">Se alle på Google</a>
        </p>
      </section>

      <section className="find" id="find-os">
        <div className="map">
          <iframe title={`Kort over ${site.name}, Vestergade 33C, 7100 Vejle`} src={site.mapEmbed} loading="lazy"></iframe>
        </div>
        <div className="find-copy">
          <h2>Find os</h2>
          <p>{site.address[0]}<br />{site.address[1]}</p>
          <a className="btn" href={site.directionsUrl} target="_blank" rel="noopener">Få rutevejledning</a>
          <h2>Arrangement</h2>
          <p>Er I 20 eller flere til fest, firmaaften eller en anden anledning? Udfyld formularen, så kontakter vi jer snart for at høre mere om tidspunkt, antal og hvad I gerne vil bestille.</p>
          <Link className="btn btn-fill" to="/arrangement#arrangement">Send en forespørgsel</Link>
        </div>
      </section>
    </Layout>
  );
}
