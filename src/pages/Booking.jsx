import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Layout from "../components/Layout.jsx";
import InquiryForm from "../components/InquiryForm.jsx";
import { site } from "../site.js";

function todayISO() {
  const date = new Date();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export default function Booking() {
  const today = todayISO();
  const location = useLocation();
  const [tab, setTab] = useState(() => (window.location.hash === "#arrangement" ? "event" : "table"));
  const [delivery, setDelivery] = useState(false);

  useEffect(() => {
    if (location.hash === "#arrangement") setTab("event");
  }, [location.hash]);
  const showTable = site.tableBooking;
  const eventOpen = !showTable || tab === "event";

  return (
    <Layout
      light
      title={showTable ? "Bestil bord | Retro Shawarma" : "Arrangement | Retro Shawarma"}
      description={
        showTable
          ? "Bestil bord eller send en forespørgsel om arrangement hos Retro Shawarma, Vestergade 33C, 7100 Vejle."
          : "Arrangement for 20 eller flere hos Retro Shawarma, Vestergade 33C, 7100 Vejle."
      }
    >
      <main className="booking-wrap" id="indhold">
        <h1>{showTable ? "Bord og arrangementer" : "Arrangement"}</h1>
        {showTable ? (
          <p className="booking-lead">Et bord til aftenen, eller et arrangement for 20 eller flere. Udfyld formularen, så lander den direkte hos os.</p>
        ) : (
          <p className="booking-lead">Er I 20 eller flere til fest, firmaaften eller en anden anledning, så udfyld formularen her. Vi kontakter jer snart for at høre mere om tidspunkt, antal og hvad I gerne vil bestille.</p>
        )}
        <div className="panel">
          {showTable && (
            <>
              <button className={tab === "table" ? "tab is-on" : "tab"} type="button" onClick={() => setTab("table")}>Bordbestilling</button>
              <button className={tab === "event" ? "tab is-on" : "tab"} type="button" onClick={() => setTab("event")}>Arrangement</button>
            </>
          )}

          {showTable && (
            <div className={tab === "table" ? "p1 is-on" : "p1"}>
              <InquiryForm
                kind="Bordbestilling"
                submitLabel="Send bordbestilling"
                thanksTitle="Tak for bordbestillingen"
                thanksText="Den er sendt til os. Vi vender tilbage på telefon eller mail."
              >
                <h2>Bestil bord</h2>
                <p>Op til 8 personer. Er I 20 eller flere, så vælg Arrangement.</p>
                <label className="field">Navn
                  <input type="text" name="navn" autoComplete="name" required placeholder="Maria Jensen" />
                </label>
                <label className="field">Telefon
                  <input type="tel" name="telefon" autoComplete="tel" required placeholder="12 34 56 78" />
                </label>
                <label className="field">E-mail
                  <input type="email" name="email" autoComplete="email" required placeholder="maria@mail.dk" />
                </label>
                <label className="field">Antal personer
                  <input type="number" name="personer" min="1" max="8" required placeholder="4" />
                </label>
                <label className="field">Dato
                  <input type="date" name="dato" min={today} required />
                </label>
                <div className="when">
                  <div>
                    <label className="field">Fra
                      <input type="time" name="fra" required />
                    </label>
                  </div>
                  <div>
                    <label className="field">Til
                      <input type="time" name="til" required />
                    </label>
                  </div>
                </div>
                <label className="field">Bemærkninger
                  <textarea name="bemærkninger" rows="4" maxLength="1000" placeholder="Vi vil gerne sidde ved vinduet."></textarea>
                </label>
              </InquiryForm>
            </div>
          )}

          <div className={eventOpen ? "p2 is-on" : "p2"} id="arrangement">
            <InquiryForm
              kind="Arrangement"
              submitLabel="Send forespørgsel"
              thanksTitle="Tak for forespørgslen"
              thanksText="Den er sendt til os. Vi kontakter jer snart for at høre mere om arrangementet."
              onReset={() => setDelivery(false)}
            >
              {showTable && (
                <>
                  <h2>Arrangement</h2>
                  <p>Til fester og andre anledninger med 20 eller flere. Vi kontakter jer snart for at aftale tidspunkt, antal og hvad I gerne vil have.</p>
                </>
              )}
              <label className="field">Navn
                <input type="text" name="navn" autoComplete="name" required placeholder="Anders Holm" />
              </label>
              <label className="field">Telefon
                <input type="tel" name="telefon" autoComplete="tel" required placeholder="12 34 56 78" />
              </label>
              <label className="field">E-mail
                <input type="email" name="email" autoComplete="email" required placeholder="anders@firma.dk" />
              </label>
              <label className="field">Firma og CVR (valgfrit)
                <input type="text" name="firma" placeholder="Holm ApS, CVR 12345678" />
              </label>
              <label className="field">Type (firmafest, fødselsdag m.m.)
                <input type="text" name="type" required placeholder="Firmafest" />
              </label>
              <label className="field">Antal personer
                <input type="number" name="personer" min="20" required placeholder="20" />
              </label>
              <label className="field">Dato
                <input type="date" name="dato" min={today} required />
              </label>
              <label className="field">Tidspunkt
                <input type="time" name="tid" required />
              </label>
              <fieldset>
                <legend>Afhentning eller levering</legend>
                <label className="choice">
                  <input type="radio" name="lev" value="Afhentning" checked={!delivery} onChange={() => setDelivery(false)} /> Afhentning
                </label>
                <label className="choice">
                  <input type="radio" name="lev" value="Levering" checked={delivery} onChange={() => setDelivery(true)} /> Levering
                </label>
              </fieldset>
              <div className={delivery ? "adr is-on" : "adr"}>
                <label className="field">Leveringsadresse
                  <input type="text" name="adresse" required={delivery} placeholder="Vestergade 10" />
                </label>
                <label className="field">Postnr. og by
                  <input type="text" name="by" required={delivery} placeholder="7100 Vejle" />
                </label>
              </div>
              <label className="field">Hvad vil I bestille fra menuen?
                <textarea name="menu" rows="4" maxLength="1000" placeholder="20 klassiske shawarmaer, fritter og sodavand"></textarea>
              </label>
            </InquiryForm>
          </div>
        </div>
      </main>
    </Layout>
  );
}
