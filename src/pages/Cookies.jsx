import LegalArticle, { LegalContact, LegalSection } from "../components/LegalArticle.jsx";
import { site } from "../site.js";

export default function Cookies() {
  return (
    <LegalArticle
      title="Cookiepolitik"
      description={`Cookiepolitik for ${site.name}: hvilke cookies hjemmesiden bruger, og hvordan du kan styre dem.`}
      lede="Hos Retro House ønsker vi at beskytte dit privatliv, når du besøger vores hjemmeside og benytter vores online bestillingssystem."
    >
        <LegalSection title="1. Hvad er cookies?">
        <p>Cookies er små tekstfiler, som gemmes på din computer, tablet eller mobiltelefon, når du besøger en hjemmeside.</p>
        <p>Cookies og lignende teknologier kan blandt andet bruges til at få hjemmesider til at fungere korrekt, huske dine valg eller indsamle oplysninger om brugen af hjemmesiden.</p>

        </LegalSection>

        <LegalSection title="2. Cookies på Retro Houses hjemmeside">
        <p>Vores hjemmeside anvender kun teknologier, der er nødvendige for hjemmesidens funktion, medmindre andet fremgår af vores eventuelle samtykkeløsning.</p>
        <p>Vi anvender ikke cookies til statistik eller målrettet markedsføring, medmindre du har givet det nødvendige samtykke.</p>

        </LegalSection>

        <LegalSection title="3. Online bestilling via MyMenu">
        <p>Når du klikker på <a href={site.orderUrl}>Bestil mad</a>, bliver du sendt videre til vores online bestillingssystem på MyMenu.</p>
        <p>Bestillingssystemet kan anvende teknisk nødvendige cookies eller lignende teknologier for at sikre, at bestillingsfunktionen fungerer korrekt.</p>
        <p>Det kan eksempelvis være nødvendigt at huske:</p>
        <ul>
          <li>Varer, du har lagt i indkøbskurven.</li>
          <li>Oplysninger, der er nødvendige for at gennemføre bestillingen.</li>
          <li>Valg og indstillinger under bestillingsforløbet.</li>
        </ul>
        <p>Disse teknologier anvendes kun uden samtykke, når de er teknisk nødvendige for at levere den ønskede funktion.</p>
        <p>Eventuelle cookies eller teknologier til statistik eller markedsføring kræver dit forudgående samtykke.</p>

        </LegalSection>

        <LegalSection title="4. Eksterne tjenester">
        <h3>OpenStreetMap</h3>
        <p>På vores hjemmeside kan du finde et kort, der viser restaurantens placering. Kortet benytter OpenStreetMap.</p>
        <p>Når kortet indlæses, kan din enhed kommunikere med OpenStreetMaps servere. Det kan medføre, at tekniske oplysninger, såsom din IP-adresse, behandles af tjenesten.</p>
        <h3>Google Maps</h3>
        <p>Hvis du vælger at åbne rutevejledning, bliver du sendt videre til Google Maps i en ny fane.</p>
        <p>Google Maps er en ekstern tjeneste, som har sin egen privatlivs- og cookiepolitik.</p>
        <p>Vi anbefaler, at du læser de respektive tjenesters politikker, hvis du ønsker mere information om deres behandling af oplysninger.</p>

        </LegalSection>

        <LegalSection title="5. Ændringer i cookiepolitikken">
        <p>Hvis vores brug af cookies eller lignende teknologier ændrer sig, opdaterer vi denne side, så oplysningerne afspejler hjemmesidens aktuelle funktioner.</p>

        </LegalSection>

        <LegalSection title="6. Kontakt">
        <p>Har du spørgsmål til vores cookiepolitik, er du velkommen til at kontakte os.</p>
        <LegalContact />
        </LegalSection>
    </LegalArticle>
  );
}
