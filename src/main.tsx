import { createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import App from "./App.tsx";
import { initConsent, onConsentChange } from "./lib/consent";
import { captureAttribution } from "./lib/attribution";
import "./index.css";

// Consent zuerst: Microsoft Clarity, Google (gtag/GA4/Ads) und Microsoft UET
// starten ausschließlich hier über src/lib/consent.ts — und nur, wenn eine
// gespeicherte Einwilligung vorliegt. Ohne Entscheidung wird nichts geladen.
// ReactSnap-Guard steckt in initConsent().
initConsent();

// Klick-IDs und Kampagnenparameter (gclid, msclkid, utm_*) erfassen, nur mit
// Marketing-Einwilligung. Nach jeder Consent-Änderung erneut (Einwilligung:
// Einstieg nachträglich erfassen, Ablehnung: Eintrag löschen).
captureAttribution();
onConsentChange(() => captureAttribution());

const container = document.getElementById("root")!;
const app = (
  <HelmetProvider>
    <App />
  </HelmetProvider>
);

// Bewusst KEIN hydrateRoot (Fix 18.09.2026): react-snap speichert den DOM eines
// Client-Renders. Dabei verschmelzen benachbarte Textknoten (z. B. "PDF · {pages} Seiten"),
// außerdem weichen Inline-Styles (0s vs. 0ms) und Header-States ab. hydrateRoot warf
// deshalb auf jeder Seite React-Fehler #418/#423/#425 und verwarf das vorgerenderte HTML
// ohnehin komplett. createRoot ersetzt den Pre-Render direkt — gleiche Optik, keine
// Fehler, keine doppelte Arbeit. Das vorgerenderte HTML bleibt für Crawler/LLMs erhalten.
createRoot(container).render(app);
