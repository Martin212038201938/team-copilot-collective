/**
 * Microsoft Clarity — wird ausschließlich über src/lib/consent.ts gestartet,
 * und nur, wenn die Kategorie "analytics" (Statistik) erteilt ist.
 *
 * Consent API v2 (geprüft am 09.12.2026 gegen
 * https://learn.microsoft.com/clarity/setup-and-installation/clarity-consent-api-v2):
 *   window.clarity('consentv2', { ad_Storage: 'granted'|'denied', analytics_Storage: 'granted'|'denied' })
 * Schlüssel sind case-sensitiv. Bei analytics_Storage=granted setzt Clarity die
 * First-Party-Cookies _clck und _clsk, bei ad_Storage=granted zusätzlich MUID.
 * Seit 31.10.2025 verlangt Microsoft für Besuche aus EWR/UK/CH ein Consent-Signal.
 *
 * Projekt-ID: Build-Env VITE_CLARITY_ID (GitHub Secret), sonst die bekannte
 * Projekt-ID. Die ID ist kein Geheimnis (steht im Seitenquelltext).
 */

import Clarity from "@microsoft/clarity";
import type { ConsentChoice } from "./consent";

const CLARITY_ID = (import.meta.env.VITE_CLARITY_ID as string | undefined) || "wxppg5394j";

let started = false;

declare global {
  interface Window {
    clarity?: ((...args: unknown[]) => void) & { q?: unknown[] };
  }
}

export function isClarityStarted(): boolean {
  return started;
}

/** Lädt das Clarity-Skript (einmalig). Nur aus consent.ts aufrufen. */
export function startClarity(c: ConsentChoice): void {
  if (started || !CLARITY_ID || !c.analytics) return;
  try {
    Clarity.init(CLARITY_ID); // legt window.clarity-Queue an und lädt clarity.ms/tag/<id>
    started = true;
  } catch (err) {
    console.debug("[clarity] Init-Fehler (ignoriert):", err);
  }
}

/** Sendet den aktuellen Consent-Stand an Clarity. No-Op, solange Clarity nicht geladen ist. */
export function updateClarityConsent(c: ConsentChoice): void {
  if (!started || typeof window === "undefined" || !window.clarity) return;
  try {
    window.clarity("consentv2", {
      ad_Storage: c.ads ? "granted" : "denied",
      analytics_Storage: c.analytics ? "granted" : "denied",
    });
  } catch (err) {
    console.debug("[clarity] consentv2-Fehler (ignoriert):", err);
  }
}

/** Löscht die First-Party-Cookies von Clarity auf allen passenden Domain-Ebenen. */
export function clearClarityCookies(): void {
  deleteCookies(["_clck", "_clsk"]);
}

/**
 * Löscht Cookies für den aktuellen Host und alle übergeordneten Domains
 * (z. B. copilotenschule.de und .copilotenschule.de). Namen mit "*" am Ende
 * werden als Präfix behandelt.
 */
export function deleteCookies(names: string[]): void {
  if (typeof document === "undefined") return;
  try {
    const present = document.cookie
      .split(";")
      .map((p) => p.split("=")[0].trim())
      .filter(Boolean);
    const targets = present.filter((n) =>
      names.some((pat) => (pat.endsWith("*") ? n.startsWith(pat.slice(0, -1)) : n === pat))
    );
    const parts = window.location.hostname.split(".");
    const domains: string[] = [""];
    for (let i = 0; i < parts.length - 1; i++) {
      const d = parts.slice(i).join(".");
      domains.push(d, "." + d);
    }
    for (const name of targets) {
      for (const d of domains) {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d ? `; domain=${d}` : ""}`;
      }
    }
  } catch {
    /* ignorieren */
  }
}

/** Entfernt Einträge aus localStorage/sessionStorage (Präfix mit "*" am Ende möglich). */
export function removeStorageKeys(names: string[]): void {
  if (typeof window === "undefined") return;
  for (const store of [window.localStorage, window.sessionStorage]) {
    try {
      const keys = Object.keys(store);
      for (const k of keys) {
        if (names.some((pat) => (pat.endsWith("*") ? k.startsWith(pat.slice(0, -1)) : k === pat))) {
          store.removeItem(k);
        }
      }
    } catch {
      /* ignorieren */
    }
  }
}
