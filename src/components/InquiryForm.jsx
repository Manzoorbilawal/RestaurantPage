import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { site } from "../site.js";

const noneMissing = { fields: false, privacy: false };

function missingState(form) {
  const state = { fields: false, privacy: false };
  for (const control of form.querySelectorAll("input, textarea, select")) {
    if (control.type === "radio" || !control.willValidate || control.validity.valid) continue;
    if (control.closest(".adr:not(.is-on)")) continue;
    if (control.name === "samtykke") state.privacy = true;
    else state.fields = true;
  }
  return state;
}

function missingText(state) {
  const parts = [];
  if (state.fields) parts.push("Udfyld de manglende felter.");
  if (state.privacy) parts.push("Acceptér privatlivspolitikken.");
  return parts.join(" ");
}

function hasMissing(state) {
  return state.fields || state.privacy;
}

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

export default function InquiryForm({ kind, tag, thanksTitle, thanksText, submitLabel, onReset, children }) {
  const [phase, setPhase] = useState("form");
  const [error, setError] = useState(false);
  const [missing, setMissing] = useState(noneMissing);
  const [sending, setSending] = useState(false);
  const scrollAlert = useRef(false);

  useEffect(() => {
    if (!scrollAlert.current) return;
    scrollAlert.current = false;
    document.querySelector("form.is-checked .form-error")?.scrollIntoView({ block: "nearest" });
  }, [missing]);

  function onFormChange(event) {
    if (!hasMissing(missing)) return;
    setMissing(missingState(event.currentTarget));
  }

  async function onSubmit(event) {
    event.preventDefault();
    const next = missingState(event.currentTarget);
    if (hasMissing(next)) {
      scrollAlert.current = true;
      setMissing(next);
      setError(false);
      return;
    }
    setMissing(noneMissing);
    setError(false);
    setSending(true);
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    const payload = {
      _subject: tag || `${kind} – ${site.name}`,
      _template: "table",
      _captcha: "false",
      _replyto: data.email,
      Formular: kind,
    };
    if (tag) payload.Tag = tag;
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
    <form className={hasMissing(missing) ? "is-checked" : undefined} noValidate onSubmit={onSubmit} onChange={onFormChange}>
      {children}
      <label className="check">
        <input type="checkbox" name="samtykke" required />
        <span>Jeg accepterer <Link to="/privatliv">privatlivspolitikken</Link></span>
      </label>
      {hasMissing(missing) && <p className="form-error" role="alert">{missingText(missing)}</p>}
      {error && (
        <p className="form-error" role="alert">Beskeden blev ikke sendt. Prøv igen, eller ring på <a href={site.phoneHref}>{site.phone}</a>.</p>
      )}
      <button className="submit" type="submit" disabled={sending}>{submitLabel}</button>
    </form>
  );
}
