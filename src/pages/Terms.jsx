import { Link } from "react-router-dom";
import LegalArticle, { LegalContact, LegalSection } from "../components/LegalArticle.jsx";
import { site } from "../site.js";

export default function Terms() {
  return (
    <LegalArticle
      title="Handelsbetingelser"
      description={`Handelsbetingelser for ${site.name}, Vestergade 33C, 7100 Vejle.`}
      lede="Disse handelsbetingelser gælder for køb og bestilling af mad hos Retro House, herunder bestillinger via vores online bestillingssystem."
    >
        <LegalSection title="1. Virksomhedsoplysninger">
        <p>
          {site.name}<br />
          {site.address[0]}<br />
          {site.address[1]}, Danmark
        </p>
        <p>
          Telefon: <a href={site.phoneHref}>{site.phone}</a><br />
          E-mail: <a href={`mailto:${site.email}`}>{site.email}</a><br />
          CVR-nr.: [INDSÆT CVR-NUMMER]
        </p>

        </LegalSection>

        <LegalSection title="2. Bestilling online">
        <p>Du kan bestille mad direkte via vores hjemmeside ved at klikke på <a href={site.orderUrl}>Bestil mad</a>.</p>
        <p>Du bliver herefter sendt videre til vores online bestillingssystem, som leveres af MyMenu.</p>
        <p>I bestillingssystemet kan du vælge retter, tilføje eventuelle tilvalg og vælge mellem afhentning og levering, hvis begge muligheder tilbydes.</p>
        <p>For at gennemføre en bestilling skal du indtaste de nødvendige kundeoplysninger, herunder navn, telefonnummer og e-mailadresse. Ved levering skal du desuden oplyse din leveringsadresse.</p>
        <p>Inden bestillingen gennemføres, kan du se din bestilling og den samlede pris.</p>
        <p>Når du har afgivet din bestilling, modtager du en elektronisk bekræftelse.</p>
        <p>Det er Retro House, der er sælger af maden og ansvarlig for at tilberede og levere bestillingen. MyMenu leverer alene den tekniske bestillingsplatform.</p>

        </LegalSection>

        <LegalSection title="3. Priser">
        <p>Alle priser er angivet i danske kroner (DKK) og inkluderer moms.</p>
        <p>Den samlede pris for bestillingen fremgår af bestillingssystemet inden bestillingen gennemføres.</p>
        <p>Eventuelle leveringsgebyrer, tillæg og andre omkostninger vises inden bestillingen afgives.</p>

        </LegalSection>

        <LegalSection title="4. Betaling">
        <p>Hos Retro House kan du betale på følgende måder:</p>
        <p><strong>Onlinebetaling:</strong> Du kan betale online via de betalingsmuligheder, der vises i bestillingssystemet.</p>
        <p><strong>Betaling ved afhentning eller levering:</strong> Du kan vælge at betale, når du modtager din bestilling, hvis denne mulighed tilbydes i bestillingssystemet.</p>
        <p>De tilgængelige betalingsmetoder fremgår altid af bestillingssiden.</p>
        <p>Hvis du vælger onlinebetaling, håndteres betalingen gennem den relevante betalingsløsning.</p>

        </LegalSection>

        <LegalSection title="5. Afhentning">
        <p>Hvis du vælger afhentning, kan din bestilling afhentes hos:</p>
        <p>
          {site.name}<br />
          {site.address[0]}<br />
          7100 Vejle
        </p>
        <p>Det forventede afhentningstidspunkt fremgår af bestillingssystemet eller din ordrebekræftelse.</p>
        <p>Vi bestræber os på at have maden klar til det aftalte tidspunkt.</p>

        </LegalSection>

        <LegalSection title="6. Levering">
        <p>Hvis du vælger levering, skal du indtaste en korrekt leveringsadresse ved bestillingen.</p>
        <p>Levering tilbydes inden for de områder, der er tilgængelige i bestillingssystemet.</p>
        <p>Eventuelle leveringsgebyrer og minimumsbeløb fremgår af bestillingssystemet, inden bestillingen gennemføres.</p>
        <p>Vi bestræber os på at levere inden for det angivne tidsrum. Leveringstiden kan variere afhængigt af travlhed og andre praktiske omstændigheder.</p>
        <p>Kunden er ansvarlig for at oplyse en korrekt leveringsadresse og sikre, at det er muligt at modtage bestillingen på den angivne adresse.</p>

        </LegalSection>

        <LegalSection title="7. Større bestillinger og arrangementer">
        <p>Bestillinger til arrangementer og selskaber på 20 personer eller flere aftales direkte med restauranten.</p>
        <p>Ved større bestillinger aftales blandt andet:</p>
        <ul>
          <li>Antal personer og ønskede retter.</li>
          <li>Pris og eventuelle leveringsomkostninger.</li>
          <li>Tidspunkt for afhentning eller levering.</li>
          <li>Særlige ønsker og allergener.</li>
          <li>Betalings- og afbestillingsvilkår.</li>
        </ul>
        <p>Aftalen er først bindende, når den er bekræftet af begge parter.</p>
        <p>Eventuelle særlige afbestillingsvilkår skal være aftalt på forhånd.</p>

        </LegalSection>

        <LegalSection title="8. Allergener og fødevareinformation">
        <p>Vi tager hensyn til allergier og særlige kostbehov, så vidt det er muligt.</p>
        <p>Kontakt os inden bestilling, hvis du har spørgsmål om ingredienser eller allergener i vores retter.</p>
        <p>Vores køkken håndterer forskellige råvarer og allergener. Vi kan derfor ikke garantere, at vores retter er helt fri for spor af allergener.</p>
        <p>Hvis du har en alvorlig allergi, anbefaler vi, at du kontakter os direkte, inden du bestiller.</p>

        </LegalSection>

        <LegalSection title="9. Ændringer og annullering af bestillinger">
        <p>Hvis du ønsker at ændre eller annullere en bestilling, skal du kontakte Retro House direkte på telefon <a href={site.phoneHref}>{site.phone}</a> hurtigst muligt.</p>
        <p>Det er ikke muligt at foretage ændringer eller annulleringer direkte via MyMenus bestillingssystem.</p>
        <p>Muligheden for at ændre eller annullere en bestilling afhænger blandt andet af, om maden allerede er under tilberedning eller er færdigtilberedt.</p>
        <p>Ved onlinebetaling håndteres eventuelle tilbagebetalinger via den relevante betalingsløsning.</p>
        <p>Dine lovbestemte rettigheder påvirkes ikke af dette afsnit.</p>

        </LegalSection>

        <LegalSection title="10. Fortrydelsesret">
        <p>Ved køb af mad og fødevarer, der må antages at blive forringet eller forældet hurtigt, gælder undtagelsen fra den almindelige 14-dages fortrydelsesret efter forbrugeraftalelovens § 18, stk. 2, nr. 4.</p>
        <p>Dette begrænser ikke dine øvrige rettigheder efter gældende lovgivning.</p>

        </LegalSection>

        <LegalSection title="11. Reklamation og fejl ved bestillingen">
        <p>Hvis du oplever fejl eller mangler ved din bestilling, bedes du kontakte Retro House hurtigst muligt.</p>
        <p>
          Telefon: <a href={site.phoneHref}>{site.phone}</a><br />
          E-mail: <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
        <p>Oplys gerne dit ordrenummer og beskriv problemet, så vi kan hjælpe dig bedst muligt.</p>
        <p>Vi behandler alle reklamationer i overensstemmelse med gældende lovgivning.</p>

        </LegalSection>

        <LegalSection title="12. Personoplysninger">
        <p>Når du bestiller mad online, behandler vi dine personoplysninger for at kunne modtage, administrere og levere din bestilling.</p>
        <p>Vores online bestillingssystem leveres af MyMenu, som behandler relevante ordreoplysninger på vegne af Retro House.</p>
        <p>Du kan læse mere om behandlingen af dine personoplysninger i vores <Link to="/privatliv">privatlivspolitik</Link>.</p>

        </LegalSection>

        <LegalSection title="13. Klager">
        <p>Hvis du er utilfreds med vores håndtering af en bestilling, er du velkommen til først at kontakte os direkte, så vi kan forsøge at finde en løsning.</p>
        <p>Du kan også undersøge dine muligheder for at indgive en klage gennem de relevante danske klageinstanser.</p>

        </LegalSection>

        <LegalSection title="14. Ændringer i handelsbetingelserne">
        <p>Retro House kan opdatere disse handelsbetingelser, når det er nødvendigt.</p>
        <p>De gældende handelsbetingelser vil altid være tilgængelige på vores hjemmeside.</p>

        </LegalSection>

        <LegalSection title="15. Kontakt">
        <p>Har du spørgsmål til vores handelsbetingelser eller en bestilling, er du velkommen til at kontakte os.</p>
        <LegalContact />
        </LegalSection>
    </LegalArticle>
  );
}
