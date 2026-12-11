import { useState } from "react";
import { Link } from "react-router-dom";
import { site } from "../site.js";

const FIELD_LABELS = {
  Bordbestilling: [
    ["navn", "Navn"],
    ["telefon", "Telefon"],
    ["email", "E-mail"],
    ["personer", "Antal personer"],
    ["dato", "Dato"],
    ["fra", "Fra"],
    ["til", "Til"],
    ["bemærkninger", "Bemærkninger"],
  ],
  Arrangement: [
    ["navn", "Navn"],
    ["telefon", "Telefon"],
    ["email", "E-mail"],
    ["firma", "Firma og CVR"],
    ["type", "Type"],
    ["personer", "Antal personer"],
    ["dato", "Dato"],
    ["tid", "Tidspunkt"],
    ["lev", "Afhentning eller levering"],
    ["adresse", "Leveringsadresse"],
    ["by", "Postnr. og by"],
    ["menu", "Menu"],
  ],
};

export default function InquiryForm({ kind, thanksTitle, thanksText, submitLabel, onReset, children }) {
  const [phase, setPhase] = useState("form");
  const [error, setError] = useState(false);
  const [sending, setSending] = useState(false);

  async function onSubmit(event) {
    event.preventDefault();
    setError(false);
    setSending(true);
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    const payload = {
      _subject: `${kind} – ${site.name}`,
      _template: "table",
      _captcha: "false",
      _replyto: data.email,
      Formular: kind,
    };
    FIELD_LABELS[kind].forEach(([key, label]) => {
      if (data[key]) payload[label] = data[key];
    });
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(site.email)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error("Kunne ikke sende");
      setPhase("thanks");
    } catch {
      setError(true);
    } finally {
      setSending(false);
    }
  }

  if (phase === "thanks") {
    return (
      <div className="thanks">
        <h2>{thanksTitle}</h2>
        <p>{thanksText}</p>
        <button
          className="btn"
          type="button"
          onClick={() => {
            onReset?.();
            setPhase("form");
          }}
        >
          Send en ny
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit}>
      {children}
      <label className="check">
        <input type="checkbox" name="samtykke" required />
        <span>Jeg accepterer <Link to="/privatliv">privatlivspolitikken</Link></span>
      </label>
      {error && (
        <p className="form-error">Beskeden blev ikke sendt. Prøv igen, eller ring på <a href={site.phoneHref}>{site.phone}</a>.</p>
      )}
      <button className="submit" type="submit" disabled={sending}>{submitLabel}</button>
    </form>
  );
}
