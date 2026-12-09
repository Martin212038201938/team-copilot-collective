/**
 * Zentrales Consent-Modul für copilotenschule.de (Stand 09.12.2026).
 *
 * Einzige Stelle, die entscheidet, ob einwilligungspflichtige Dienste laufen.
 * Vor einer Entscheidung wird NICHTS davon geladen: kein Clarity-Skript, kein
 * gtag, kein Microsoft-UET-Pixel.
 *
 * Kategorien
 *   analytics  → Microsoft Clarity, Google Analytics 4 (analytics_storage)
 *   ads        → Google Ads, Microsoft Advertising UET, Werbe-Klick-Attribution
 *                (attribution-v1), Clarity ad_Storage
 *
 * Speicherung
 *   Zustimmung (mindestens eine Kategorie an): localStorage "consent-v2" mit
 *   Version und Zeitstempel, gültig GRANT_MAX_AGE_MS (12 Monate). Danach wird
 *   neu gefragt.
 *   Ablehnung (beide aus): Verhalten über REJECT_RECHECK, siehe unten.
 *
 * Migration
 *   Alter Schlüssel "consent-ads-v1" = "granted" wird weitergelesen und als
 *   Marketing-Einwilligung behandelt, bis der Besucher im neuen Banner
 *   entscheidet. Der Banner erscheint für diese Besucher erneut, weil Clarity
 *   und die Statistik-Kategorie in der alten Einwilligung nicht enthalten waren.
 *   "denied" wird verworfen (Ablehnungen werden nicht dauerhaft gespeichert).
 *
 * Widerruf
 *   Wird eine bereits erteilte Kategorie abgewählt, setzen wir die Signale auf
 *   denied, löschen die Cookies der Dienste und laden die Seite einmal neu. Nur
 *   so ist sicher, dass bereits geladene Skripte (v. a. Clarity, das sonst
 *   cookielos weiterläuft) nicht mehr aktiv sind.
 */

import { startClarity, updateClarityConsent, clearClarityCookies } from "./clarity";
import { startGoogle, updateGoogleConsent, clearGoogleCookies, startUet, updateUetConsent, clearUetCookies } from "./ads";

// ---------------------------------------------------------------------------
// Konfiguration
// ---------------------------------------------------------------------------

/**
 * Wann der Banner nach "Alle ablehnen" wieder erscheint.
 *   'every-load' → Ablehnung gilt nur für den aktuellen Seitenaufruf (Speicher).
 *                  Bei jedem vollständigen Laden der Seite erscheint der Banner
 *                  erneut, bei Navigation innerhalb der App nicht.
 *   'session'    → Ablehnung gilt bis der Tab geschlossen wird (sessionStorage).
 *   '90d'        → Ablehnung wird 90 Tage in localStorage gemerkt.
 * Entscheidung Martin 09.12.2026: 'every-load' (Risiko bewusst getragen).
 */
export type RejectRecheck = "every-load" | "session" | "90d";
export const REJECT_RECHECK: RejectRecheck = "every-load";

/** Version der Einwilligung. Erhöhen, wenn neue Dienste/Zwecke dazukommen → alle werden neu gefragt. */
export const CONSENT_VERSION = 2;
export const CONSENT_STORAGE_KEY = "consent-v2";
export const LEGACY_STORAGE_KEY = "consent-ads-v1";
const REVOKE_FLAG_KEY = "consent-revoked-reload";

const DAY_MS = 24 * 60 * 60 * 1000;
const GRANT_MAX_AGE_MS = 365 * DAY_MS;
const REJECT_MAX_AGE_MS = 90 * DAY_MS;

// ---------------------------------------------------------------------------
// Typen und Zustand
// ---------------------------------------------------------------------------

export type ConsentCategory = "analytics" | "ads";
export interface ConsentChoice {
  analytics: boolean;
  ads: boolean;
}
type DecisionSource = "banner" | "settings" | "legacy" | "revoke";
interface ConsentRecord extends ConsentChoice {
  v: number;
  ts: number;
  source: DecisionSource;
}

let current: ConsentRecord | null = null;
let initialized = false;
const changeListeners = new Set<(c: ConsentChoice) => void>();
const openListeners = new Set<() => void>();

// ---------------------------------------------------------------------------
// Umgebung
// ---------------------------------------------------------------------------

/** react-snap Pre-Rendering: dort läuft weder Banner noch Tracking. */
export function isPrerender(): boolean {
  return typeof navigator !== "undefined" && /ReactSnap/i.test(navigator.userAgent);
}

/**
 * Tracking nur auf der Live-Domain. Für lokale Tests mit
 * VITE_TRACKING_ANY_HOST=1 bauen, dann läuft es überall.
 */
export function isTrackingHost(): boolean {
  if (typeof window === "undefined") return false;
  if (import.meta.env.VITE_TRACKING_ANY_HOST === "1") return true;
  const host = window.location.hostname;
  return host === "copilotenschule.de" || host.endsWith(".copilotenschule.de");
}

// ---------------------------------------------------------------------------
// Speicher
// ---------------------------------------------------------------------------

function safeGet(storage: Storage | undefined, key: string): string | null {
  try {
    return storage ? storage.getItem(key) : null;
  } catch {
    return null;
  }
}
function safeSet(storage: Storage | undefined, key: string, value: string): void {
  try {
    storage?.setItem(key, value);
  } catch {
    /* Storage blockiert: Entscheidung gilt nur für diesen Seitenaufruf */
  }
}
function safeRemove(storage: Storage | undefined, key: string): void {
  try {
    storage?.removeItem(key);
  } catch {
    /* ignorieren */
  }
}
const ls = () => (typeof window !== "undefined" ? window.localStorage : undefined);
const ss = () => (typeof window !== "undefined" ? window.sessionStorage : undefined);

function parseRecord(raw: string | null): ConsentRecord | null {
  if (!raw) return null;
  try {
    const r = JSON.parse(raw) as Partial<ConsentRecord>;
    if (!r || r.v !== CONSENT_VERSION || typeof r.ts !== "number") return null;
    return {
      v: r.v,
      ts: r.ts,
      analytics: r.analytics === true,
      ads: r.ads === true,
      source: (r.source as DecisionSource) || "banner",
    };
  } catch {
    return null;
  }
}

function isGrant(c: ConsentChoice): boolean {
  return c.analytics || c.ads;
}

function readStored(): ConsentRecord | null {
  const now = Date.now();

  // 1. Neue Einwilligung (oder 90-Tage-Ablehnung) in localStorage
  const stored = parseRecord(safeGet(ls(), CONSENT_STORAGE_KEY));
  if (stored) {
    const maxAge = isGrant(stored) ? GRANT_MAX_AGE_MS : REJECT_MAX_AGE_MS;
    const rejectAllowedHere = REJECT_RECHECK === "90d";
    if (now - stored.ts <= maxAge && (isGrant(stored) || rejectAllowedHere)) return stored;
    safeRemove(ls(), CONSENT_STORAGE_KEY);
  } else if (safeGet(ls(), CONSENT_STORAGE_KEY) !== null) {
    // alte/ungültige Version
    safeRemove(ls(), CONSENT_STORAGE_KEY);
  }

  // 2. Sitzungs-Ablehnung
  if (REJECT_RECHECK === "session") {
    const sess = parseRecord(safeGet(ss(), CONSENT_STORAGE_KEY));
    if (sess && !isGrant(sess)) return sess;
  }

  // 3. Einmaliger Merker nach Widerruf-Reload: kein Banner direkt nach dem Neuladen
  if (safeGet(ss(), REVOKE_FLAG_KEY) === "1") {
    safeRemove(ss(), REVOKE_FLAG_KEY);
    return { v: CONSENT_VERSION, ts: now, analytics: false, ads: false, source: "revoke" };
  }

  // 4. Migration alter Schlüssel
  const legacy = safeGet(ls(), LEGACY_STORAGE_KEY);
  if (legacy === "granted") {
    return { v: CONSENT_VERSION, ts: now, analytics: false, ads: true, source: "legacy" };
  }
  if (legacy !== null) safeRemove(ls(), LEGACY_STORAGE_KEY);

  return null;
}

function persist(rec: ConsentRecord): void {
  safeRemove(ls(), LEGACY_STORAGE_KEY);
  safeRemove(ss(), CONSENT_STORAGE_KEY);
  if (isGrant(rec)) {
    safeSet(ls(), CONSENT_STORAGE_KEY, JSON.stringify(rec));
    return;
  }
  // Ablehnung
  safeRemove(ls(), CONSENT_STORAGE_KEY);
  if (REJECT_RECHECK === "90d") safeSet(ls(), CONSENT_STORAGE_KEY, JSON.stringify(rec));
  else if (REJECT_RECHECK === "session") safeSet(ss(), CONSENT_STORAGE_KEY, JSON.stringify(rec));
  // 'every-load': nur im Speicher (current)
}

// ---------------------------------------------------------------------------
// Dienste
// ---------------------------------------------------------------------------

function applyServices(c: ConsentChoice): void {
  if (!isTrackingHost()) return;
  if (c.analytics) {
    startClarity(c);
  }
  updateClarityConsent(c);
  if (c.analytics || c.ads) {
    startGoogle(c);
  }
  updateGoogleConsent(c);
  if (c.ads) startUet();
  updateUetConsent(c);
}

// ---------------------------------------------------------------------------
// Öffentliche API
// ---------------------------------------------------------------------------

/** Einmal beim App-Start aufrufen (main.tsx). Startet Dienste aus einer gespeicherten Einwilligung. */
export function initConsent(): void {
  if (initialized || typeof window === "undefined" || isPrerender()) return;
  initialized = true;
  current = readStored();
  if (current && isGrant(current)) applyServices(current);
}

/** Aktuelle Auswahl. Ohne Entscheidung: alles false. */
export function getConsent(): ConsentChoice {
  return { analytics: current?.analytics ?? false, ads: current?.ads ?? false };
}

export function hasConsent(cat: ConsentCategory): boolean {
  return Boolean(current && current[cat]);
}

/** Muss der Banner gezeigt werden? (keine Entscheidung, oder nur alte Einwilligung) */
export function needsDecision(): boolean {
  if (typeof window === "undefined" || isPrerender()) return false;
  return current === null || current.source === "legacy";
}

/**
 * Entscheidung speichern und Dienste entsprechend starten oder stoppen.
 * Wird eine vorher erteilte Kategorie entzogen, werden Cookies gelöscht und die
 * Seite einmal neu geladen.
 */
export function setConsent(choice: ConsentChoice, source: DecisionSource = "banner"): void {
  const prev = getConsent();
  const rec: ConsentRecord = {
    v: CONSENT_VERSION,
    ts: Date.now(),
    analytics: choice.analytics,
    ads: choice.ads,
    source,
  };
  current = rec;
  persist(rec);

  const revokedAnalytics = prev.analytics && !choice.analytics;
  const revokedAds = prev.ads && !choice.ads;

  try {
    applyServices(rec);
  } catch (err) {
    console.debug("[consent] Dienste-Update fehlgeschlagen (ignoriert):", err);
  }

  if (revokedAnalytics) {
    clearClarityCookies();
    clearGoogleCookies("analytics");
  }
  if (revokedAds) {
    clearGoogleCookies("ads");
    clearUetCookies();
  }

  changeListeners.forEach((cb) => {
    try {
      cb(getConsent());
    } catch {
      /* ignorieren */
    }
  });

  // Bereits geladene Skripte lassen sich nicht entladen → einmal neu laden.
  // Nur nötig, wenn tatsächlich ein Skript lief (Tracking-Host).
  if ((revokedAnalytics || revokedAds) && isTrackingHost()) {
    if (!isGrant(rec)) safeSet(ss(), REVOKE_FLAG_KEY, "1");
    window.setTimeout(() => window.location.reload(), 150);
  }
}

export function acceptAll(): void {
  setConsent({ analytics: true, ads: true }, "banner");
}
export function rejectAll(): void {
  setConsent({ analytics: false, ads: false }, "banner");
}

/** Listener für Änderungen. Gibt eine Abmelde-Funktion zurück. */
export function onConsentChange(cb: (c: ConsentChoice) => void): () => void {
  changeListeners.add(cb);
  return () => changeListeners.delete(cb);
}

/** Footer-Link "Cookie-Einstellungen": öffnet den Banner erneut. */
export function openConsentSettings(): void {
  openListeners.forEach((cb) => {
    try {
      cb();
    } catch {
      /* ignorieren */
    }
  });
}
export function onConsentSettingsRequest(cb: () => void): () => void {
  openListeners.add(cb);
  return () => openListeners.delete(cb);
}
