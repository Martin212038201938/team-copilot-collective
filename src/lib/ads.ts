/**
 * Google Ads, Google Analytics 4 (GA4) und Microsoft Advertising UET
 * für copilotenschule.de.
 *
 * Seit 09.12.2026 (Consent-Umbau): Consent Mode v2 in der Basic-Variante.
 * Kein Google- oder Microsoft-Skript wird geladen, bevor der Besucher im Banner
 * zugestimmt hat. Gestartet wird ausschließlich über src/lib/consent.ts:
 *   - gtag wird geladen, sobald "analytics" ODER "ads" erteilt ist.
 *     Vor dem Laden werden die Consent-Defaults (alles denied) gesetzt und
 *     sofort per consent update auf den gewählten Stand gebracht.
 *     GA4 (GT-WRFMDNVV) wird nur bei "analytics" konfiguriert,
 *     Google Ads (AW-…) nur bei "ads".
 *   - UET (bat.bing.net) wird nur bei "ads" geladen.
 *
 * Folge der Basic-Variante: Ohne Einwilligung gehen keine cookielosen Pings
 * an Google; Google modelliert Conversions dann nur mit dem allgemeinen Modell.
 *
 * Alle Aufrufe defensiv: Fehler werden still geschluckt.
 */

import type { ConsentChoice } from "./consent";
import { deleteCookies, removeStorageKeys } from "./clarity";

// Google-Ads-Conversion-ID — fest verdrahtet (kein Geheimnis, steht im
// Seitenquelltext). Seit 06.08.2026: Yellow-Boat-Consulting-Konto (748-342-2182).
// Das alte Copilotenschule-Konto (AW-18244137495) ist verwaist.
const ADS_ID = "AW-18271163908";
// Google-Tag-ID (Umbrella-Tag "Copilotenschule"), versorgt GA4. Kein Geheimnis.
const GA_TAG_ID = "GT-WRFMDNVV";
// Microsoft Advertising UET-Tag, seit 18.09.2026. Conversions über URL-Ziel
// "/danke"; enableAutoSpaTracking meldet die Router-Navigation dorthin.
const UET_TAG_ID = "343273228";
// Label der Lead-Conversion "Lead Kontaktformular" (Yellow-Boat-Konto,
// angelegt 06.08.2026). Fest verdrahtet als Fallback, Env-Override möglich.
const LABEL_LEAD = (import.meta.env.VITE_ADS_LABEL_LEAD as string | undefined) || "wVvaCNqgj90cEISsr4hE";
const LABEL_CONTACT = import.meta.env.VITE_ADS_LABEL_CONTACT as string | undefined;

/**
 * Primäre Lead-Conversion: GENAU EINMAL beim Aufruf von /danke
 * (Event "danke_page_view"), damit nichts doppelt gezählt wird.
 */
const LEAD_EVENTS = ["danke_page_view"];
/** Sekundäre Kontakt-Intent-Conversion. */
const CONTACT_EVENTS = ["mail_click", "phone_click"];

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    uetq?: unknown[];
    UET?: new (o: Record<string, unknown>) => unknown[];
  }
}

let gtagLoaded = false;
let gaConfigured = false;
let adsConfigured = false;
let uetLoaded = false;

function consentParams(c: ConsentChoice) {
  const ads = c.ads ? "granted" : "denied";
  return {
    ad_storage: ads,
    ad_user_data: ads,
    ad_personalization: ads,
    analytics_storage: c.analytics ? "granted" : "denied",
  };
}

/**
 * Lädt gtag (einmalig) und konfiguriert GA4 bzw. Google Ads für die erteilten
 * Kategorien. Wird bei jeder Consent-Änderung erneut aufgerufen und ergänzt dann
 * nur, was neu erteilt wurde.
 */
export function startGoogle(c: ConsentChoice): void {
  if (typeof window === "undefined" || (!c.analytics && !c.ads)) return;
  try {
    if (!gtagLoaded) {
      window.dataLayer = window.dataLayer || [];
      // gtag MUSS die arguments-Objekte pushen (kein Array) — Google-Konvention.
      window.gtag = function gtag() {
        // eslint-disable-next-line prefer-rest-params
        window.dataLayer!.push(arguments);
      };
      // Consent-Defaults VOR dem Tag-Load, dann sofort der gewählte Stand.
      window.gtag("consent", "default", {
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
        analytics_storage: "denied",
      });
      window.gtag("consent", "update", consentParams(c));

      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${c.analytics ? GA_TAG_ID : ADS_ID}`;
      document.head.appendChild(script);
      window.gtag("js", new Date());
      gtagLoaded = true;
    }
    if (c.analytics && !gaConfigured) {
      window.gtag!("config", GA_TAG_ID);
      gaConfigured = true;
    }
    if (c.ads && !adsConfigured) {
      window.gtag!("config", ADS_ID);
      adsConfigured = true;
    }
  } catch (err) {
    console.debug("[ads] gtag-Start fehlgeschlagen (ignoriert):", err);
  }
}

/** Consent-Update an gtag. No-Op, solange gtag nicht geladen ist. */
export function updateGoogleConsent(c: ConsentChoice): void {
  if (!gtagLoaded || !window.gtag) return;
  try {
    window.gtag("consent", "update", consentParams(c));
  } catch (err) {
    console.debug("[ads] Consent-Update fehlgeschlagen (ignoriert):", err);
  }
}

/** Löscht First-Party-Cookies von Google für die entzogene Kategorie. */
export function clearGoogleCookies(cat: "analytics" | "ads"): void {
  if (cat === "analytics") deleteCookies(["_ga", "_ga_*", "_gid", "_gat*"]);
  else {
    deleteCookies(["_gcl_*", "_gac_*"]);
    removeStorageKeys(["_gcl_*"]);
  }
}

/**
 * Microsoft Advertising UET (offizielles Snippet als Modul). Nur bei "ads".
 * Consent-Default denied wird vor dem Laden in die Queue gelegt, danach granted.
 */
export function startUet(): void {
  if (uetLoaded || !UET_TAG_ID || typeof window === "undefined") return;
  try {
    window.uetq = window.uetq || [];
    window.uetq.push("consent", "default", { ad_storage: "denied" });
    window.uetq.push("consent", "update", { ad_storage: "granted" });

    const o: Record<string, unknown> = {
      ti: UET_TAG_ID,
      enableAutoSpaTracking: true,
      ts: new Date().getTime(),
    };
    const script = document.createElement("script");
    script.src = `https://bat.bing.net/bat.js?ti=${UET_TAG_ID}`;
    script.async = true;
    script.onload = () => {
      try {
        if (!window.UET) return;
        o.q = window.uetq;
        window.uetq = new window.UET(o);
        window.uetq.push("pageLoad");
      } catch (err) {
        console.debug("[uet] Onload-Fehler (ignoriert):", err);
      }
    };
    document.head.appendChild(script);
    uetLoaded = true;
  } catch (err) {
    console.debug("[uet] Init-Fehler (ignoriert):", err);
  }
}

/** Consent-Update an UET. No-Op, solange UET nicht geladen ist. */
export function updateUetConsent(c: ConsentChoice): void {
  if (!uetLoaded || !window.uetq) return;
  try {
    window.uetq.push("consent", "update", { ad_storage: c.ads ? "granted" : "denied" });
  } catch (err) {
    console.debug("[uet] Consent-Update-Fehler (ignoriert):", err);
  }
}

export function clearUetCookies(): void {
  deleteCookies(["_uetsid", "_uetvid", "_uetmsclkid"]);
  // UET spiegelt seine Kennungen zusätzlich in localStorage (_uetsid, _uetvid, *_exp)
  removeStorageKeys(["_uetsid*", "_uetvid*", "_uetmsclkid*"]);
}

/**
 * Meldet ein Conversion-Event an Google Ads, falls es gemappt ist und
 * Google Ads mit Einwilligung läuft. Aufruf zentral aus analytics.ts.
 */
export function trackAdsConversionForEvent(eventName: string): void {
  try {
    if (!adsConfigured || typeof window === "undefined" || !window.gtag) return;
    let label: string | undefined;
    if (LEAD_EVENTS.includes(eventName)) label = LABEL_LEAD;
    else if (CONTACT_EVENTS.includes(eventName)) label = LABEL_CONTACT;
    if (!label) return;
    window.gtag("event", "conversion", { send_to: `${ADS_ID}/${label}` });
  } catch (err) {
    console.debug("[ads] Conversion-Fehler (ignoriert):", err);
  }
}
