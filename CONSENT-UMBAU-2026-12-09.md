# Consent-Umbau copilotenschule.de – 09.12.2026

Status: umgesetzt, committet und auf main gepusht (09.12.2026). Build `npm run build:prerender` läuft fehlerfrei (93/93 Seiten vorgerendert, Pre-Render-Wächter grün).

## Geänderte Dateien

| Datei | Änderung |
|---|---|
| `src/lib/consent.ts` (neu) | Zentrales Modul: Speicherung, 12 Monate, Version, `REJECT_RECHECK`, Migration `consent-ads-v1`, `onConsentChange`, `openConsentSettings`, Start/Stopp der Dienste, Widerruf |
| `src/lib/clarity.ts` (neu) | Clarity-Start nur bei Statistik, `consentv2`, Cookie- und Storage-Löschung |
| `src/lib/ads.ts` | Kein Auto-Start mehr. gtag lädt erst nach Zustimmung (Basic Consent Mode), GA4 nur bei Statistik, Google Ads und UET nur bei Marketing |
| `src/main.tsx` | `Clarity.init` und `initGoogleAds()` entfernt, stattdessen `initConsent()` |
| `src/lib/analytics.ts` | Clarity-Events nur, wenn Clarity mit Einwilligung läuft |
| `src/lib/attribution.ts` | Liest Kategorie „Marketing“ statt `consent-ads-v1` |
| `src/components/ConsentBanner.tsx` | Neubau |
| `src/components/Footer.tsx` | Link „Cookie-Einstellungen“ |
| `src/pages/Datenschutz.tsx` | Neuer Abschnitt 5 (Einwilligung, localStorage), Clarity jetzt Abschnitt 6, 6a–6d und 9 angepasst |

Diff: 9 Dateien, 917 Zeilen hinzu, 362 entfernt.

## Wie es jetzt funktioniert

Vor einer Entscheidung lädt die Seite kein Clarity, kein gtag und kein UET. „Statistik“ startet Clarity (danach `consentv2` mit `analytics_Storage: granted`, `ad_Storage` nur bei Marketing) und GA4. „Marketing“ startet Google Ads, UET und die Klick-Attribution. Consent-Mode-Defaults (alles denied) werden vor dem Laden von gtag gesetzt, direkt danach folgt `consent update`.

Eine Zustimmung liegt in localStorage unter `consent-v2` (`{v, ts, analytics, ads, source}`) und gilt 12 Monate. `REJECT_RECHECK = 'every-load'` steht oben in `consent.ts`; mit `'session'` oder `'90d'` lässt sich das in einer Zeile ändern. Eine Ablehnung lebt nur im Speicher, deshalb erscheint der Banner beim nächsten vollständigen Laden wieder, bei Navigation in der App nicht. Das X schließt ohne Entscheidung; dann läuft nichts.

Alte Einwilligungen (`consent-ads-v1 = granted`) werden als Marketing-Einwilligung weitergelesen, damit Ads-Messung und Attribution für diese Besucher nicht abreißen. Der Banner erscheint trotzdem einmal neu, weil Clarity in der alten Einwilligung nicht genannt war. Danach wird der alte Schlüssel gelöscht.

Widerruf (Footer-Link, Kategorie abwählen): `consentv2` und `gtag consent update` auf denied, Löschen von `_clck`, `_clsk`, `_ga*`, `_gcl_*`, `_uet*` (Cookies und die localStorage-Kopien von UET und Google), danach ein Reload. Der Reload ist nötig, weil Clarity sonst cookielos weiterläuft. Direkt nach dem Reload erscheint kein Banner; ab dem nächsten Laden gilt wieder `every-load`.

## Testergebnisse

Geprüft mit Chrome (headless, frisches Profil je Szenario, echte Netzwerkverbindung zu Microsoft und Google) gegen einen Test-Build mit `VITE_TRACKING_ANY_HOST=1`, weil der Live-Build Tracking nur auf copilotenschule.de zulässt. Der echte Prerender-Build wurde zusätzlich geprüft: Banner steckt in keinem der 93 vorgerenderten HTML-Dateien, auf 127.0.0.1 lädt er auch nach „Alle akzeptieren“ nichts.

1. **Erstaufruf ohne Klick:** 0 Anfragen an clarity.ms, googletagmanager.com, google-analytics.com, googleadservices.com, doubleclick.net, bat.bing.com. 0 Cookies, localStorage leer. Bestanden.
2. **Alle ablehnen:** weiterhin 0 Tracker-Anfragen, 0 Cookies, nichts gespeichert. Zwei Navigationen in der App (Datenschutz, Impressum): kein Banner. Reload: Banner wieder da, weiterhin 0 Anfragen. Bestanden. Gleiches Ergebnis für „X“.
3. **Alle akzeptieren:** gtag (`id=GT-WRFMDNVV`), Clarity, UET laden. `consent default` alles denied, dann `consent update` alles granted. Clarity-Aufruf `consentv2 {ad_Storage: granted, analytics_Storage: granted}`. Reload: kein Banner, Dienste starten sofort. Bestanden.
4. **Widerruf über Footer-Link:** `consentv2 {denied, denied}` und `gtag consent update` alles denied gesendet, `_clck`, `_clsk`, `_ga`, `_ga_MCMSG3Y4CY`, `_gcl_au`, `_uetsid`, `_uetvid` weg, localStorage leer, Reload, danach 0 Tracker-Anfragen. Bestanden. Grenze: Cookies auf Microsoft- und Google-Domains (MUID, CLID, IDE u. a.) kann unsere Seite technisch nicht löschen.
5. **Buttons:** Desktop beide 194 × 44 px, mobil beide 164 × 44 px, beide 14 px, Schnitt 600, gleiche Schriftfamilie, 2 px Rahmen. Kontrast 16,3 : 1 für beide Texte und für den Rahmen gegen die Karte (gefordert 4,5 : 1 bzw. 3 : 1). Kein Hover-Effekt, identischer Fokusring. Screenshots liegen bei.
6. **ReactSnap:** UA-Prüfung beibehalten (`isPrerender()`), Build und Pre-Render-Wächter grün.

Zusätzlich: Einstellungen öffnen mit beiden Schaltern aus. Nur Statistik ergibt gtag mit GA4, Clarity mit `ad_Storage: denied`, keine Ads- oder UET-Cookies. Alte Einwilligung lädt nur Google Ads (`id=AW-…`) und zeigt den Banner.

Einschätzung zur Gestaltung: Aus meiner Sicht geht sie nicht zu weit, weil Größe, Schrift und Kontrast identisch sind und der Ablehnen-Button klar als Button lesbar ist. Ein Restrisiko bleibt, dass ein Gericht schon die Füllung als Hervorhebung wertet.

## Abweichungen von der Vorgabe und Funde

- **„anonymisiert“ habe ich nicht übernommen.** Clarity und GA4 arbeiten mit einer Kennung im Cookie, das ist pseudonym, nicht anonym. Der Bannertext sagt deshalb „pseudonymisiert“.
- **Microsoft empfiehlt das Gegenteil des Auftrags.** Laut Clarity-Doku soll das Skript immer laden und ohne Einwilligung cookielos laufen. Wir laden es erst nach Zustimmung, wie gefordert. Folge: Wer ablehnt, erscheint in Clarity gar nicht.
- **Google läuft jetzt im Basic Consent Mode.** Ohne Zustimmung gehen keine cookielosen Pings mehr an Google. Google Ads modelliert fehlende Conversions dann nur noch mit dem allgemeinen Modell statt einem kontospezifischen.
- **Das UET-Tag lädt selbst Microsoft Clarity** (`clarity.ms/tag/uet/343273228`), sobald Marketing erteilt ist. Das ist die UET-Clarity-Integration in Microsoft Advertising. Banner-Text (Marketing) und Datenschutz sagen das vorerst offen. Besser: abschalten (siehe offene Punkte).
- **MUID wurde im Test auch bei „nur Statistik“ gesetzt** (Domains .clarity.ms und .bing.com), obwohl Microsofts Tabelle MUID an `ad_Storage` knüpft. Die Datenschutzerklärung nennt die Microsoft-Cookies deshalb allgemein.
- **Die alte Datenschutzerklärung war falsch:** Sie bot Do-Not-Track als Widerspruch gegen Clarity an. Laut Microsoft-FAQ reagiert Clarity nicht auf DNT. Die Passage ist entfernt.
- **Vorhandener Layout-Fehler, nicht von mir verursacht:** Mobil ist die Seite etwa 14 px breiter als der Bildschirm (Layout-Viewport 404 statt 390 px), auf allen geprüften Seiten. Fixierte Elemente, auch der Banner, ragen deshalb rechts und unten leicht aus dem sichtbaren Bereich. Die Buttons bleiben vollständig sichtbar. Ursache vermutlich das ausgeblendete Mobilmenü im Header; nicht angefasst.

## Datenschutzerklärung

Umgesetzt in `src/pages/Datenschutz.tsx` (Abschnitte 5, 6, 6a–6d, 9, Stand 9. Dezember 2026), ohne offene Platzhalter. Belegt:

- Clarity-Cookies: `_clck` 12 Monate, `_clsk` 1 Tag (im Browser gemessen).
- Aufbewahrung bei Microsoft: 30 Tage für Aufzeichnungen, 9 Monate für Klick- und Heatmap-Daten (Microsoft Learn, Data Retention).
- Rolle: Microsoft ist bei Clarity nach eigener Aussage Verantwortlicher, nicht Auftragsverarbeiter; Daten werden in US-Rechenzentren verarbeitet (Microsoft Clarity Security and Privacy FAQ, Stand Juni 2022). Die alte Behauptung eines AV-Vertrags ist entfernt.
- GA4 (Property Copilotenschule.de): Ereignisdaten 2 Monate, Nutzerdaten 14 Monate, Google-Signale aus (im Admin abgelesen).
- UET-Clarity-Integration bleibt an (Entscheidung Martin, weil daran die Ziele BookAppointment und SubmitLeadForm hängen); Banner (Marketing) und Abschnitt 6c nennen das.

Noch zu prüfen bei der nächsten anwaltlichen Durchsicht: Rechtsgrundlage für den Eintrag `consent-v2` (§ 25 Abs. 2 Nr. 2 TDDDG plus Art. 6 Abs. 1 lit. f DSGVO).

## Daten ohne Einwilligung (nur Vorschlag, nichts eingebaut)

Ahrefs Web Analytics ist nicht eingebunden, weder im Code noch auf der Live-Seite (nur das Verifizierungs-Meta-Tag). Ohne Einwilligung läuft heute nur das, was der Hoster aus den Server-Logs macht (Abschnitt 4 der Datenschutzerklärung).

**Empfehlung: Server-Log-Auswertung ausbauen.** Seitenaufrufe, Referrer und grobe Gerätekategorie aus den Logs von alwaysdata, aggregiert, IP nicht gespeichert. Es wird nichts auf dem Endgerät gelesen oder gespeichert, § 25 TDDDG ist damit nicht berührt, Rechtsgrundlage wäre Art. 6 Abs. 1 lit. f DSGVO. Risiko: gering. Vorher beim Hoster klären, was die Logs tatsächlich enthalten und wie lange; die Datenschutzerklärung nennt „anonymisierte IP, 14 Tage“, belegt habe ich das nicht.

**Nicht empfohlen:** cookielose JavaScript-Tools (Plausible, Matomo ohne Cookies), Clarity im cookielosen Modus oder Googles Advanced Consent Mode. Alle führen Code auf dem Gerät aus und lesen Browserdaten. Die DSK hält wenig invasive Reichweitenmessung ohne Einwilligung für vertretbar, der EDSA legt Art. 5 Abs. 3 ePrivacy-Richtlinie deutlich weiter aus. Das ist ein echtes Rechtsrisiko und widerspräche der Leitplanke „vor der Entscheidung wird nichts geladen“.

## Erledigt am 09.12.2026

1. Clarity: Consent Mode aktiv (Settings → Setup → Cookies aus).
2. Microsoft Advertising: UET-Clarity-Integration bewusst an gelassen (siehe oben).
3. Datenschutz: alle Platzhalter gefüllt.
4. GA4: Google-Signale waren bereits aus; Aufbewahrung geprüft, nichts geändert.
5. GitHub Secret `VITE_CLARITY_ID`: Live-Bundle enthält `wxppg5394j`, stimmt.
6. Commit und Push auf main.

## Noch offen

- Mobil ist die Seite etwa 14 px breiter als der Bildschirm (vorhandener Fehler, nicht Teil dieses Umbaus).
- Ein Ziel „Ziel-URL enthält /danke“ existiert in Microsoft Advertising nicht, obwohl `ads.ts` davon ausgeht. Die beiden vorhandenen Ziele zeigen im Dezember 0 Conversions.
- Testsitzungen von 127.0.0.1 in Clarity, GA4 und den Werbekonten bei Bedarf ausfiltern.

Quellen: Microsoft Learn, Clarity Consent API v2, Cookies, Data Retention, FAQ, UET-Clarity-Integration; Google, Consent mode overview (Basic vs. Advanced).
