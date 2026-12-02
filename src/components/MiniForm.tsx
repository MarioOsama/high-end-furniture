"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { CheckIcon } from "./icons";
import { dict, href, type Locale } from "@/lib/i18n";
import { isValidPhone, submitLead, type LeadTarget } from "@/lib/submit";

/* The short request form inside the home page CTA band. */
export default function MiniForm({ locale, target }: { locale: Locale; target: LeadTarget }) {
  const t = dict(locale);
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const phone = String(f.get("phone") || "");
    if (!isValidPhone(phone)) return setError(t.form.phoneInvalid);
    setError("");
    setState("sending");
    const res = await submitLead({
      form: "home",
      locale,
      name: String(f.get("name") || ""),
      phone,
      governorate: String(f.get("gov") || ""),
      page: window.location.pathname,
      website: String(f.get("website") || ""),
    }, target);
    if (res.ok) setState("sent");
    else {
      setState("idle");
      setError(t.form.error);
    }
  }

  if (state === "sent") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 12, alignItems: "flex-start", padding: "12px 0" }}>
        <span style={{ width: 56, height: 56, borderRadius: "50%", background: "#E58A2E", color: "#16203A", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <CheckIcon width={28} height={28} />
        </span>
        <h3 className="h3" style={{ color: "#ffffff" }}>{t.form.sentTitle}</h3>
        <p style={{ color: "rgba(255,255,255,.78)" }}>{t.form.sentText}</p>
        <Link className="link-arrow" href={href(locale, "/contact/")} style={{ color: "#ffffff" }}>
          {t.form.sentMore} <span aria-hidden="true">{t.arrow}</span>
        </Link>
      </div>
    );
  }

  const ar = locale === "ar";
  return (
    <form className="form" onSubmit={onSubmit} noValidate={false}>
      <div className="field">
        <label htmlFor="mf-name">{t.form.name}</label>
        <input id="mf-name" name="name" type="text" autoComplete="name" required placeholder={t.form.namePh} />
      </div>
      <div className="field">
        <label htmlFor="mf-phone">{t.form.phone}</label>
        <input id="mf-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required dir="ltr" placeholder={t.form.phonePh} style={ar ? { textAlign: "right" } : undefined} />
      </div>
      <div className="field full">
        <label htmlFor="mf-gov">{t.form.gov}</label>
        <select id="mf-gov" name="gov">
          {t.form.govs.map((g) => (
            <option key={g}>{g}</option>
          ))}
        </select>
      </div>
      <div className="hp-field" aria-hidden="true">
        <label htmlFor="mf-website">Website</label>
        <input id="mf-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="field full">
        <button className="btn btn-primary" type="submit" disabled={state === "sending"}>
          {state === "sending" ? t.form.sending : t.form.send}
        </button>
      </div>
    </form>
  );
}
