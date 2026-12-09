import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  acceptAll,
  getConsent,
  isPrerender,
  needsDecision,
  onConsentSettingsRequest,
  rejectAll,
  setConsent,
} from "@/lib/consent";

/**
 * Consent-Banner (Neubau 09.12.2026).
 *
 * Leitplanken (nicht verhandelbar, siehe Auftrag Consent-Umbau):
 * - Erste Ebene: "Alle akzeptieren" und "Alle ablehnen" nebeneinander, gleiche
 *   Breite, Höhe, Schriftgröße, Schriftschnitt, ein Klick. Akzeptieren gefüllt
 *   (weiß), Ablehnen mit gut sichtbarem weißen Rahmen. Keine Hover-/Fokus-
 *   Effekte, die nur einen der beiden betonen (beide: identischer Fokusring,
 *   kein Hover-Wechsel).
 * - Keine vorangekreuzten Kategorien, keine Cookie-Wall, kein Overlay. Der
 *   Banner blockiert die Seite nicht und lässt sich ohne Antwort schließen
 *   (dann läuft nichts Einwilligungspflichtiges).
 * - Wird erst nach Mount gerendert, also nicht ins react-snap-HTML geschrieben.
 */

// Gemeinsame Klassen für BEIDE Hauptbuttons: Maße, Schrift, Fokus identisch.
const BTN_BASE =
  "inline-flex h-11 w-full items-center justify-center rounded-lg border-2 border-white px-3 text-sm font-semibold leading-none " +
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#14212e]";
const BTN_ACCEPT = `${BTN_BASE} bg-white text-[#14212e]`;
const BTN_REJECT = `${BTN_BASE} bg-transparent text-white`;

type View = "main" | "settings";

/** Schließen ohne Antwort gilt nur für diesen Seitenaufruf (überlebt Navigation in der App). */
let dismissedThisLoad = false;

const Toggle = ({
  id,
  label,
  description,
  checked,
  onChange,
}: {
  id: string;
  label: string;
  description: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) => (
  <div className="flex items-start justify-between gap-4 py-3 border-t border-white/15">
    <div>
      <p id={`${id}-label`} className="text-sm font-semibold text-white">{label}</p>
      <p id={`${id}-desc`} className="text-xs text-white/80 mt-0.5 leading-snug">{description}</p>
    </div>
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-labelledby={`${id}-label`}
      aria-describedby={`${id}-desc`}
      onClick={() => onChange(!checked)}
      className={
        "relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full border-2 border-white transition-colors " +
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#14212e] " +
        (checked ? "bg-white" : "bg-transparent")
      }
    >
      <span className="sr-only">{checked ? "an" : "aus"}</span>
      <span
        aria-hidden="true"
        className={
          "inline-block h-4 w-4 rounded-full transition-transform " +
          (checked ? "translate-x-[22px] bg-[#14212e]" : "translate-x-[2px] bg-white")
        }
      />
    </button>
  </div>
);

const ConsentBanner = () => {
  const [visible, setVisible] = useState(false);
  const [view, setView] = useState<View>("main");
  const [analytics, setAnalytics] = useState(false);
  const [ads, setAds] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (isPrerender()) return;
    if (!dismissedThisLoad && needsDecision()) setVisible(true);
    return onConsentSettingsRequest(() => {
      const c = getConsent();
      setAnalytics(c.analytics);
      setAds(c.ads);
      setView(c.analytics || c.ads ? "settings" : "main");
      setVisible(true);
      window.setTimeout(() => headingRef.current?.focus(), 0);
    });
  }, []);

  if (!visible) return null;

  const close = () => {
    dismissedThisLoad = true;
    setVisible(false);
  };
  const onAcceptAll = () => {
    acceptAll();
    close();
  };
  const onRejectAll = () => {
    rejectAll();
    close();
  };
  const onSave = () => {
    setConsent({ analytics, ads }, "settings");
    close();
  };

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="consent-title"
      className="fixed bottom-3 left-3 right-3 sm:left-4 sm:right-auto sm:bottom-4 sm:w-[440px] z-[60] max-h-[calc(100dvh-1.5rem)] overflow-y-auto rounded-2xl bg-[#14212e] text-white shadow-2xl ring-1 ring-black/20 p-5"
      style={{ marginBottom: "env(safe-area-inset-bottom)" }}
    >
      <button
        type="button"
        onClick={close}
        aria-label="Banner schließen, ohne eine Auswahl zu treffen"
        title="Schließen ohne Auswahl (es wird nichts aktiviert)"
        className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-md text-white/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>

      <h2
        id="consent-title"
        ref={headingRef}
        tabIndex={-1}
        className="pr-8 text-base font-semibold leading-snug focus:outline-none"
      >
        {view === "main" ? "Helfen Sie uns, die Seite besser zu machen" : "Cookie-Einstellungen"}
      </h2>

      {view === "main" ? (
        <>
          <p className="mt-2 text-sm leading-relaxed text-white/90">
            Mit Ihrer Einwilligung messen wir pseudonymisiert, welche Seiten helfen und wo Besucher hängen
            bleiben, und verbessern danach unsere Inhalte. Außerdem sehen wir, ob unsere Anzeigen bei Google
            und Microsoft zu Anfragen führen. Widerruf jederzeit über „Cookie-Einstellungen“ am Seitenende.
          </p>
          <p className="mt-2 text-sm text-white/90">
            <Link to="/datenschutz" className="underline underline-offset-2 text-white">
              Datenschutzerklärung
            </Link>
            <span aria-hidden="true" className="mx-2 text-white/60">·</span>
            <button
              type="button"
              onClick={() => setView("settings")}
              className="underline underline-offset-2 text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
            >
              Einstellungen
            </button>
          </p>
        </>
      ) : (
        <div className="mt-2">
          <p className="text-sm leading-relaxed text-white/90 mb-1">
            Wählen Sie, was wir aktivieren dürfen. Ohne Ihre Zustimmung bleibt beides aus.
          </p>
          <Toggle
            id="consent-analytics"
            label="Statistik"
            description="Microsoft Clarity (Heatmaps, Sitzungsaufzeichnungen) und Google Analytics 4: welche Seiten helfen und wo Besucher hängen bleiben."
            checked={analytics}
            onChange={setAnalytics}
          />
          <Toggle
            id="consent-ads"
            label="Marketing"
            description="Google Ads und Microsoft Advertising: messen, ob unsere Anzeigen zu Anfragen führen, inklusive Klick-Kennungen aus Anzeigen. Das Microsoft-Tag lädt dafür auch Microsoft Clarity."
            checked={ads}
            onChange={setAds}
          />
          <p className="text-xs text-white/80 border-t border-white/15 pt-3">
            Details in der{" "}
            <Link to="/datenschutz" className="underline underline-offset-2 text-white">
              Datenschutzerklärung
            </Link>
            .
          </p>
        </div>
      )}

      <div className="mt-4 grid grid-cols-2 gap-3">
        <button type="button" onClick={onAcceptAll} className={BTN_ACCEPT}>
          Alle akzeptieren
        </button>
        <button type="button" onClick={onRejectAll} className={BTN_REJECT}>
          Alle ablehnen
        </button>
      </div>
      {view === "settings" && (
        <button
          type="button"
          onClick={onSave}
          className="mt-3 inline-flex h-11 w-full items-center justify-center rounded-lg border-2 border-white/70 bg-transparent px-3 text-sm font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#14212e]"
        >
          Auswahl speichern
        </button>
      )}
    </div>
  );
};

export default ConsentBanner;
