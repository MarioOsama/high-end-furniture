"use client";

/*
 * Sends a lead to the Google Apps Script web app (see apps-script/Code.gs).
 * Works on any static host: the request is a "simple" POST (text/plain), so
 * the browser sends no CORS preflight, which Apps Script can't answer.
 * If no endpoint is configured, the lead is handed to WhatsApp instead so it
 * is never lost.
 */


export type LeadFile = { name: string; type: string; data: string };

export type Lead = {
  form: "home" | "quote";
  locale: "ar" | "en";
  name: string;
  phone: string;
  governorate: string;
  email?: string;
  who?: string;
  needs?: string[];
  notes?: string;
  page: string;
  files?: LeadFile[];
  /** Honeypot: real visitors leave it empty. */
  website?: string;
};

export const MAX_FILES = 6;

/** Downscale a photo in the browser so a request stays well under Apps Script limits. */
export async function compressImage(file: File, max = 1600, quality = 0.82): Promise<LeadFile> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const dataUrl = canvas.toDataURL("image/jpeg", quality);
  return {
    name: file.name.replace(/\.[^.]+$/, "") + ".jpg",
    type: "image/jpeg",
    data: dataUrl.split(",")[1],
  };
}

export function isValidPhone(v: string): boolean {
  const digits = v.replace(/[^\d]/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

function leadToText(l: Lead): string {
  const lines = [
    l.locale === "ar" ? "السلام عليكم، طلب عرض سعر:" : "Hello, quote request:",
    `${l.locale === "ar" ? "الاسم" : "Name"}: ${l.name}`,
    `${l.locale === "ar" ? "الموبايل" : "Mobile"}: ${l.phone}`,
    `${l.locale === "ar" ? "المحافظة" : "Governorate"}: ${l.governorate}`,
  ];
  if (l.email) lines.push(`Email: ${l.email}`);
  if (l.who) lines.push(`${l.locale === "ar" ? "إنت" : "I am"}: ${l.who}`);
  if (l.needs?.length) lines.push(`${l.locale === "ar" ? "محتاج" : "Needs"}: ${l.needs.join("، ")}`);
  if (l.notes) lines.push(`${l.locale === "ar" ? "تفاصيل" : "Details"}: ${l.notes}`);
  return lines.join("\n");
}

export type SubmitResult = { ok: true; via: "endpoint" | "whatsapp" } | { ok: false };

/** Where leads go; computed on the server from the content settings and passed down. */
export type LeadTarget = { endpoint: string; whatsapp: string };

export async function submitLead(lead: Lead, target: LeadTarget): Promise<SubmitResult> {
  if (lead.website) return { ok: true, via: "endpoint" }; // bot: pretend success
  const { endpoint } = target;
  if (!endpoint) {
    const url = `https://wa.me/${target.whatsapp}?text=${encodeURIComponent(leadToText(lead))}`;
    // After an await (photo compression) popup blockers may refuse a new tab;
    // then go to WhatsApp in this tab so the request is never silently lost.
    const win = window.open(url, "_blank");
    if (win) win.opener = null;
    else window.location.href = url;
    return { ok: true, via: "whatsapp" };
  }
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ ...lead, submittedAt: new Date().toISOString() }),
    });
    const json = await res.json().catch(() => null);
    return json && json.ok ? { ok: true, via: "endpoint" } : { ok: false };
  } catch {
    return { ok: false };
  }
}
