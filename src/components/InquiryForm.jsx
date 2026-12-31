import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { site } from "../site.js";

const noneMissing = { fields: false, privacy: false, phone: false };

function phoneDigits(raw) {
  let digits = String(raw ?? "").replace(/\D/g, "");
  if (digits.startsWith("00")) digits = digits.slice(2);
  if (digits.startsWith("45") && digits.length === 10) digits = digits.slice(2);
  return digits;
}

function validPhone(raw) {
  const digits = phoneDigits(raw);
  return digits.length >= 8 && digits.length <= 15;
}

function missingState(form) {
  const state = { fields: false, privacy: false, phone: false };
  for (const control of form.querySelectorAll("input, textarea, select")) {
    if (control.type === "radio" || !control.willValidate || control.validity.valid) continue;
    if (control.closest(".adr:not(.is-on)")) continue;
    if (control.name === "samtykke") state.privacy = true;
    else state.fields = true;
  }
  const phone = form.elements.namedItem("telefon");
  if (phone && String(phone.value || "").trim() && !validPhone(phone.value)) {
    state.phone = true;
    state.fields = true;
  }
  return state;
}

function missingText(state) {
  const parts = [];
  if (state.phone && !state.privacy && state.fields) parts.push("Skriv et gyldigt telefonnummer.");
  else if (state.fields) parts.push("Udfyld de manglende felter.");
  if (state.privacy) parts.push("Acceptér privatlivspolitikken.");
  return parts.join(" ");
}

function hasMissing(state) {
  return state.fields || state.privacy || state.phone;
}

function phoneForEmail(raw) {
  const digits = phoneDigits(raw);
  if (digits.length !== 8) {
    return { display: String(raw ?? "").trim(), tel: "" };
  }
  const grouped = `${digits.slice(0, 2)} ${digits.slice(2, 4)} ${digits.slice(4, 6)} ${digits.slice(6, 8)}`;
  return {
    display: `+45 ${grouped}`,
    tel: `tel:+45${digits}`,
  };
}

function errorText(status) {
  if (status === 422) return "Tjek navn, telefonnummer og e-mail, og prøv igen.";
  if (status === 429) return "Der er sendt for mange forespørgsler. Prøv igen om lidt, eller ring på ";
  return "Beskeden blev ikke sendt. Prøv igen, eller ring på ";
}

export default function InquiryForm({ kind, tag, submitLabel, onSuccess, children }) {
  const [error, setError] = useState("");
  const [missing, setMissing] = useState(noneMissing);
  const [sending, setSending] = useState(false);
  const scrollAlert = useRef(false);
  const started = useRef(Math.floor(Date.now() / 1000));

  useEffect(() => {
    if (!scrollAlert.current) return;
    scrollAlert.current = false;
    document.querySelector("form.is-checked .form-error, form .form-error")?.scrollIntoView({ block: "nearest" });
  }, [missing, error]);

  function onFormChange(event) {
    if (!hasMissing(missing)) return;
    setMissing(missingState(event.currentTarget));
  }

  async function onSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const next = missingState(form);
    if (hasMissing(next)) {
      scrollAlert.current = true;
      setMissing(next);
      setError("");
      return;
    }
    setMissing(noneMissing);
    setError("");
    setSending(true);
    const data = Object.fromEntries(new FormData(form).entries());
    const phone = phoneForEmail(data.telefon);
    const payload = {
      website: data.website || "",
      started: started.current,
      formular: kind,
      tag: tag || "",
      navn: data.navn || "",
      telefon: phone.display || data.telefon || "",
      email: data.email || "",
      firma: data.firma || "",
      type: data.type || "",
      personer: data.personer || "",
      dato: data.dato || "",
      tid: data.tid || "",
      fra: data.fra || "",
      til: data.til || "",
      lev: data.lev || "",
      adresse: data.adresse || "",
      by: data.by || "",
      menu: data.menu || "",
      bemaerkninger: data.bemærkninger || "",
    };

    try {
      const response = await fetch("/send-inquiry.php", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.ok !== true) {
        setError(errorText(response.status));
        return;
      }
      onSuccess?.();
    } catch {
      setError(errorText(0));
    } finally {
      setSending(false);
    }
  }

  return (
    <form className={hasMissing(missing) ? "is-checked" : undefined} noValidate onSubmit={onSubmit} onChange={onFormChange}>
      <input className="hp" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {children}
      <label className="check">
        <input type="checkbox" name="samtykke" required />
        <span>Jeg accepterer <Link to="/privatliv">privatlivspolitikken</Link></span>
      </label>
      {hasMissing(missing) && <p className="form-error" role="alert">{missingText(missing)}</p>}
      {error && (
        <p className="form-error" role="alert">
          {error}
          {error.includes("ring på") && (
            <>
              <a href={site.phoneHref}>{site.phone}</a>.
            </>
          )}
        </p>
      )}
      <button className="submit" type="submit" disabled={sending}>{sending ? "Sender…" : submitLabel}</button>
    </form>
  );
}
