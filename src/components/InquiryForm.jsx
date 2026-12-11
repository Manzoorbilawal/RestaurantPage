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

function phoneForEmail(raw) {
  let digits = String(raw ?? "").replace(/\D/g, "");
  if (digits.startsWith("00")) digits = digits.slice(2);
  if (digits.startsWith("45") && digits.length >= 10) digits = digits.slice(-8);
  if (digits.length !== 8) {
    return { display: String(raw ?? "").trim(), tel: "" };
  }
  const grouped = `${digits.slice(0, 2)} ${digits.slice(2, 4)} ${digits.slice(4, 6)} ${digits.slice(6, 8)}`;
  return {
    display: `+45 ${grouped}`,
    tel: `tel:+45${digits}`,
  };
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
    if (phase === "thanks") {
      document.querySelector(".thanks")?.scrollIntoView({ block: "center" });
      return;
    }
    if (!scrollAlert.current) return;
    scrollAlert.current = false;
    document.querySelector("form.is-checked .form-error")?.scrollIntoView({ block: "nearest" });
  }, [missing, phase]);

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
      if (!data[key]) return;
      if (key === "telefon") {
        const phone = phoneForEmail(data[key]);
        payload[label] = phone.display;
        if (phone.tel) payload["Ring op"] = phone.tel;
        return;
      }
      payload[label] = data[key];
    });

    let showedThanks = false;
    const request = fetch(`https://formsubmit.co/ajax/${encodeURIComponent(site.email)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
      keepalive: true,
    });
    const timer = window.setTimeout(() => {
      showedThanks = true;
      setPhase("thanks");
      setSending(false);
    }, 2000);

    try {
      const response = await request;
      window.clearTimeout(timer);
      if (showedThanks) return;
      if (!response.ok) throw new Error("Kunne ikke sende");
      setPhase("thanks");
    } catch {
      window.clearTimeout(timer);
      if (showedThanks) return;
      setError(true);
    } finally {
      if (!showedThanks) setSending(false);
    }
  }

  if (phase === "thanks") {
    return (
      <div className="thanks" role="status">
        <div className="thanks-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" focusable="false">
            <path d="M20 6.5 9.5 17 4 11.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h2>{thanksTitle}</h2>
        <p>{thanksText}</p>
        <div className="thanks-actions">
          <Link className="btn" to="/">Til forsiden</Link>
          <a className="btn btn-fill" href={site.orderUrl}>Bestil mad</a>
        </div>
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
      <button className="submit" type="submit" disabled={sending}>{sending ? "Sender…" : submitLabel}</button>
    </form>
  );
}
