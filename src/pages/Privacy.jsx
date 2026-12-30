import LegalArticle, { LegalContact, LegalSection } from "../components/LegalArticle.jsx";
import { site } from "../site.js";

export default function Privacy() {
  return (
    <LegalArticle
      title="Privatlivspolitik"
      description={`Sådan behandler ${site.name} personoplysninger, når du besøger retrohouse.dk, kontakter os eller bestiller mad online.`}
      lede="Hos Retro House tager vi beskyttelsen af dine personoplysninger alvorligt. I denne privatlivspolitik kan du læse, hvordan vi indsamler, anvender, opbevarer og beskytter dine oplysninger, når du besøger vores hjemmeside, kontakter os eller bestiller mad online."
    >
        <LegalSection title="1. Dataansvarlig">
        <p>
          {site.name}<br />
          {site.address[0]}<br />
          {site.address[1]}, Danmark
        </p>
        <p>
          Telefon: <a href={site.phoneHref}>{site.phone}</a><br />
          E-mail: <a href={`mailto:${site.email}`}>{site.email}</a><br />
          CVR-nr.: {site.cvr}
        </p>
        <p>Retro House er dataansvarlig for behandlingen af dine personoplysninger i forbindelse med vores kundekontakt og bestillinger.</p>

        </LegalSection>

        <LegalSection title="2. Hvilke oplysninger indsamler vi?">
        <p>Vi indsamler kun de oplysninger, der er nødvendige for at håndtere din henvendelse eller bestilling.</p>
        <p>Afhængigt af hvordan du bruger vores hjemmeside og bestillingssystem, kan vi behandle følgende oplysninger:</p>
        <p><strong>Ved kontakt via hjemmesiden:</strong></p>
        <ul>
          <li>Navn</li>
          <li>Telefonnummer</li>
          <li>E-mailadresse</li>
          <li>Firmanavn og CVR-nummer, hvis du vælger at oplyse det</li>
          <li>Indholdet af din henvendelse</li>
        </ul>
        <p><strong>Ved onlinebestilling:</strong></p>
        <ul>
          <li>Navn</li>
          <li>Telefonnummer</li>
          <li>E-mailadresse</li>
          <li>Leveringsadresse, hvis du vælger levering</li>
          <li>Oplysninger om dine bestilte varer og eventuelle tilvalg</li>
          <li>Ordrenummer og bestillingstidspunkt</li>
          <li>Betalingsstatus og relevante betalingsoplysninger</li>
        </ul>
        <p>Vi modtager ikke nødvendigvis dine fulde betalingskortoplysninger, da disse håndteres gennem den relevante betalingsløsning.</p>

        </LegalSection>

        <LegalSection title="3. Hvad bruger vi oplysningerne til?">
        <p>Vi bruger dine oplysninger til følgende formål:</p>
        <ul>
          <li>At besvare dine henvendelser.</li>
          <li>At modtage og behandle dine bestillinger.</li>
          <li>At tilberede og levere din mad eller gøre den klar til afhentning.</li>
          <li>At kontakte dig, hvis der opstår spørgsmål eller problemer med din bestilling.</li>
          <li>At håndtere betalinger, reklamationer og eventuelle tilbagebetalinger.</li>
          <li>At opfylde vores regnskabsmæssige og øvrige lovpligtige forpligtelser.</li>
        </ul>
        <p>Vi anvender ikke dine oplysninger til markedsføring, medmindre vi har et gyldigt behandlingsgrundlag til dette.</p>

        </LegalSection>

        <LegalSection title="4. Retsgrundlag for behandlingen">
        <p>Vi behandler dine personoplysninger på følgende grundlag:</p>
        <ul>
          <li><strong>GDPR artikel 6, stk. 1, litra b:</strong> Når behandlingen er nødvendig for at gennemføre din bestilling eller håndtere en forespørgsel forud for en aftale.</li>
          <li><strong>GDPR artikel 6, stk. 1, litra c:</strong> Når vi er forpligtet til at behandle eller opbevare oplysninger efter gældende lovgivning, eksempelvis bogføringsreglerne.</li>
          <li><strong>GDPR artikel 6, stk. 1, litra f:</strong> Når behandlingen er nødvendig for vores legitime interesser, eksempelvis håndtering af kundehenvendelser, dokumentation og behandling af eventuelle reklamationer.</li>
        </ul>

        </LegalSection>

        <LegalSection title="5. Hvem behandler og modtager dine oplysninger?">
        <h3>MyMenu – online bestillingssystem</h3>
        <p>Når du bestiller mad via vores hjemmeside, bliver du sendt videre til vores online bestillingssystem på MyMenu.</p>
        <p>MyMenu leverer den tekniske platform, hvor du kan vælge mad, gennemføre din bestilling og indtaste dine kontakt- og leveringsoplysninger.</p>
        <p>MyMenu behandler de relevante personoplysninger på vegne af Retro House som databehandler og efter vores instruks. Behandlingen er reguleret af en databehandleraftale.</p>
        <p>Retro House anvender oplysningerne til at modtage, administrere og gennemføre din bestilling.</p>
        <h3>Andre leverandører</h3>
        <p>Vi kan benytte andre leverandører, når det er nødvendigt for at drive vores virksomhed og gennemføre bestillinger. Det kan eksempelvis være:</p>
        <ul>
          <li>Leverandører af hjemmeside og webhosting.</li>
          <li>Betalingsudbydere, der håndterer onlinebetalinger.</li>
          <li>Leverandører af e-mail og kommunikationssystemer.</li>
        </ul>
        <p>Vi sælger ikke dine personoplysninger til tredjeparter.</p>

        </LegalSection>

        <LegalSection title="6. Hvor længe opbevarer vi dine oplysninger?">
        <p>Vi opbevarer kun dine personoplysninger, så længe det er nødvendigt til de formål, oplysningerne blev indsamlet til, eller så længe lovgivningen kræver det.</p>
        <ul>
          <li><strong>Kontaktformularer:</strong> Opbevares, indtil henvendelsen er afsluttet, og der ikke længere er et sagligt behov for oplysningerne.</li>
          <li><strong>Bestillingsoplysninger:</strong> Opbevares, så længe det er nødvendigt for at håndtere bestillingen, eventuelle reklamationer og andre relevante krav.</li>
          <li><strong>Regnskabsmateriale:</strong> Oplysninger, der indgår i regnskabsmateriale, opbevares i den lovpligtige periode på 5 år fra udgangen af det regnskabsår, materialet vedrører.</li>
        </ul>
        <p>Når oplysningerne ikke længere er nødvendige og ikke er omfattet af en lovpligtig opbevaringsperiode, bliver de slettet eller anonymiseret.</p>

        </LegalSection>

        <LegalSection title="7. Overførsel af oplysninger til lande uden for EU/EØS">
        <p>Hvis vores leverandører eller deres underleverandører behandler personoplysninger uden for EU/EØS, sker dette kun på et gyldigt overførselsgrundlag efter GDPR.</p>
        <p>Du kan kontakte os, hvis du ønsker yderligere oplysninger om eventuelle overførsler.</p>

        </LegalSection>

        <LegalSection title="8. Dine rettigheder">
        <p>Du har efter databeskyttelsesreglerne en række rettigheder:</p>
        <ul>
          <li><strong>Ret til indsigt:</strong> Du kan få indsigt i de personoplysninger, vi behandler om dig.</li>
          <li><strong>Ret til berigtigelse:</strong> Du kan få rettet urigtige eller ufuldstændige oplysninger.</li>
          <li><strong>Ret til sletning:</strong> Du kan i bestemte situationer få slettet dine oplysninger.</li>
          <li><strong>Ret til begrænsning:</strong> Du kan i bestemte situationer få begrænset behandlingen.</li>
          <li><strong>Ret til indsigelse:</strong> Du kan gøre indsigelse mod behandling, der sker på grundlag af vores legitime interesser.</li>
          <li><strong>Ret til dataportabilitet:</strong> Du kan i bestemte situationer få udleveret dine oplysninger i et struktureret og almindeligt anvendt format.</li>
        </ul>
        <p>Dine rettigheder kan være begrænset i tilfælde, hvor vi eksempelvis er forpligtet til at opbevare oplysninger efter lovgivningen.</p>
        <p>Hvis du ønsker at gøre brug af dine rettigheder, kan du kontakte os på <a href={`mailto:${site.email}`}>{site.email}</a>.</p>

        </LegalSection>

        <LegalSection title="9. Klage til Datatilsynet">
        <p>Hvis du mener, at vi behandler dine personoplysninger i strid med gældende databeskyttelsesregler, har du ret til at indgive en klage til Datatilsynet.</p>
        <p>
          Datatilsynet<br />
          Carl Jacobsens Vej 35<br />
          2500 Valby
        </p>
        <p>Hjemmeside: <a href="https://www.datatilsynet.dk" target="_blank" rel="noopener">www.datatilsynet.dk</a></p>

        </LegalSection>

        <LegalSection title="10. Ændringer i privatlivspolitikken">
        <p>Vi kan opdatere denne privatlivspolitik, hvis vores behandling af personoplysninger ændrer sig, eller hvis lovgivningen stiller nye krav.</p>
        <p>Den seneste version vil altid være tilgængelig på vores hjemmeside.</p>

        </LegalSection>

        <LegalSection title="11. Kontakt">
        <p>Har du spørgsmål til vores behandling af personoplysninger, er du velkommen til at kontakte os.</p>
        <LegalContact />
        </LegalSection>
    </LegalArticle>
  );
}
