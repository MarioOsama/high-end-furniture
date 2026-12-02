"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { CheckIcon, UploadIcon } from "./icons";
import { dict, type Locale } from "@/lib/i18n";
import { compressImage, isValidPhone, MAX_FILES, submitLead, type LeadTarget } from "@/lib/submit";

/* The full quote request form on the contact page. */
export default function QuoteForm({ locale, target, waHref }: { locale: Locale; target: LeadTarget; waHref: string }) {
  const t = dict(locale).contact;
  const f = dict(locale).form;
  const ar = locale === "ar";
  const [who, setWho] = useState(t.whoList[0]);
  const [needs, setNeeds] = useState<string[]>([t.needList[0]]);
  const [files, setFiles] = useState<File[]>([]);
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  function toggleNeed(n: string) {
    setNeeds((cur) => (cur.includes(n) ? cur.filter((x) => x !== n) : cur.concat(n)));
  }

  function onFiles(e: ChangeEvent<HTMLInputElement>) {
    const picked = Array.from(e.target.files || []).filter((x) => x.type.startsWith("image/"));
    setFiles(picked.slice(0, MAX_FILES));
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    const phone = String(d.get("phone") || "");
    if (!isValidPhone(phone)) return setError(f.phoneInvalid);
    setError("");
    setState("sending");
    let payloadFiles: Awaited<ReturnType<typeof compressImage>>[];
    try {
      payloadFiles = await Promise.all(files.map((x) => compressImage(x)));
    } catch {
      payloadFiles = [];
    }
    const res = await submitLead(
      {
        form: "quote",
        locale,
        name: String(d.get("name") || ""),
        phone,
        governorate: String(d.get("gov") || ""),
        email: String(d.get("email") || ""),
        who,
        needs,
        notes: String(d.get("notes") || ""),
        page: window.location.pathname,
        files: payloadFiles,
        website: String(d.get("website") || ""),
      },
      target,
    );
    if (res.ok) {
      setState("sent");
      form.reset();
      setFiles([]);
    } else {
      setState("idle");
      setError(f.error);
    }
  }

  if (state === "sent") {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 16, padding: "48px 12px", animation: "heRise .6s ease both" }}>
        <span style={{ width: 72, height: 72, borderRadius: "50%", background: "#E58A2E", color: "#16203A", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <CheckIcon width={34} height={34} />
        </span>
        <h2 className="h2">{t.sentTitle}</h2>
        <p className="lead">{t.sentText}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
          <a className="btn btn-wa" href={waHref} target="_blank" rel="noopener">{t.waNow}</a>
          <button className="btn btn-ghost" type="button" onClick={() => setState("idle")}>{t.again}</button>
        </div>
      </div>
    );
  }

  const ltrInput = ar ? { textAlign: "right" as const } : undefined;
  return (
    <form className="form" onSubmit={onSubmit} aria-label={t.formLabel}>
      <div className="field">
        <label htmlFor="q-name">{t.name}</label>
        <input id="q-name" name="name" type="text" autoComplete="name" required placeholder={t.namePh} />
      </div>
      <div className="field">
        <label htmlFor="q-phone">{t.phone}</label>
        <input id="q-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required dir="ltr" placeholder={f.phonePh} style={ltrInput} />
      </div>
      <div className="field">
        <label htmlFor="q-gov">{t.gov}</label>
        <select id="q-gov" name="gov" required defaultValue="">
          <option value="">{t.govPick}</option>
          {t.govs.map((g) => (
            <option key={g}>{g}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="q-mail">{t.email}</label>
        <input id="q-mail" name="email" type="email" autoComplete="email" dir="ltr" placeholder="name@email.com" style={ltrInput} />
      </div>
      <fieldset className="field full" style={{ border: 0, padding: 0, margin: 0 }}>
        <legend style={{ fontSize: 14.5, fontWeight: 600, color: "#16203A", marginBottom: 8 }}>{t.who}</legend>
        <div className="opts">
          {t.whoList.map((w) => (
            <button key={w} type="button" className={`opt ${w === who ? "on" : ""}`} aria-pressed={w === who} onClick={() => setWho(w)}>
              {w}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset className="field full" style={{ border: 0, padding: 0, margin: 0 }}>
        <legend style={{ fontSize: 14.5, fontWeight: 600, color: "#16203A", marginBottom: 8 }}>{t.needs}</legend>
        <div className="opts">
          {t.needList.map((n) => {
            const on = needs.includes(n);
            return (
              <button key={n} type="button" className={`opt ${on ? "on" : ""}`} aria-pressed={on} onClick={() => toggleNeed(n)}>
                {n}
              </button>
            );
          })}
        </div>
      </fieldset>
      <div className="field full">
        <label htmlFor="q-notes">{t.notes}</label>
        <textarea id="q-notes" name="notes" placeholder={t.notesPh} />
      </div>
      <div className="field full" style={{ position: "relative" }}>
        <label htmlFor="q-up">{t.upload}</label>
        <label className="upload" htmlFor="q-up">
          <UploadIcon width={24} height={24} />
          <span>{t.uploadCta}</span>
        </label>
        <input id="q-up" type="file" accept="image/*" multiple onChange={onFiles} style={{ position: "absolute", width: 1, height: 1, opacity: 0 }} />
        {files.length > 0 && (
          <div className="upload-list" aria-live="polite">
            {files.map((x) => (
              <span key={x.name + x.size}>{x.name}</span>
            ))}
            <span style={{ background: "transparent", color: "#5B5750" }}>{t.uploadLimit(MAX_FILES)}</span>
          </div>
        )}
      </div>
      <div className="hp-field" aria-hidden="true">
        <label htmlFor="q-website">Website</label>
        <input id="q-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="field full" style={{ flexDirection: "row", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
        <span style={{ fontSize: 14, color: "#5B5750" }}>{t.replyNote}</span>
        <button className="btn btn-primary" type="submit" style={{ minWidth: 200 }} disabled={state === "sending"}>
          {state === "sending" ? f.sending : f.send}
        </button>
      </div>
    </form>
  );
}
