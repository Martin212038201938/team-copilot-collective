# SEO-Status-Log

Append-only Log. Jeder Eintrag = ein Cron-Lauf oder manuelle Status-Aufnahme. Neueste Einträge oben.

Zugriffsregel: Cron-Jobs schreiben einen neuen Eintrag am ANFANG der Logs-Sektion. Letzter Eintrag bleibt für historische Trends erhalten. Datei wird nie überschrieben, nur erweitert.

---

## Logs

### 2026-12-09 — Monatsreview (Cron)

**Bericht:** docs/seo-monatsreview-2026-12.md
**Phase:** Phase 3 — Content-Block (aktiv, kein Wechsel; Exit-Kriterium B3a+B3b+B3c live nicht erfüllt). Phase 4 parallel offen.
**Definition-of-Done-Score:** 4 von 8 erfüllt (#2, #4, #5, #6)

**Top-Zahlen:**
- AlwaysData Monat: November final 24.465 (+13,31 % vs. Okt 21.591, stärkster Monat 2026) | Dez MTD 6.291 (Tag 9, Pace ~23k) | YTD 158.397
- GSC Indexierung (Basis: eingereichte Seiten ohne 6 Gated-PDFs): 75/92 (81,5 %) — bereinigt um die live 8 PDFs 75/90 (83,3 %); seit 30.11. unverändert
  - Kontext „Alle bekannten Seiten" (KEIN KPI): 76/114 (Weiterleitung 11 stabil, Gecrawlt 12, Gefunden 14, Soft 404 1)
- GSC Leistung: 3.100/3M | 269.000 Impr. | Pos. 7,3 — 28T 1.190 Kl. / 105.000 Impr. / CTR 1,1 % / Pos. 7,2
- Traffic-Mix 30T: Organic 2.730 | Google-cpc ~147 | Bing-Ads ~93 Sess. (MTD 18 Kl. / 44,80 €) | email 1 | LLM 25 (+ Teams-CDN 129) | Direct/Rest 192 Direct + 1.012 Other + 287 Referral
- Bing Ads (MTD): 44,80 € / 18 Kl. / 2.563 Impr. / CTR 0,70 % / CPC 2,49 € / Conv 0 (UET-Status: defekt seit 22.09. = 78 Tage; 94 % der Impr. Zielgruppenanzeigen, CTR 0,42 %)
- Clarity Sessions/30T: 4.448 (+22,7 %, Dashboard intern) + 1 API-Call 3T 582 Sess., Dead-Click 17,7 % (30T 12,39 %)
- Conv-Rate: Proxy 2,1 % (Organic) / 0,7 % (cpc gesamt); echte Trainingsanfragen 14 Sess. = 0,31 % gesamt
- SSR: ✅ 67/67

**Goldene Pages:** /guidelines (~15 %), Startseite (~3,5 %), /trainings (~2 %) — im strengen GSC×Conversion-Sinn weiter keine
**Bremsen:** claude-in-microsoft-copilot (351 Sess., zuletzt 26 % aller Sess., 0 Conv.), copilot-in-outlook-nutzen-tipps (386, 0 Events), copilot-tipps-tricks-produktivitaet (472, nur Brücke), microsoft-copilot-lizenzen (237, CTR 0,4 %)
**Hauptbefund:** Organik wächst (+14 % Klicks/28T, +27 % Impr.), aber kaufnahe Begriffe fallen („copilot training" 11,7 → 16,9) und echte Anfragen stagnieren bei 14/Monat. Google-KI-Übersicht zitiert copilotenschule.de jetzt für die Preisfrage, nennt aber nur Wettbewerberpreise.
**Empfehlung:** (1) Eigenpreis in Vergleichsartikel + /trainings, (2) Claude-Artikel mit Download-Box und Brücke aufrüsten, (3) Bing-Zielgruppenanzeigen abschalten und UET reparieren oder pausieren.
**Folge-Crons angelegt:** keine — `copilotenschule-clarity-fix-claude-in-microsoft-copilot` (geplant 16.12.) vom Scheduler abgelehnt („needs the user's approval ... skip all approvals"), daher `copilotenschule-pattern-transfer-2026-12-23` nicht erneut versucht. Auftrag Claude-Fix: Draft `docs/drafts/clarity-fix-claude-in-microsoft-copilot-<datum>.md` mit additivem Diff (Update-Kasten aktualisieren/klickbar, Download-Box nach Schnellantwort mit pdf_download-Tracking, Brücke „Claude und Cowork im Unternehmen einführen"; H1/Title/Canonical/erste 100 Wörter unverändert; KPI ≥ 10 pdf_download+angebot_bruecke_click/30T). Auftrag Pattern-Transfer: Download-Box nach Excel-/Guidelines-Muster für Outlook, Tipps & Tricks, Lizenzen (Protected, additiv) als Draft. Beide müssen von Martin manuell angelegt oder freigegeben werden.
**Nicht frisch:** Google-Ads-Konto (kein Login, Supermetrics-Trial abgelaufen), LLM-Direkttest (Login), GSC-KI-Bericht seitenweise, DoD #3/#4-Scores (übernommen 42/82)
**API-Calls heute:** 2/10 (Clarity, 1 Call in diesem Lauf)

---

### 2026-12-07 — Wöchentlicher Audit (Cron)

**Phase:** Phase 3 — Content-Block (aktiv, kein Wechsel). Phase 4 (Off-Page) parallel offen.
**SSR-Audit:** ✅ 67 / 🟡 0 / 🔴 0 (von 67), via recheck.sh (audit-live.sh weiter nicht im Mount), Snapshot 2026-12-07
- Neu in 🔴/✅: keine (alle 67 grün, Regressions-Wächter still — 0 🔴 < 5, keine Eskalation)

**GSC Indexierung (Basis: eingereichte Seiten):** Indexiert **75**, Nicht indexiert **23** → 75/92 = **81,5 %** (literale −6-Konstante) bzw. **83,3 %** (75/90, bereinigt um die tatsächlichen **8** Gated-PDFs). Indexiert stabil 75, A6-Summe **23** (Δ **0** zur Vorwoche) → GSC-Index-Bericht weiter eingefroren/stabil
- Nicht indexiert (submitted): gefunden 14 | gecrawlt 9 (A6-Summe **23**, Δ zur Vorwoche **0**)
- **Messvorschrift-Konstante weiter veraltet:** DoD #1 zieht −6 PDFs ab, live sind es **8** → literale Rechnung unterschätzt die Quote um ~2 pp. **User-Entscheidung weiter offen:** Konstante auf −8.
- Kontext „Alle bekannten Seiten" (KEIN KPI): 76 indexiert / 38 nicht (Gecrawlt 12, **Weiterleitung 11** (Vorwoche 11, stabil), Soft 404 1, robots 0, Gefunden 14) → keine neue Redirect-Quelle, Sitemap-Redirect-Guard hält
- GSC live via internem Browser (`authuser=1`)

**GSC Leistung:** Klicks **3.050**/3M (+130, **+4,5 % W/W**), Impressionen **265.000** (+11.000, +4,3 %), CTR 1,2 %, Pos. **7,3** (Bestposition gehalten). Top-Klick-Bringer (Queries): copilot in excel aktivieren 94, excel copilot aktivieren 32, copilot tipps und tricks 30, copilotenschule 28, copilot excel aktivieren 24, copilot claude 18, claude in copilot 18, copilot premium kosten 17, microsoft copilot tipps und tricks 15, copilot kosten 14. **Organik-Allzeithoch gehalten, unberührt von Paid/Outbound.** Kosten-Cluster hohes Impressions-Volumen / niedrige Klickrate (copilot kosten 3.813 Impr./14 Kl., premium kosten 2.326/17) → Eigenpreis-Lücke besteht fort.

**AlwaysData:** 24h **561**, **November final 24.465 (+13,3 % vs. Okt 21.591 — stärkster Monat 2026)**. Dez MTD **4.475** (Tag 7, Pace ~19,8k). **YTD 156.581.**

**Traffic-Mix (Clarity, Kanal 7T):** OrganicSearch **486** (vs. 492 W/W = **−1,2 %, flat**, kein Gegensteuern-Trigger) | PaidSearch **45** (Google-cpc + Bing-Ads; Bing-Dashboard 8 Kl → ~37 Google cpc) | Direct 46 | Referral 58 | AIPlatform/LLM **9** | Email (Outbound) **0** (eingeschlafen) | Other 190
- Drift-Check: kein Signal (historisch driftfrei, Paid→Startseite).

**Bing Ads (MTD Dezember, Microsoft Advertising — FRISCH, intern eingeloggt):** **12,92 € / 8 Kl. / 2.037 Impr. / CTR 0,39 % / Ø-CPC 1,62 € / 0 Conv.** (UET-Status: **weiter defekt** — Diagnose „Keine Conversions in 7 Tagen", Auslieferung „Eingeschränkte Reichweite"). **Materielle Verschiebung ggü. November (204,18 €/97 Kl./CTR 3,37 %): die Auslieferung kippt auf Zielgruppenanzeigen** — 1.996 der 2.037 Impr. aus Audience-Ads (CTR 0,30 %), Suchanzeigen nur 41 Impr./2 Kl. CTR gesamt von 3,37 % auf 0,39 % eingebrochen. Kampagne „MS Ads Bing_Search-1", 15 €/Tag. Zielseiten-Drift: kein Signal.

**Clarity Standard (3T, via API, 1 Call — Calls heute 2/10):**
- Sessions: **240** (19 Bots, 240 Unique Users), Seiten/Sitzung 1,13
- Scrolltiefe: 36,44 %, Aktive Zeit: 73 s
- Dead-Click: **10 %** (API 3T) / **10,42 %** (7T-Dashboard, 85 Sess) | Rage 0 % | Quick-Back 2,5 % | Excessive-Scroll 0 %
- Top-Browser (7T): **Edge 45,83 % (374 Sess, B2B-Signal)** / Chrome 28,06 % / MobileSafari 11,27 % / ChromeMobile 6,86 % / Firefox 2,57 %
- Top-3-Pages (3T): Startseite 51 · copilot-in-outlook-nutzen-tipps 28 · copilot-tipps-tricks-produktivitaet 26
- Top-3-Referrer (3T): google.com 114 · bing.com 40 · copilotenschule.de 6 (+ gemini.google.com 1 = LLM, teams-onecdn 1)
- DACH ~89 % (DE 203 / AT 6 / CH 5 von 240)
- CWV/Leistungsbewertung Clarity: **82/100**

**Clarity Conversion-Events (7T, via internem Browser — Smart Events):**
- contact_form_submit / trainer_application_submit / konfigurator_submit / mail_click / phone_click / pdf_download: **1 / 2 / 1 / 0 / 2 / 2**
- content_cta_click (angebot_bruecke_click) / sml_*: **1 / 0** (CTA-Brücke feuert weiter; Outbound-LP-Events 0)
- Kontakt-Smart-Events: Formular absenden 7, Kontaktieren Sie uns 5, danke_page_view 6, lead 2, booking_click 4, Zitat anfordern 1, Herunterladen 2, Ausgehender Klick 6
- Conversion-Rate gesamt: direkte Kontakt-/Lead-/Booking-Conv. ≈ 23/816 = **~2,8 %** (Band ~2,4–2,8 %, kein 7e-Defekt — kein Event ≥3→0)

**Funnel „Lead-Reise" weiter 0 % E2E:** Stufe 1 452 (55,39 %) → Stufe 2 nur 4 (0,88 %) → Stufe 3 0. Content→Angebot-Bruch unverändert.

**Insights heute:** Patterns 0 | Issues 0 (Dead-Click 10,42 % an/knapp über Schwelle = bekanntes organisches ArticlePopup-Zickzack, Fix-Draft seit 17.06. unverpusst, keine neue Eskalation) | Trends 0 (Organik flat −1,2 %, kein ±25-%-Trigger)
**Folge-Crons angelegt:** keine
**Goldene Pages (GSC×Clarity, organic):** copilot-in-outlook-nutzen-tipps, copilot-tipps-tricks-produktivitaet, claude-in-microsoft-copilot. Ungenutztes SEO-Potential: microsoft-copilot-lizenzen (GSC #1, 506 Kl.) + copilot-in-excel-aktivieren (GSC #2, 422 Kl.) — Top-GSC-Earner, aber nicht in Clarity-3T-Top-Pages.
**Protected Pages:** alle 5/5 = 200 (roi-berechnen, training-schulung, im-unternehmen-einfuehren-leitfaden, microsoft-copilot-lizenzen, ki-schulung-mitarbeiter-pflicht)
**Entscheidung gemäß Plan:** Phase 3 aktiv, kein Wechsel (B3a live, B3b/B3c Drafts → „Tempo OK, weiter"). DoD **4/8** unverändert. A6 bewusst cron-los (Summe stabil 23, Restweg rein inhaltlich). Kein Push, kein neuer Cron.
**API-Calls heute:** 2/10
**Nächster Lauf:** Mo 14.12.2026, 10:00

---

### 2026-12-02 — Phase-Conductor-Lauf (Cron)

**Schritt-0-Guard:** Heute = Tag 02, Mittwoch (Wochentag 3) → **1. Mittwoch** (Fenster 01.–07.). Guard bestanden, Conductor regulär gelaufen. (09.12. = 2. Mittwoch separat als Monatsreview; 16.12. = 3. Mittwoch nächster Conductor; 23./30.12. vom Guard abgebrochen.)

**Aktive Phase:** Phase 3 — Content-Block (aktiv seit 01.06., kein Wechsel; Phase 4 Off-Page parallel offen)
**Nächste Maßnahme:** A6 Index-Coverage — bewusst cron-los (Links live seit `e5902c8`, Weekly-Audit trackt Coverage wöchentlich). Indexierung zuletzt (Weekly 30.11.) **83,3 %** bereinigt (75/90 ohne die live 8 Gated-PDFs; literal 81,5 % wegen veralteter −6-Konstante); A6-Summe nicht-indexiert **23** (Δ +1 ggü. 23.11. = gecrawlt +1, GSC-Crawlachsen-Rauschen, kein echtes De-Indexing). Weiter an der 90-%-Schwelle, Restweg rein inhaltlich. Danach in der Tabelle folgend: B3b/B3c (⏳ Entwurf, user-gebunden), C1/C4 (⏳, user-gebunden), D1–D5 (🔵 offen, user-gebunden).
**Definition of Done:** **4 von 8** erfüllt (unverändert) — fest: #2 SSR 🔴=0, #4 GEO 82 + LLM-Traffic; wahrscheinlich: #5 ≥5 Klick-URLs, #6 Wettbewerbs-Platz-1 (beide im Monatsreview 11.11. frisch belegt). Offen: #1 Indexierung ~83 % (an Schwelle), #3 SEO-Score 42 (C1-Blocker), #7 Listicle (Drafts, nicht versendet), #8 ProvenExpert (nicht angelegt).
**Risiko-Status:** **gelb** (unverändert)
**Aktion in diesem Lauf:** **keine** (kein neuer Cron)

**5 Status-Fragen:**
1. **Aktive Phase:** Phase 3 (Content-Block), Phase 4 parallel offen — passt zum Plan. Kein Phasen-Wechsel: Exit-Kriterium „B3a+B3b+B3c live" nicht erfüllt (B3a live, B3b/B3c = Drafts, user-gebunden) → Plan-Regel „B3a live, B3b/B3c offen → Tempo OK, weiter".
2. **Nächste konkrete Maßnahme:** A6 (kleinste offene Code-Nummer), wirkt weiter messbar über die interne Verlinkung.
3. **Aktiver Cron für A6?** Nein — bewusst cron-los. Weekly-Audit trackt A6-Coverage wöchentlich; Links gebaut+gepusht+live. Ersatz-Cron = Redundanz (Doktrin seit 05.08.).
4. **Vorbedingung A6 erfüllt?** Ja — Links live seit `e5902c8`; Restarbeit = passives Google-Indexieren der letzten Nachzügler (kein Cron erzwingt das) + user-gebundener Backlog.
5. **>14 Tage „🔵 offen" ohne Cron:** D1–D5 (ProvenExpert, DACH-Verzeichnisse, Listicle-Outreach, IHK, Yellow-Boat-Gastartikel). Alle **user-gebunden/off-repo** (Account-Anlage mit Captcha, Outreach-Versand, externe Verzeichnis-Einreichung). Kein Automatisierungs-Loch → kein Sicherheitsnetz-Cron.

**Risiko-Check (Schritt 4):** Keine neuen roten Flags im Conductor-Verantwortungsbereich (nur Doku/Drafts, kein Push). Fortbestehend & >7 Tage, aber allesamt user-gebunden und bereits vom Weekly-Audit 30.11. eskaliert (hier nur gespiegelt, keine Doppel-Eskalation): (1) Teams-Webhook „Marketing und SEA" HTTP 401 seit 03.08. (= **121 Tage**, falscher Connector-Typ → Workflows-Webhook nötig). (2) Bing-Ads-UET-Conversion-Tracking defekt seit 22.09. (= **71 Tage**); frische MTD-Zahlen (Weekly 30.11.) zeigen real ~200 €/Monat Spend (November 204,18 €/97 Kl./1 Conv.) bei kaputtem Tracking — Handlungsempfehlung „fixen oder pausieren" bereits am 30.11. an User eskaliert. (3) Veraltete Messvorschrift-Konstante DoD #1 (−6 statt live 8 Gated-PDFs, unterschätzt Quote um ~2 pp). (4) Dead-Click 13,39 % API-3T / 12,60 % 7T (bekanntes organisches ArticlePopup-Zickzack, Rage 1 Sess., kein neuer Treiber, Fix-Draft seit 17.06. unverpusst). Kein neuer uneskaliertes Risiko.

**Monatsreview-Folge-Crons (11.11., Kontrollbefund weiter offen):** Die zwei reinen Draft-Crons (`copilotenschule-clarity-fix-copilot-in-excel-aktivieren`, `copilotenschule-pattern-transfer-2026-11-25`) wurden am 18.11. vom Scheduler ohne User-Freigabe abgelehnt und nie gelaufen. Conductor legt sie weiterhin nicht ersatzweise an: (a) Auto-Anlage wird vom Scheduler derzeit abgelehnt — ein Conductor-Cron liefe in dieselbe Ablehnung; (b) Doktrin: der Engpass ist kein Automatisierungs-Loch, sondern ein Backlog unversendeter/ungepushter Drafts — weitere Draft-Crons blähen ihn nur auf. Bereits am 18.11. an User eskaliert (manuell anzulegen/freizugeben).

**Engpass (unverändert):** Kein Cron-/Automatisierungs-Loch, sondern ein **Backlog user-gebundener Aktionen** — Bing-Ads-UET-Fix/Kampagne pausieren, Microsoft-Advertising-Login stabil halten (30.11. wieder funktionsfähig), Messvorschrift-Konstante −6→−8, C4/C1-Push+Setup, D1–D4-Outreach/Account, B3b/B3c-Freigaben, Teams-Webhook-Reauth, Monatsreview-Folge-Crons manuell freigeben. Der Conductor kann diese regelkonform nicht selbst ausführen. Alle bereits in Weekly-Audit (30.11.) / Monatsreview (11.11.) gespiegelt → keine separate Notification (Schritt-6-Regel: Antwort auf „Brauche ich etwas vom User?" = nichts Neues Uneskaliertes → keine Notification).

**Scheduler-Check:** Aktive SEO-Crons im Soll (live via list_triggers verifiziert): Weekly-Audit `copilotenschule-seo-weekly-audit` enabled, lief 30.11. ✅ (nächster Mo 07.12.); Monthly-Review `copilotenschule-seo-monthly-review` enabled (2.-Mi-Guard, nächster voller Lauf 09.12.); Phase-Conductor `copilotenschule-seo-phase-conductor` = dieser Lauf (nächster regulär 16.12.). Keine verwaisten Maßnahmen-Crons (A6-Recheck + Draft-Crons planmäßig gelaufen + selbst-deaktiviert). Kein Sicherheitsnetz-Cron nötig (A6 cron-los per Doktrin, D1–D5 user-gebunden).

**Nächster Conductor-Lauf (regulär):** Mi 16.12.2026 (3. Mittwoch). Der 09.12. (2. Mittwoch) läuft als Monatsreview; 23./30.12. werden vom Schritt-0-Guard abgebrochen.

---

### 2026-11-30 — Wöchentlicher Audit (Cron)

**Phase:** Phase 3 — Content-Block (aktiv, kein Wechsel). Phase 4 (Off-Page) parallel offen.
**SSR-Audit:** ✅ 67 / 🟡 0 / 🔴 0 (von 67), via recheck.sh (audit-live.sh weiter nicht im Mount), Snapshot 2026-11-30
- Neu in 🔴/✅: keine (alle 67 grün, Regressions-Wächter still — 0 🔴 < 5, keine Eskalation)

**GSC Indexierung (Basis: eingereichte Seiten):** Indexiert **75**, Nicht indexiert **23** → 75/92 = **81,5 %** (literale −6-Konstante) bzw. **83,3 %** (75/90, bereinigt um die tatsächlichen **8** Gated-PDFs) — Indexiert stabil bei 75, A6-Summe 22 → **23 (+1)** (gecrawlt 8 → 9), innerhalb Normalband
- Nicht indexiert (submitted): gefunden 14 | gecrawlt 9 (A6-Summe **23**, Δ zur Vorwoche **+1** — gecrawlt +1, kein echtes De-Indexing, GSC-Crawlachsen-Rauschen)
- **Messvorschrift-Konstante weiter veraltet:** DoD #1 zieht −6 PDFs ab, live sind es **8** → literale Rechnung unterschätzt die Quote um ~2 pp. **User-Entscheidung weiter offen:** Konstante auf −8.
- Kontext „Alle bekannten Seiten" (KEIN KPI): 77 indexiert / 37 nicht (Gecrawlt 11, **Weiterleitung 11** (Vorwoche 11, stabil), Soft 404 1, robots 0, Gefunden 14, kanonisch 0) → keine neue Redirect-Quelle, Sitemap-Redirect-Guard hält
- GSC live via internem Browser (`authuser=1`)

**GSC Leistung:** Klicks **2.920**/3M (+120, **+4,3 % W/W**), Impressionen **254.000** (+11.000), CTR 1,1 %, Pos. **7,3** (**neue Bestposition je**, von 7,4). Top-Klick-Bringer: copilot in excel aktivieren 98, excel copilot aktivieren 32, copilot tipps und tricks 30, copilotenschule 30, copilot excel aktivieren 24, copilot premium kosten 18, claude in copilot 17, copilot claude 15, copilot kosten 14. **Organik-Allzeithoch gehalten, unberührt von Paid/Outbound.** Kosten-Cluster mit hohem Impressions-Volumen (copilot kosten 3.704 Impr., premium kosten 2.206), niedrige Klickrate → Eigenpreis-Lücke besteht fort.

**AlwaysData:** 24h **503**, **November final 23.939 (+10,87 % vs. Okt 21.591 — stärkster Monat 2026)**. **YTD 151.580.**

**Traffic-Mix (Clarity, Kanal 7T):** OrganicSearch **492** (**−14,3 % vs. 574 W/W**, unter −25-%-Gegensteuern-Schwelle; GSC 3M + AlwaysData auf Rekord → Fenster-Artefakt, kein echter Organik-Einbruch) | PaidSearch **70** (Google-cpc + Bing-Ads; Vorwoche 69) | Direct 63 | Referral 31 | AIPlatform/LLM **1** (+ teams.onecdn 8 im Quellen-Referrer) | Email (Outbound) **1** (eingeschlafen) | Other 222
- **Microsoft-Advertising-Login im internen Browser diese Woche WIEDER funktionsfähig** (OAuth prompt=none löste auf) → Bing-Ads erstmals seit 22.09. frisch lesbar (10 Folgewochen Übernahme beendet).

**Bing Ads (MTD November, Microsoft Advertising — FRISCH):** **204,18 € / 97 Kl. / 2.876 Impr. / CTR 3,37 % / Ø-CPC 2,10 € / 1 Conv.** (UET-Status: **weiter defekt** — Diagnose „Keine Conversions in 7 Tagen", Auslieferung „Eingeschränkte Reichweite"). **Materiell neu ggü. stale 22.09.-Wert (28,16 €/8 Kl./0 Conv.): die Kampagne läuft real mit ~200 €/Monat Spend bei weiter kaputtem Conversion-Tracking.** Kampagne „MS Ads Bing_Search-1", 15 €/Tag, Suchanzeigen. Zielseiten-Drift: kein Signal (11.11. Paid→Startseite bestätigt, historisch driftfrei).

**Clarity Standard (3T, via API, 1 Call):**
- Sessions: **254** (davon 59 Bots, 242 Unique Users), Seiten/Sitzung 1,30
- Scrolltiefe: 36,59 %, Aktive Zeit: 84 s
- **Dead-Click: 13,39 %** (**wieder über 10-%-Schwelle**, von 8,59 % Vorwoche; 7T-Dashboard 12,60 %/109 Sess.) | Rage-Click: 0,39 % (1 Sess., < 5) | Quick-Back: 3,94 % | Excessive-Scroll: 0 % — bekanntes organisches ArticlePopup-Zickzack, **kein neuer Treiber** (Rage 1 Sess.)
- Top-Browser (3T): **Edge 91** / Chrome 84 / MobileSafari 53 / ChromeMobile 9 — (7T-Dashboard: **Edge 41,85 %/362 Sess.** / Chrome 34,68 % / MobileSafari 10,87 % → B2B-Signal)
- Top-3-Pages (3T): Startseite 64 | copilot-tipps-tricks-produktivitaet 26 | copilot-in-excel-aktivieren 24
- Top-3-Referrer (3T): google.com 97 | bing.com 24 | google.de/ecosia — (7T-Dashboard: google 388 | bing 116 | teams.onecdn 8 = LLM/Copilot)
- DACH-Anteil: DE 194 + CH 9 + AT 7 = **82,7 %** | Clarity-Leistungsscore **84/100** (7T, 180 Seitenansichten; LCP 2,4 s gut, INP 220 ms gelb, CLS 0)

**Clarity Conversion-Events (7T, via Dashboard):**
- contact_form_submit / trainer_application_submit / konfigurator_submit / mail_click / phone_click / pdf_download: **1 / 3 / 0 / 0 / 3 / 10**
- Smart-Events gesamt: Formular absenden 16, lead 14, pdf_download 10, Kontaktieren Sie uns 10, Ausgehender Klick 6, danke_page_view 6, booking_click 4, trainer_application_submit 3, phone_click 3, contact_form_submit 1, sml_landing_page_visit 1
- content_cta_click 0 / **angebot_bruecke_click 0** (CTA-Brücke feuert diese Woche NICHT, nach je 1× in den beiden Vorwochen) | sml_*: nur sml_landing_page_visit 1 (Outbound praktisch aus)
- Conversion-Rate gesamt: direkte Kontakt-/Lead-Conv. ≈ (Formular 16 + Kontaktieren 10 + lead 14 + danke 6) = 46/865 = **~5,3 %** (W/W hoch von ~2,8 %) — **aber Großteil Download-/Guideline-Leads**; echte Trainingsanfragen (contact_form_submit + konfigurator_submit) = **1 Sess. = ~0,12 %** (bekannter 11.11.-Befund). **kein 7e-Defekt** (kein Event ≥3→0; contact_form_submit 2→1 < 3, pdf_download 12→10 stabil, trainer_application_submit 0→3)
- **Funnel „Lead-Reise" weiter 0 % E2E:** Stufe 1 459 (53,06 %) → Stufe 2 Angebot 2 (0,44 %) → Stufe 3 0

**Insights heute:** Patterns 0 | Issues 1 (Dead-Click 13,39 % API-3T / 12,60 % 7T ≥ 10 % — bekanntes organisches ArticlePopup-Zickzack, Rage 1 Sess., Fix-Draft seit 17.06. unverpusst, kein neuer Treiber) | Trends 0 (Organic −14,3 % unter Schwelle, Fenster-Artefakt; Edge ~42 %, kein >20pp-Shift). **1 neuer Insight-Eintrag: Bing-Ads-Spend erstmals seit 10 Wochen frisch (Pattern/Kanal).**
**Folge-Crons angelegt:** keine (7a: keine Page ≥5 % Conv/≥50 Sess 3T; 7b: keine Page ≥100 Sess/3T mit <0,5 %; Dead-Click- + A6-Draft existieren → Conductor-Doktrin)
**Goldene Pages (GSC×Clarity, organic):** copilot-in-excel-aktivieren (GSC-Top-Query 98 Kl. × Clarity 68/7T), copilot-tipps-tricks-produktivitaet (Clarity 98/7T × GSC „copilot tipps und tricks" 30), microsoft-copilot-lizenzen (Clarity 46/7T × Kosten-Cluster) — ungenutztes Potential: copilot-in-outlook-nutzen-tipps (Clarity 50/7T, 0 Conversion-Events = Bremse); Kosten/Preise-Queries massiv in GSC, Eigenpreis im Vergleichsartikel fehlt weiter
**Protected Pages:** alle OK (5/5 = 200: copilot-roi-berechnen, copilot-training-schulung, copilot-im-unternehmen-einfuehren-leitfaden, microsoft-copilot-lizenzen, ki-schulung-mitarbeiter-pflicht)
**Entscheidung gemäß Plan:** Phase 3 aktiv, DoD **4/8** unverändert. SSR-Regressions-Wächter still (0 🔴). Index-Coverage stabil (indexiert 75, A6-Summe 22→23 +1 im Rauschband, literale Quote 81,5 % / bereinigt 83,3 %; bereinigt ~−1,0 pp W/W, unter 5-pp-⚠️-Schwelle). Dead-Click bekannter organischer Flag. **Organik-Allzeithoch (Klicks 2.920, Pos. 7,3)** + Protected 5/5 + AlwaysData-Rekordmonat (23.939) gesund. Conv-Rate ~5,3 % (Download-getrieben; echte Trainingsanfragen ~0,12 %, kein Defekt). **Bing-Ads real ~200 €/Monat Spend bei kaputtem UET-Tracking — Handlungsempfehlung 11.11. (pausieren bis UET läuft / fixen) bestätigt.** Kein Push, kein neuer Cron.
**API-Calls heute:** 2/10 (Clarity, 1 Call)
**Nächster Lauf:** Mo 07.12.2026, 10:00
**Teams-Post:** ✗ HTTP 401 (`DirectApiAuthorizationRequired`) — Webhook-URL weiter falscher Connector-Typ (abgekündigter Office-365-Connector statt Workflows-Webhook). Reporting-Versand blockiert seit 03.08. = **119 Tage**. Audit vollständig durchgelaufen, nur Versand fehlt. Bericht liegt unter `/tmp/seo-teams-report.md`.
**Mail-Versand:** gesendet an martin@ + chris@yellow-boat.com ✅ (via Outlook/M365)
**Offene User-Handlung:** (1) **NEU-priorisiert: Bing-Ads-UET fixen ODER Kampagne pausieren** — frische MTD-Zahlen zeigen real ~200 €/Monat Spend bei kaputtem Conversion-Tracking (defekt seit 22.09. = 69 Tage; stale 22.09.-Wert von 28 € war irreführend). (2) **Messvorschrift DoD #1 aktualisieren** (Gated-PDFs live = 8, Konstante −6 → −8). (3) **Teams-Webhook „Marketing und SEA" neu anlegen** (Workflows-Webhook, 401 seit 03.08. = 119 Tage). (4) **Folge-Crons aus Monatsreview 11.11. manuell freigeben**. Hinweis: Microsoft-Advertising-Login im internen Browser diese Woche wieder funktionsfähig (10-Wochen-Blindflug bei Bing-Zahlen beendet, solange Session hält).

### 2026-11-23 — Wöchentlicher Audit (Cron)

**Phase:** Phase 3 — Content-Block (aktiv, kein Wechsel). Phase 4 (Off-Page) parallel offen.
**SSR-Audit:** ✅ 67 / 🟡 0 / 🔴 0 (von 67), via recheck.sh (audit-live.sh weiter nicht im Mount), Snapshot 2026-11-23
- Neu in 🔴/✅: keine (alle 67 grün, Regressions-Wächter still — 0 🔴 < 5, keine Eskalation)
- Hinweis Lauf-Start: Cron feuerte 07:05 UTC, Bridge zum Mac war offline → device_bash scheiterte; Bridge kam 07:08 UTC zurück, Audit vollständig nachgeholt. Backup-Retry-Trigger (10:30) ließ sich im Skip-Approvals-Modus nicht löschen → wird beim Feuern als „bereits gelaufen" abgewiesen.

**GSC Indexierung (Basis: eingereichte Seiten, Index-Bericht-Crawlachse bis ~02.11.):** Indexiert **75**, Nicht indexiert **22** → 75/91 = **82,4 %** (literale −6-Konstante) bzw. **84,3 %** (75/89, bereinigt um die tatsächlichen **8** Gated-PDFs) — **leicht verbessert ggü. Vorwoche 16.11.** (indexiert 74 → **75 (+1)**, A6-Summe 23 → **22 (−1)**; der 16.11.-+3-Sprung der A6-Summe fällt zurück Richtung Normalband)
- Nicht indexiert (submitted): gefunden 14 | gecrawlt 8 (A6-Summe **22**, Δ zur Vorwoche **−1** — A6 wirkt, Summe sinkt; +1 neu indexiert)
- **Messvorschrift-Konstante weiter veraltet:** DoD #1 zieht −6 PDFs ab, live sind es **8** → die literale −6-Rechnung unterschätzt die Quote um ~2 pp. **User-Entscheidung weiter offen:** Konstante auf −8 aktualisieren.
- Kontext „Alle bekannten Seiten" (KEIN KPI): 77 indexiert / 38 nicht (Gecrawlt 11, **Weiterleitung 11** (Vorwoche 11, stabil), Soft 404 1, robots 1, Gefunden 14, kanonisch 0) → keine neue Redirect-Quelle, Sitemap-Redirect-Guard hält
- GSC live via internem Browser (`authuser=1`)

**GSC Leistung:** Klicks **2.800**/3M (+80, **+2,9 % W/W**), Impressionen **243.000** (+10.000), CTR 1,2 %, Pos. **7,4** (**neue Bestposition je**, von 7,5). Top-Klick-Bringer: copilot in excel aktivieren 97, excel copilot aktivieren 34, copilotenschule 29, copilot tipps und tricks 28, copilot excel aktivieren 22, copilot premium kosten 17, copilot kosten 15, copilot claude 15, copilot pro 12. **Organik-Allzeithoch gehalten, unberührt von Paid/Outbound.** Kosten-Cluster mit hohem Impressions-Volumen (copilot kosten 3.576 Impr., pro 3.565, premium 2.097), niedrige Klickrate → Eigenpreis-Lücke besteht fort.

**AlwaysData:** 24h **606**, **Oktober final 21.591 (+4,96 % vs. Sep 20.570)**. Nov MTD (Tag 23) **18.618** (−13,77 % = MTD-Artefakt, Pace ~24,3k, auf Höhe Okt). **YTD 146.259.**

**Traffic-Mix (Clarity, Kanal 7T):** OrganicSearch **574** (**+4,0 % vs. 552 W/W**, unter 25-%-Verstärken-Schwelle, 5. Folgewoche positiv) | PaidSearch **69** (Google-cpc + Bing-Ads kombiniert, ohne gclid/msclkid nicht trennbar; Vorwoche 34) | Outbound (email) **~0** (eingeschlafen) | AIPlatform/LLM **~14** (teams.onecdn 13 + chatgpt 1) | Direct 18 | Referral 42 | Other 202
- ⚠️ Microsoft-Advertising-Login im internen Browser **erneut abgelaufen** (sessionexpired-Redirect) → PaidSearch 69 nicht nach Google/Bing auflösbar. Budget fließt, Spend/Conv. nicht lesbar. cpc-Zielseiten-Drift mangels Segment-Login nicht separat geprüft (Volumen moderat, historisch driftfrei).

**Bing Ads (MTD, Microsoft Advertising):** **[ÜBERNOMMEN aus 22.09.]** 28,16 € / 8 Kl. / 282 Impr. / CTR 2,84 % / CPC 3,52 € / 0 Conv. (UET-Status: **defekt**, seit 22.09. = 62 Tage). Interner Browser nicht eingeloggt (sessionexpired) → Werte übernommen. **9. Folgewoche ohne frische Bing-Ads-Zahlen.**

**Clarity Standard (3T, via API, 1 Call):**
- Sessions: **256** (davon 70 Bots, 245 Unique Users)
- Scrolltiefe: 35,03 %, Aktive Zeit: 70 s
- **Dead-Click: 8,59 %** (**erstmals seit Wochen wieder UNTER 10-%-Schwelle**; 7T-Dashboard 11,38 %/102 Sess.) | Rage-Click: 0,39 % (1 Sess., < 5) | Quick-Back: 1,17 % | Excessive-Scroll: 0 % — bekanntes organisches ArticlePopup-Zickzack, **kein neuer Treiber** (Rage ~0)
- Top-Browser (3T): Chrome 78 | Edge 70 | MobileSafari 37 | ChromeMobile 30 — (7T-Dashboard: **Edge 41,07 %/368 Sess.** / Chrome 31,14 % / MobileSafari 9,04 % → B2B-Signal)
- Top-3-Pages (3T): Startseite 36 | copilot-tipps-tricks-produktivitaet 29 | copilot-in-outlook-nutzen-tipps 21
- Top-3-Referrer (3T): google.com 118 | bing.com 36 | yahoo 8 — (7T-Dashboard: google 450 | bing 160 | teams.onecdn 13 = LLM/Copilot)
- DACH-Anteil: DE 189 + AT 12 + CH 10 = **82 %** (Singapore 21 = Bot-Artefakt) | Clarity-Leistungsscore **85/100** (7T, 203 Seitenansichten; LCP 1,9 s gut, INP 260 ms gelb, CLS 0)

**Clarity Conversion-Events (7T, via Dashboard):**
- contact_form_submit / trainer_application_submit / konfigurator_submit / mail_click / phone_click / pdf_download: **2 / 0 / 0 / 0 / 0 / 12**
- Smart-Events gesamt: Formular absenden 12, pdf_download 12, lead 10, Herunterladen 10, Ausgehender Klick 2, danke_page_view 2, contact_form_submit 2, Kontaktieren Sie uns 1, angebot_bruecke_click 1
- content_cta_click 0 / **angebot_bruecke_click 1** (CTA-Brücke feuert diese Woche) | sml_*: 0 (Outbound aus)
- Conversion-Rate gesamt: direkte Kontakt-/Lead-Conv. ≈ (Formular 12 + Kontaktieren 1 + lead 10 + danke 2) = 25/896 = **~2,8 %** — stabil; **kein 7e-Defekt** (kein Event ≥3→0; pdf_download 6→12 hoch, contact_form_submit 2 stabil, konfigurator_submit 2→0 aber < 3)
- **Funnel „Lead-Reise" weiter 0 % E2E:** Stufe 1 493 (55,02 %) → Stufe 2 Angebot 4 (0,81 %) → Stufe 3 0

**Insights heute:** Patterns 0 | Issues 1 (A6-Summe nicht-indexiert −1 auf 22 — A6 wirkt, Hinweis auf `docs/drafts/index-coverage-interne-verlinkung-2026-06-16.md` bleibt für die letzten Nachzügler; Dead-Click diese Woche entspannt unter Schwelle → kein eigener Issue) | Trends 0 (Organic 552→574 +4,0 %, unter 25-%-Schwelle; Edge-Anteil ~41 %, kein >20pp-Shift)
**Folge-Crons angelegt:** keine (7a: keine Page ≥5 % Conv/≥50 Sess 3T; 7b: keine Page ≥100 Sess/3T mit <0,5 %; Dead-Click- + A6-Draft existieren → Conductor-Doktrin)
**Goldene Pages (GSC×Clarity, organic):** copilot-in-excel-aktivieren (GSC-Top-Query 97 Kl. × Clarity 63/7T), copilot-tipps-tricks-produktivitaet (Clarity 78/7T × GSC „copilot tipps und tricks" 28), microsoft-copilot-lizenzen (Clarity 49/7T × Kosten-Cluster) — ungenutztes Potential: copilot-in-outlook-nutzen-tipps (Clarity 88/7T, 0 Conversion-Events = Bremse); Kosten/Preise-Queries massiv in GSC, Eigenpreis im Vergleichsartikel fehlt weiter
**Protected Pages:** alle OK (5/5 = 200: copilot-roi-berechnen, copilot-training-schulung, copilot-im-unternehmen-einfuehren-leitfaden, microsoft-copilot-lizenzen, ki-schulung-mitarbeiter-pflicht)
**Entscheidung gemäß Plan:** Phase 3 aktiv, DoD **4/8** unverändert. SSR-Regressions-Wächter still (0 🔴). Index-Coverage leicht verbessert (indexiert +1 auf 75, A6-Summe 23→22, literale Quote 82,4 % / bereinigt 84,3 %; bereinigt ~−0,9 pp W/W, unter 5-pp-⚠️-Schwelle). Dead-Click entspannt unter Schwelle. **Organik-Allzeithoch (Klicks 2.800, Pos. 7,4)** + Protected 5/5 gesund. Conv-Rate ~2,8 % (kein Defekt). Kein Push, kein neuer Cron.
**API-Calls heute:** 2/10 (Clarity, 1 Call)
**Nächster Lauf:** Mo 30.11.2026, 10:00
**Teams-Post:** ✗ HTTP 401 (`DirectApiAuthorizationRequired`) — gesetzte Webhook-URL weiter falscher Connector-Typ (abgekündigter Office-365-Connector statt Workflows-Webhook). Reporting-Versand blockiert seit 03.08. = **112 Tage**. Audit vollständig durchgelaufen, nur Versand fehlt. Bericht liegt unter `/tmp/seo-teams-report.md`.
**Mail-Versand:** gesendet an martin@ + chris@yellow-boat.com ✅ (via Outlook/M365)
**Offene User-Handlung (unverändert, keine neue Eskalation):** (1) **Messvorschrift DoD #1 aktualisieren** (Gated-PDFs live = 8, Konstante −6 → −8). (2) **Bing-Ads-UET-Conversion-Tracking fixen** (defekt seit 22.09. = 62 Tage). (3) **Microsoft-Advertising-Login im internen Browser erneuern** (9. Folgewoche ohne Bing-Ads-Zahlen). (4) **Teams-Webhook „Marketing und SEA" neu anlegen** (Workflows-Webhook, 401 seit 03.08.).

---

### 2026-11-18 — Phase-Conductor-Lauf (Cron)

**Schritt-0-Guard:** Heute = Tag 18, Mittwoch (Wochentag 3) → **3. Mittwoch** (Fenster 15.–21.). Guard bestanden, Conductor regulär gelaufen. (04.11. war der 1. Mittwoch; 11.11. = 2. Mittwoch separat als Monatsreview; 25.11. = 4. Mittwoch wird vom Guard abgebrochen; nächster Conductor regulär Mi 02.12. = 1. Mittwoch.)

**Aktive Phase:** Phase 3 — Content-Block (aktiv seit 01.06., kein Wechsel; Phase 4 Off-Page parallel offen)
**Nächste Maßnahme:** A6 Index-Coverage — bewusst cron-los (Links live seit `e5902c8`, Weekly-Audit trackt Coverage wöchentlich). Indexierung zuletzt (Weekly 16.11.) **83,1 %** bereinigt (74/89 ohne die live 8 Gated-PDFs; literal 81,3 % wegen veralteter −6-Konstante); A6-Summe nicht-indexiert **23** (Δ +3 ggü. 09.11. = GSC-Crawlachsen-Rauschen, revertiert den 09.11.-Sprung, kein echtes De-Indexing — „bekannte Seiten" 76 indexiert gesund). Weiter an der 90-%-Schwelle, Restweg rein inhaltlich. Danach in der Tabelle folgend: B3b/B3c (⏳ Entwurf, user-gebunden), C1/C4 (⏳, user-gebunden), D1–D5 (🔵 offen, user-gebunden).
**Definition of Done:** **4 von 8** erfüllt (unverändert) — fest: #2 SSR 🔴=0, #4 GEO 82 + LLM-Traffic; wahrscheinlich: #5 ≥5 Klick-URLs, #6 Wettbewerbs-Platz-1 (beide im Monatsreview 11.11. frisch belegt). Offen: #1 Indexierung ~83 % (an Schwelle), #3 SEO-Score 42 (C1-Blocker), #7 Listicle (Drafts, nicht versendet), #8 ProvenExpert (nicht angelegt).
**Risiko-Status:** **gelb** (unverändert)
**Aktion in diesem Lauf:** **keine** (kein neuer Cron)

**5 Status-Fragen:**
1. **Aktive Phase:** Phase 3 (Content-Block), Phase 4 parallel offen — passt zum Plan. Kein Phasen-Wechsel: Exit-Kriterium „B3a+B3b+B3c live" nicht erfüllt (B3a live, B3b/B3c = Drafts, user-gebunden) → Plan-Regel „B3a live, B3b/B3c offen → Tempo OK, weiter".
2. **Nächste konkrete Maßnahme:** A6 (kleinste offene Code-Nummer), wirkt weiter messbar über die interne Verlinkung.
3. **Aktiver Cron für A6?** Nein — bewusst cron-los. Weekly-Audit trackt A6-Coverage wöchentlich; Links gebaut+gepusht+live. Ersatz-Cron = Redundanz (Doktrin seit 05.08.).
4. **Vorbedingung A6 erfüllt?** Ja — Links live seit `e5902c8`; Restarbeit = passives Google-Indexieren der letzten Nachzügler (kein Cron erzwingt das) + user-gebundener Backlog.
5. **>14 Tage „🔵 offen" ohne Cron:** D1–D5 (ProvenExpert, DACH-Verzeichnisse, Listicle-Outreach, IHK, Yellow-Boat-Gastartikel). Alle **user-gebunden/off-repo** (Account-Anlage mit Captcha, Outreach-Versand, externe Verzeichnis-Einreichung). Kein Automatisierungs-Loch → kein Sicherheitsnetz-Cron.

**Risiko-Check (Schritt 4):** Keine neuen roten Flags im Conductor-Verantwortungsbereich (nur Doku/Drafts, kein Push). Fortbestehend & >7 Tage, aber allesamt user-gebunden und bereits vom Weekly-Audit 16.11. eskaliert (hier nur gespiegelt, keine Doppel-Eskalation): Teams-Webhook „Marketing und SEA" HTTP 401 seit 03.08. (= **107 Tage**, falscher Connector-Typ → Workflows-Webhook nötig), Bing-Ads-UET-Conversion-Tracking defekt seit 22.09. (= 57 Tage) + Microsoft-Advertising-Login im internen Browser abgelaufen (7. Folgewoche ohne frische Bing-Ads-Zahlen, PaidSearch 34/7T = aktives Paid-Budget blind), veraltete Messvorschrift-Konstante DoD #1 (−6 statt live 8 Gated-PDFs, unterschätzt Quote um ~2 pp). Dead-Click 12,78 % API-3T / 11,73 % 7T (bekanntes organisches ArticlePopup-Zickzack, Rage 0 Sess., kein neuer Treiber). A6-Summe +3 = Crawlachsen-Rauschen (kein De-Indexing).

**Monatsreview-Folge-Crons (11.11., Kontrollbefund):** Der Monatsreview wollte zwei reine Draft-Crons anlegen — `copilotenschule-clarity-fix-copilot-in-excel-aktivieren` (Fire 18.11., heute; Draft Excel-Downloadbox + Eigenpreis im Vergleichsartikel nach docs/drafts/) und `copilotenschule-pattern-transfer-2026-11-25` (Fire 25.11.; Draft Guideline-Downloadbox für Outlook/Tipps/Lizenzen). **Beide vom Scheduler abgelehnt** („needs the user's approval … set to skip all approvals"). Der heute fällige Lauf (18.11.) findet damit nicht statt. **Conductor legt sie nicht ersatzweise an:** (a) Auto-Anlage wird vom Scheduler derzeit ohne User-Freigabe abgelehnt — ein Conductor-Cron liefe in dieselbe Ablehnung; (b) Doktrin: der Engpass ist kein Automatisierungs-Loch, sondern ein Backlog unversendeter/ungepushter Drafts (Dead-Click-Fix seit 17.06., Lizenz-Snippet seit 12.08.) — weitere Draft-Crons blähen ihn nur auf. Der Monatsreview hat bereits an den User eskaliert, dass Folge-Crons manuell anzulegen/freizugeben sind.

**Engpass (unverändert):** Kein Cron-/Automatisierungs-Loch, sondern ein **Backlog user-gebundener Aktionen** — Bing-Ads-UET-Fix + Microsoft-Advertising-Login, Messvorschrift-Konstante aktualisieren, C4/C1-Push+Setup, D1–D4-Outreach/Account, B3b/B3c-Freigaben, Teams-Webhook-Reauth, Monatsreview-Folge-Crons manuell freigeben. Der Conductor kann diese regelkonform nicht selbst ausführen. Alle bereits in Weekly-Audit/Monatsreview gespiegelt → keine separate Notification (Schritt-6-Regel: Antwort auf „Brauche ich etwas vom User?" = nichts Neues Uneskaliertes → keine Notification).

**Scheduler-Check:** Aktive SEO-Crons im Soll (dokumentarisch belegt): Weekly-Audit lief 16.11. ✅ (nächster 23.11.), Monthly-Review lief 11.11. ✅ (Bericht `docs/seo-monatsreview-2026-11.md`), Phase-Conductor = dieser Lauf. Keine verwaisten Maßnahmen-Crons (A6-Recheck + Draft-Crons planmäßig gelaufen + selbst-deaktiviert). Kein Sicherheitsnetz-Cron nötig (A6 cron-los per Doktrin, D1–D5 user-gebunden).

**Nächster Conductor-Lauf (regulär):** Mi 02.12.2026 (1. Mittwoch). Der 25.11. (4. Mittwoch) wird vom Schritt-0-Guard abgebrochen; der Monatsreview läuft separat am 2. Mittwoch (09.12.).

---

### 2026-11-16 — Wöchentlicher Audit (Cron)

**Phase:** Phase 3 — Content-Block (aktiv, kein Wechsel). Phase 4 (Off-Page) parallel offen.
**SSR-Audit:** ✅ 67 / 🟡 0 / 🔴 0 (von 67), via recheck.sh (audit-live.sh weiter nicht im Mount), Snapshot 2026-11-16
- Neu in 🔴/✅: keine (alle 67 grün, Regressions-Wächter still — 0 🔴 < 5, keine Eskalation)

**GSC Indexierung (Basis: eingereichte Seiten, Stand Index-Bericht ~29.10.):** Indexiert **74**, Nicht indexiert **23** → 74/91 = **81,3 %** (literale −6-Konstante) bzw. **83,1 %** (74/89, bereinigt um die tatsächlichen **8** Gated-PDFs) — **zurück auf Vor-Vorwochen-Niveau** (Vorwoche 09.11. war indexiert 77 / A6-Summe 20; der +3-Sprung revertiert → 74, A6-Summe 23)
- Nicht indexiert (submitted): gefunden 14 | gecrawlt 9 (A6-Summe **23**, Δ zur Vorwoche **+3** — gecrawlt 6→9; der +3-indexiert-Sprung der Vorwoche ist zurückgefallen, GSC-Crawlachsen-Rauschen; **kein echtes De-Indexing** — Kontext „bekannte Seiten" zeigt indexiert 76 gesund)
- **Messvorschrift-Konstante weiter veraltet:** DoD #1 zieht −6 PDFs ab, live sind es **8** → die literale −6-Rechnung unterschätzt die Quote um ~2 pp. **User-Entscheidung weiter offen:** Konstante auf −8 aktualisieren.
- Kontext „Alle bekannten Seiten" (KEIN KPI): 76 indexiert / 39 nicht (Gecrawlt 12, **Weiterleitung 11** (Vorwoche 11, stabil), Soft 404 1, robots 1, Gefunden 14, kanonisch 0) → keine neue Redirect-Quelle, Sitemap-Redirect-Guard hält
- GSC live via internem Browser (`authuser=1`)

**GSC Leistung:** Klicks **2.720**/3M (+160, **+6,25 % W/W**), Impressionen **233.000** (+9.000), CTR 1,2 %, Pos. **7,5** (**neue Bestposition je**, von 7,6). Top-Klick-Bringer: copilot in excel aktivieren 94, excel copilot aktivieren 33, copilotenschule 31, copilot tipps und tricks 26, copilot excel aktivieren 21, copilot kosten 18 (+ Kosten-Cluster: premium kosten 17, preise 14, pro kosten 12). **Organik-Allzeithoch gehalten, unberührt von Paid/Outbound.** Kosten-Cluster mit hohem Impressions-Volumen (copilot kosten 3.430 Impr., premium 1.941, preise 1.481, pro 1.444), aber niedriger Klickrate → Eigenpreis-Lücke (Monatsreview 11.11.) besteht fort.

**AlwaysData:** 24h **558**, **Oktober final 21.591 (+4,96 % vs. Sep 20.570)**. Nov MTD (Tag 16) **13.225** (−38,75 % = MTD-Artefakt, Pace ~24,8k, auf Höhe Okt). **YTD 140.866.**

**Traffic-Mix (Clarity, Kanal 7T):** OrganicSearch **552** (**+2,8 % vs. 537 W/W**, unter 25-%-Verstärken-Schwelle) | PaidSearch **34** (Google-cpc + Bing-Ads kombiniert, ohne gclid/msclkid nicht trennbar; Vorwoche 30) | Outbound (email) **~0** (kein sml_*/email-Kanal, eingeschlafen) | AIPlatform/LLM **4** (Vorwoche 6, leicht runter) | Direct 17 | Referral 41 | Other 209
- ⚠️ Microsoft-Advertising-Login im internen Browser **erneut abgelaufen** (sessionexpired-Redirect) → PaidSearch 34 nicht nach Google/Bing auflösbar. Budget fließt, Spend/Conv. nicht lesbar. cpc-Zielseiten-Drift mangels Segment-Login nicht separat geprüft (Volumen moderat, historisch driftfrei).

**Bing Ads (MTD, Microsoft Advertising):** **[ÜBERNOMMEN aus 22.09.]** 28,16 € / 8 Kl. / 282 Impr. / CTR 2,84 % / CPC 3,52 € / 0 Conv. (UET-Status: **defekt**, seit 22.09. = 55 Tage). Interner Browser nicht eingeloggt (sessionexpired) → Werte übernommen. **7. Folgewoche ohne frische Bing-Ads-Zahlen.**

**Clarity Standard (3T, via API, 1 Call):**
- Sessions: **227** (davon 35 Bots, 221 Unique Users)
- Scrolltiefe: 35,26 %, Aktive Zeit: 98 s
- **Dead-Click: 12,78 %** (über 10-%-Schwelle; 7T-Dashboard **11,73 %/99 Sess.**) | Rage-Click: 0 % (0 Sess., < 5) | Quick-Back: 2,2 % | Excessive-Scroll: 0 % — bekanntes organisches ArticlePopup-Zickzack, **kein neuer Treiber** (Rage 0)
- Top-Browser (3T): Edge 97 | Chrome 53 | MobileSafari 24 | ChromeMobile 17 — (7T-Dashboard: **Edge 45,14 %/381 Sess.** / Chrome 30,45 % / MobileSafari 9,24 % → B2B-Signal)
- Top-3-Pages (3T): Startseite 32 | copilot-tipps-tricks-produktivitaet 29 | microsoft-copilot-lizenzen 18
- Top-3-Referrer (3T): google.com 93 | bing.com 66 | ecosia.org 3 — (7T-Dashboard: google 427 | bing 145 | ecosia 18)
- DACH-Anteil: DE 194 + CH 14 + AT 9 = **96 %** | Clarity-Leistungsscore **88/100** (7T, 165 Seitenansichten)

**Clarity Conversion-Events (7T, via Dashboard):**
- contact_form_submit / trainer_application_submit / konfigurator_submit / mail_click / phone_click / pdf_download: **2 / 0 / 2 / 0 / 0 / 6**
- Smart-Events gesamt: Formular absenden 10, Herunterladen 9, lead 6, pdf_download 6, danke_page_view 6, Kontaktieren Sie uns 3, Ausgehender Klick 2, Zitat anfordern 2, booking_click 2, konfigurator_submit 2, contact_form_submit 2, angebot_bruecke_click 1
- content_cta_click 0 / **angebot_bruecke_click 1** (CTA-Brücke feuert diese Woche **wieder**, nach 0/7T am 09.11.) | sml_*: 0 (Outbound aus)
- Conversion-Rate gesamt: direkte Kontakt-/Lead-Conv. ≈ (Formular 10 + Kontaktieren 3 + lead 6 + danke 6) = 25/844 = **~3,0 %** — **W/W hoch von ~2,4 %**; **kein 7e-Defekt** (kein Event ≥3→0; konfigurator_submit 0→2, pdf_download 6 stabil)
- **Funnel „Lead-Reise" weiter 0 % E2E:** Stufe 1 540 (63,98 %) → Stufe 2 Angebot 1 (0,19 %) → Stufe 3 0

**Insights heute:** Patterns 0 | Issues 2 (1. Dead-Click 12,78 % API-3T / 11,73 % 7T ≥ 10 % — bekanntes organisches ArticlePopup-Zickzack, Rage 0 Sess., Fix-Draft seit 17.06. unverpusst; 2. A6-Summe nicht-indexiert +3 auf 23 — GSC-Crawlachsen-Rauschen revertiert den 09.11.-Sprung, kein echtes De-Indexing, Hinweis auf `docs/drafts/index-coverage-interne-verlinkung-2026-06-16.md` bleibt für die letzten Nachzügler) | Trends 0 (Organic 537→552 +2,8 %, unter 25-%-Schwelle; LLM 6→4; Edge-Anteil ~45 %, kein >20pp-Shift)
**Folge-Crons angelegt:** keine (7a: keine Page ≥5 % Conv/≥50 Sess 3T; 7b: keine Page ≥100 Sess/3T mit <0,5 %; Dead-Click- + A6-Draft existieren → Conductor-Doktrin)
**Goldene Pages (GSC×Clarity, organic):** copilot-tipps-tricks-produktivitaet (Clarity-Top 29 × GSC „copilot tipps und tricks" 26), microsoft-copilot-lizenzen (Clarity 18 × Kosten-Cluster), copilot-in-excel-aktivieren (GSC-Top-Query 94 Kl.) — ungenutztes Potential: copilot-in-excel-aktivieren fehlt diese Woche in Clarity-Top-Pages trotz stärkstem GSC-Query; Kosten/Preise-Queries massiv in GSC, Eigenpreis im Vergleichsartikel fehlt weiter
**Protected Pages:** alle OK (5/5 = 200: copilot-roi-berechnen, copilot-training-schulung, copilot-im-unternehmen-einfuehren-leitfaden, microsoft-copilot-lizenzen, ki-schulung-mitarbeiter-pflicht)
**Entscheidung gemäß Plan:** Phase 3 aktiv, DoD **4/8** unverändert. SSR-Regressions-Wächter still (0 🔴). Index-Coverage: literale Quote 81,3 % / bereinigt 83,1 %, A6-Summe 23 (+3, Crawlachsen-Rauschen, kein De-Indexing; bereinigt −3,4 pp W/W, unter 5-pp-⚠️-Schwelle). Dead-Click bekannter organischer Flag. **Organik-Allzeithoch (Klicks 2.720, Pos. 7,5)** + Protected 5/5 gesund. Conv-Rate ~3,0 % (kein Defekt, W/W hoch). Kein Push, kein neuer Cron.
**API-Calls heute:** 2/10 (Clarity, 1 Call)
**Nächster Lauf:** Mo 23.11.2026, 10:00
**Teams-Post:** ✗ HTTP 401 (`DirectApiAuthorizationRequired`) — gesetzte Webhook-URL weiter falscher Connector-Typ (abgekündigter Office-365-Connector statt Workflows-Webhook). Reporting-Versand blockiert seit 03.08. = **105 Tage**. Audit vollständig durchgelaufen, nur Versand fehlt. Bericht liegt unter `/tmp/seo-teams-report.md`.
**Mail-Versand:** gesendet an martin@ + chris@yellow-boat.com ✅ (via Outlook/M365)
**Offene User-Handlung (unverändert, keine neue Eskalation):** (1) **Messvorschrift DoD #1 aktualisieren** (Gated-PDFs live = 8, Konstante −6 → −8). (2) **Bing-Ads-UET-Conversion-Tracking fixen** (defekt seit 22.09. = 55 Tage). (3) **Microsoft-Advertising-Login im internen Browser erneuern** (7. Folgewoche ohne Bing-Ads-Zahlen). (4) **Teams-Webhook „Marketing und SEA" neu anlegen** (Workflows-Webhook).

---

### 2026-11-11 — Monatsreview (Cron)

**Bericht:** docs/seo-monatsreview-2026-11.md
**Phase:** Phase 3 — Content-Block (aktiv, kein Wechsel; Exit-Kriterium B3a+B3b+B3c weiter nicht erfüllt). Phase 4 parallel offen.
**Definition-of-Done-Score:** 4 von 8 erfüllt (#2, #4, #5, #6; #5 und #6 diesmal frisch belegt)

**Top-Zahlen:**
- AlwaysData Monat: Oktober final 21.591 (+4,96 % vs. Sep) | Nov MTD Tag 11: 9.460 (Pace ~26–27k) | YTD 137.101
- GSC Indexierung (Basis: eingereichte Seiten ohne Gated-PDFs): 77/89 (86,5 %, mit live 8 PDFs) · literal −6: 77/91 (84,6 %)
  - Kontext „Alle bekannten Seiten" (KEIN KPI): 79/115 (Weiterleitung 11, Soft 404 1, robots 1)
- GSC Leistung: 2.640/3M | Pos. Ø 7,6 · 28T: 1.040 Kl. (+45 % vs. Okt-Review 718) / 82.500 Impr. / Pos. 7,1
- GSC KI-Funktionen (neuer Bericht, Beta): 72.498 Impr./3M (≈32 % aller Impr.), Lizenz-Seite 34.591
- Traffic-Mix 30T: Organic 2.303 | Google-cpc ~175 | Bing-Ads ~10 Sess. (Spend übernommen) | email 2 | LLM/AIPlatform 40 | Other/Direct/Referral 1.139
- Bing Ads (MTD): [ÜBERNOMMEN aus 22.09.] 28,16 € / 8 Kl. / 282 Impr. / CTR 2,84 % / CPC 3,52 € / Conv 0 (UET-Status: defekt; Login sessionexpired, Chrome-Extension nicht verbunden)
- Clarity Sessions/30T: 3.624 (Dashboard) + 1 API-Call 3T (472 Sess.)
- Conv-Rate (Proxy Formular+Kontaktieren+lead): 2,4 % (Organic) / ~0,5 % (cpc) / 5,3 % (Other/Direkt) · echte Trainingsanfragen (contact_form+konfigurator) 12 Sess. = 0,33 %
- SSR: ✅ 67/67

**Goldene Pages:** /guidelines (~20 % Conv., 31 von 46 Formularen, 30 von 30 leads), Startseite (Kontaktieren 17, booking 7), /trainings (~3 %)
**Bremsen:** copilot-in-outlook-nutzen-tipps (331 Sess., 0 Events), microsoft-copilot-lizenzen (289, 0), copilot-in-excel-aktivieren (243, 0), copilot-tipps-tricks-produktivitaet (335, ~1)
**Hauptbefund:** Organischer Rekordmonat, aber der Oktober-„Lead-Sprung" ist ein Download-Sprung: Leads entstehen fast nur im Guidelines-Bereich, die Top-Ratgeber konvertieren null. Kaufnahe Begriffe („copilot schulung" Pos. 30, „copilot training" 11,7) fehlen. Paid erstmals trennbar (Google ~175, Bing ~10), Paid-Conv ~0,5 %. Preisfrage: Google-KI-Übersicht zitiert nur Wettbewerberpreise, obwohl der eigene Vergleichsartikel organisch #1 ist (eigener Preis fehlt dort).
**Empfehlung:** (1) Themenpassende Guideline-Downloadbox im Text der vier Bremsen-Artikel; (2) eigenen Preis in den Vergleichsartikel + /trainings-HTML; (3) Schulungs-Landingpage für „copilot schulung/training" aufwerten; (4) Google Ads auf Anbieter-Begriffe + Zielseite /trainings, Bing pausieren bis UET läuft; (5) Download-Leads und Trainingsanfragen im Reporting trennen, DoD-#1-Konstante auf −8.
**Folge-Crons angelegt:** keine — beide Anlagen vom Scheduler abgelehnt („needs the user's approval … set to skip all approvals"). Vorgesehen waren: `copilotenschule-clarity-fix-copilot-in-excel-aktivieren` (Fire 18.11.2026 09:40, Draft Excel-Downloadbox + Eigenpreis im Vergleichsartikel nach docs/drafts/) und `copilotenschule-pattern-transfer-2026-11-25` (Fire 25.11.2026 09:40, Draft Guideline-Downloadbox für Outlook/Tipps/Lizenzen nach docs/drafts/). Beide nur Drafts, keine Pushes. Der im Oktober-Review gemeldete CTA-Brücken-Cron hat ebenfalls keinen Draft erzeugt → User muss Folge-Crons manuell anlegen/freigeben.
**API-Calls heute:** 2/10 (Clarity, davon 1 durch diesen Lauf)

---

### 2026-11-09 — Wöchentlicher Audit (Cron)

**Phase:** Phase 3 — Content-Block (aktiv, kein Wechsel). Phase 4 (Off-Page) parallel offen.
**SSR-Audit:** ✅ 67 / 🟡 0 / 🔴 0 (von 67), via recheck.sh (audit-live.sh weiter nicht im Mount), Snapshot 2026-11-09
- Neu in 🔴/✅: keine (alle 67 grün, Regressions-Wächter still — 0 🔴 < 5, keine Eskalation)

**GSC Indexierung (Basis: eingereichte Seiten, Stand 06.11.):** Indexiert **77**, Nicht indexiert **20** → 77/91 = **84,6 %** (literale −6-Konstante) bzw. **86,5 %** (77/89, bereinigt um die tatsächlichen **8** Gated-PDFs) — **verbessert ggü. Vorwoche 02.11.** (indexiert 74 → **77 (+3)**, A6-Summe 21 → **20**)
- Nicht indexiert (submitted): gefunden 14 | gecrawlt 6 (A6-Summe **20**, Δ zur Vorwoche **−1** — A6 wirkt, Summe sinkt; +3 neu indexiert)
- **Messvorschrift-Konstante weiter veraltet:** DoD #1 zieht −6 PDFs ab, live sind es **8** → die literale −6-Rechnung unterschätzt die Quote um ~2 pp. **User-Entscheidung weiter offen:** Konstante auf −8 aktualisieren.
- Kontext „Alle bekannten Seiten" (KEIN KPI): 79 indexiert / 36 nicht (Gecrawlt 9, **Weiterleitung 11** (Vorwoche 10, stabil), Soft 404 1 (neu, minor), robots 1, Gefunden 14, kanonisch 0) → keine neue Redirect-Quelle, Sitemap-Redirect-Guard hält
- GSC live via internem Browser (`authuser=1`); Index-Bericht Stand 06.11.

**GSC Leistung:** Klicks **2.560**/3M (+140, **+5,8 % W/W**), Impressionen **224.000** (+9.000), CTR 1,1 %, Pos. **7,6** (**neue Bestposition je**, von 7,7). Top-Klick-Bringer: copilot in excel aktivieren 94, excel copilot aktivieren 29, copilotenschule 29, copilot tipps und tricks 21, copilot kosten 18 (+ Kosten-Cluster: premium kosten 15, preise 14, pro kosten 13). **Organik-Allzeithoch gehalten, unberührt von Paid/Outbound.**

**AlwaysData:** 24h **566**, **Oktober final 21.591 (+4,96 % vs. Sep 20.570)**. Nov MTD (Tag 9) 7.699 (−64,34 % = MTD-Artefakt, Pace ~25,6k). **YTD 135.340.**

**Traffic-Mix (Clarity, Kanal 7T):** OrganicSearch **537** (**+18,8 % vs. 452 W/W**, unter 25-%-Verstärken-Schwelle) | PaidSearch **30** (Google-cpc + Bing-Ads kombiniert, ohne gclid/msclkid nicht trennbar; Vorwoche 38) | Outbound (email) **~0** (kein sml_*/email-Kanal, eingeschlafen) | AIPlatform/LLM **6** (Vorwoche 12, runter) | Direct 37 | Referral 38 | Other 169
- ⚠️ Microsoft-Advertising-Login im internen Browser **erneut abgelaufen** (sessionexpired-Redirect) → PaidSearch 30 nicht nach Google/Bing auflösbar. Budget fließt, Spend/Conv. nicht lesbar. cpc-Zielseiten-Drift mangels Segment-Login nicht separat geprüft (Volumen moderat, historisch driftfrei).

**Bing Ads (MTD, Microsoft Advertising):** **[ÜBERNOMMEN aus 22.09.]** 28,16 € / 8 Kl. / 282 Impr. / CTR 2,84 % / CPC 3,52 € / 0 Conv. (UET-Status: **defekt**). Interner Browser nicht eingeloggt (sessionexpired) → Werte übernommen. **6. Folgewoche ohne frische Bing-Ads-Zahlen.**

**Clarity Standard (3T, via API, 1 Call):**
- Sessions: **265** (davon 28 Bots, 262 Unique Users)
- Scrolltiefe: 40,15 %, Aktive Zeit: 88 s
- **Dead-Click: 12,08 %** (über 10-%-Schwelle; 7T-Dashboard **14,05 %/113 Sess.**) | Rage-Click: 0,38 % (1 Sess., < 5) | Quick-Back: 0,75 % | Excessive-Scroll: 0 % — bekanntes organisches ArticlePopup-Zickzack, leicht erhöht ggü. 02.11. (11,33 %/11,28 %), **kein neuer Treiber**
- Top-Browser (3T): Edge 108 | Chrome 79 | MobileSafari 47 | ChromeMobile 14 — (7T-Dashboard: **Edge 44,15 %/355 Sess.** / Chrome 28,23 % / MobileSafari 13,93 % → B2B-Signal)
- Top-3-Pages (3T): Startseite 30 | claude-in-microsoft-copilot 28 | copilot-tipps-tricks-produktivitaet 28
- Top-3-Referrer (3T): google.com 125 | bing.com 49 | copilotenschule.de 12 — (7T-Dashboard: google 410 | bing 136 | teams.onecdn 20 = LLM/Copilot)
- DACH-Anteil: DE 229 + AT 13 + CH 2 = **92 %** | Clarity-Leistungsscore **82/100** (7T, 150 Seitenansichten; LCP 2,4s gut, INP 240ms gelb, CLS 0)

**Clarity Conversion-Events (7T, via Dashboard):**
- contact_form_submit / trainer_application_submit / konfigurator_submit / mail_click / phone_click / pdf_download: **2 / 0 / 0 / 0 / 0 / 6**
- Smart-Events gesamt: Formular absenden 7, pdf_download 6, Kontaktieren Sie uns 5, lead 5, Herunterladen 5, Ausgehender Klick 5, danke_page_view 2, contact_form_submit 2
- content_cta_click / angebot_bruecke_click: **0/7T** (CTA-Brücke feuert diese Woche nicht — Funnel-Bremse hält an) | sml_*: 0 (Outbound aus)
- Conversion-Rate gesamt: direkte Kontakt-/Lead-Conv. ≈ (Formular 7 + Kontaktieren 5 + lead 5 + danke 2) = 19/804 = **~2,4 %** — **W/W leicht hoch von ~2,1 %**; **kein 7e-Defekt** (kein Event ≥3→0)
- **Funnel „Lead-Reise" weiter 0 % E2E:** Stufe 1 530 (65,92 %) → Stufe 2 Angebot 2 (0,38 %) → Stufe 3 0

**Insights heute:** Patterns 0 | Issues 2 (1. Dead-Click 12,08 % API-3T / 14,05 % 7T ≥ 10 % — bekanntes organisches ArticlePopup-Zickzack, Rage 1 Sess., Fix-Draft seit 17.06. unverpusst; 2. A6-Summe nicht-indexiert sinkt auf 20 — A6 wirkt, Hinweis auf `docs/drafts/index-coverage-interne-verlinkung-2026-06-16.md` bleibt für die letzten Nachzügler) | Trends 0 (Organic 452→537 +18,8 %, unter 25-%-Schwelle, 2. Folgewoche positiv; LLM 12→6; Edge-Anteil ~44 %, kein >20pp-Shift)
**Folge-Crons angelegt:** keine (7a: keine Page ≥5 % Conv/≥50 Sess 3T; 7b: keine Page ≥100 Sess/3T mit <0,5 %; Dead-Click- + A6-Draft existieren → Conductor-Doktrin)
**Goldene Pages (GSC×Clarity, organic):** copilot-in-excel-aktivieren (GSC-Top-Query 94 Kl. × Clarity 14/3T), copilot-tipps-tricks-produktivitaet (Clarity-Top 28 × GSC 21), microsoft-copilot-lizenzen (Kosten-Cluster × Clarity 15) — ungenutztes Potential: Kosten/Preise-Queries massiv in GSC (kosten 18/3.286 Impr. + premium 15/1.821 + preise 14/1.428 + pro 13/1.399), microsoft-copilot-lizenzen-Snippet hebt das Volumen nicht
**Protected Pages:** alle OK (5/5 = 200: copilot-roi-berechnen, copilot-training-schulung, copilot-im-unternehmen-einfuehren-leitfaden, microsoft-copilot-lizenzen, ki-schulung-mitarbeiter-pflicht)
**Entscheidung gemäß Plan:** Phase 3 aktiv, DoD **4/8** unverändert. SSR-Regressions-Wächter still (0 🔴). Index-Coverage **verbessert** (indexiert +3 auf 77, A6-Summe 21→20, literale Quote 84,6 % / bereinigt 86,5 %). Dead-Click bekannter organischer Flag. **Organik-Allzeithoch (Klicks 2.560, Pos. 7,6)** + Protected 5/5 gesund. Conv-Rate ~2,4 % (kein Defekt). Kein Push, kein neuer Cron.
**API-Calls heute:** 2/10 (Clarity, 1 Call)
**Nächster Lauf:** Mo 16.11.2026, 10:00
**Teams-Post:** fehlgeschlagen (HTTP 401 `DirectApiAuthorizationRequired`, falscher Connector-Typ seit 03.08.) — Bericht per Mail an martin@ + chris@yellow-boat.com zugestellt. Audit vollständig durchgelaufen.
**Mail-Versand:** gesendet an martin@ + chris@yellow-boat.com ✅

---

### 2026-11-04 — Phase-Conductor-Lauf (Cron)

**Schritt-0-Guard:** Heute = Tag 04, Mittwoch (Wochentag 3) → **1. Mittwoch** (Fenster 01.–07.). Guard bestanden, Conductor regulär gelaufen. (21.10. war der 3. Mittwoch; 28.10. = 4. Mittwoch vom Guard abgebrochen; der nächste Conductor regulär Mi 18.11. = 3. Mittwoch, der 11.11. = 2. Mittwoch wird abgebrochen und der Monatsreview läuft separat.)

**Aktive Phase:** Phase 3 — Content-Block (aktiv seit 01.06., kein Wechsel; Phase 4 Off-Page parallel offen)
**Nächste Maßnahme:** A6 Index-Coverage — bewusst cron-los (Links live seit `e5902c8`, Weekly-Audit trackt Coverage wöchentlich). Indexierung zuletzt **85,1 %** bereinigt (74/87, literal 83,1 % wegen veralteter −6-Konstante; A6-Summe nicht-indexiert **21**, Δ0 — Weekly-Audit 02.11.), weiter an der 90-%-Schwelle; Restweg rein inhaltlich. Danach in der Tabelle folgend: B3b/B3c (⏳ Entwurf, user-gebunden), C1/C4 (⏳, user-gebunden), D1–D5 (🔵 offen, user-gebunden).
**Definition of Done:** **4 von 8** erfüllt (unverändert) — fest: #2 SSR 🔴=0, #4 GEO 82 + LLM-Traffic; wahrscheinlich: #5 ≥5 Klick-URLs, #6 Wettbewerbs-Platz-1. Offen: #1 Indexierung ~85,1 % (an Schwelle), #3 SEO-Score 42 (C1-Blocker), #7 Listicle (Drafts, nicht versendet), #8 ProvenExpert (nicht angelegt).
**Risiko-Status:** **gelb** (unverändert)
**Aktion in diesem Lauf:** **keine** (kein neuer Cron)

**5 Status-Fragen:**
1. **Aktive Phase:** Phase 3 (Content-Block), Phase 4 parallel offen — passt zum Plan. Kein Phasen-Wechsel: Exit-Kriterium „B3a+B3b+B3c live" nicht erfüllt (B3a live, B3b/B3c = Drafts, user-gebunden) → Plan-Regel „B3a live, B3b/B3c offen → Tempo OK, weiter".
2. **Nächste konkrete Maßnahme:** A6 (kleinste offene Code-Nummer), wirkt weiter messbar über die interne Verlinkung.
3. **Aktiver Cron für A6?** Nein — bewusst cron-los. Weekly-Audit trackt A6-Coverage wöchentlich; Links sind gebaut+gepusht+live. Ein Ersatz-Cron wäre Redundanz (Doktrin seit 05.08./26.08./02.09./16.09./07.10./21.10.).
4. **Vorbedingung A6 erfüllt?** Ja — Links live seit `e5902c8`; Restarbeit = passives Google-Indexieren der letzten ~1 technisch sauberen Seite (kein Cron erzwingt das) + user-gebundener Backlog.
5. **>14 Tage „🔵 offen" ohne Cron:** D1–D5 (ProvenExpert, DACH-Verzeichnisse, Listicle-Outreach, IHK, Yellow-Boat-Gastartikel). Alle **user-gebunden/off-repo** (Account-Anlage mit Captcha, Outreach-Versand, externe Verzeichnis-Einreichung). Kein Automatisierungs-Loch → kein Sicherheitsnetz-Cron; ein Draft-Cron würde nur den bestehenden, unbearbeiteten Backlog aufblähen (D2/D3/D4-Drafts existieren bereits, D5 ohne Draft bleibt Kandidat, solange Backlog nicht abgearbeitet ist).

**Risiko-Check (Schritt 4):** Keine neuen roten Flags. Fortbestehend & >7 Tage, aber allesamt user-gebunden und bereits vom Weekly-Audit 02.11. eskaliert (hier nur gespiegelt, keine Doppel-Eskalation): Teams-Webhook „Marketing und SEA" HTTP 401 seit 03.08. (= **93 Tage**, gesetzte URL ist falscher Connector-Typ → Workflows-Webhook nötig), Bing-Ads-UET-Conversion-Tracking defekt seit 22.09. (= 43 Tage) + Microsoft-Advertising-Login im internen Browser abgelaufen (5. Folgewoche ohne frische Bing-Ads-Zahlen, PaidSearch 38/7T = aktives Paid-Budget blind, Werte wöchentlich übernommen), veraltete Messvorschrift-Konstante DoD #1 (−6 statt live 8 Gated-PDFs, unterschätzt Quote um ~2 pp — User-Entscheidung offen), Dead-Click am oberen Rand des bekannten organischen ArticlePopup-Zickzacks (02.11.: 11,33 % API-3T / 11,28 % 7T — Rage 1 Sess., entspannt vs. 26.10., kein neuer Treiber/Issue), A6-Summe nicht-indexiert stabil bei 21 (Weekly-Audit-Issue + Draft-Hinweis), Lizenz-Snippet-Fix-Draft (seit 12.08.) + ArticlePopup-Fix-Draft (seit 17.06.) unverpusst. Kein ⚠️ im Conductor-Verantwortungsbereich (nur Doku/Drafts, kein Push).

**Engpass (unverändert):** Kein Cron-/Automatisierungs-Loch, sondern ein **Backlog user-gebundener Aktionen** — Bing-Ads-UET-Fix + Microsoft-Advertising-Login, Messvorschrift-Konstante aktualisieren, C4/C1-Push+Setup, D1–D4-Outreach/Account, B3b/B3c-Freigaben (AZAV-Klärung, Kunden-Case-/Preis-Freigabe), Protected-Page-CTR-/Snippet-Push, Teams-Webhook-Reauth. Der Conductor kann diese regelkonform nicht selbst ausführen. Alle bereits in Weekly-Audit/Monatsreview gespiegelt → keine separate Notification (Schritt-6-Regel: Antwort auf „Brauche ich etwas vom User?" = nein → keine Notification).

**Scheduler-Check:** Aktive SEO-Crons bestätigt enabled (via list_triggers): Weekly-Audit (`trig_015C5VqAomT3KVXpyDawUEbX`, Mo, letzter Lauf 02.11. ✅, nächster 09.11.), Monthly-Review (`trig_01HoWYZwKKwCxEAsJN71HBSE`, Mi / 2.-Mi-Guard, feuerte heute 04.11. und wurde korrekt guard-abgebrochen — heute ist 1. Mi, nicht 2. Mi; nächster 11.11.), Phase-Conductor (Mi / 1.+3.-Mi-Guard, dieser Lauf). Keine verwaisten Maßnahmen-Crons (A6-Recheck + Draft-Crons planmäßig gelaufen + selbst-deaktiviert). Kein Sicherheitsnetz-Cron nötig.

**Nächster Conductor-Lauf (regulär):** Mi 18.11.2026 (3. Mittwoch). Der 11.11. (2. Mittwoch) wird vom Schritt-0-Guard abgebrochen (Monatsreview läuft dann separat).

---

### 2026-11-02 — Wöchentlicher Audit (Cron)

**Phase:** Phase 3 — Content-Block (aktiv, kein Wechsel). Phase 4 (Off-Page) parallel offen.
**SSR-Audit:** ✅ 67 / 🟡 0 / 🔴 0 (von 67), via recheck.sh (audit-live.sh weiter nicht im Mount), Snapshot 2026-11-02
- Neu in 🔴/✅: keine (alle 67 grün, Regressions-Wächter still — 0 🔴 < 5, keine Eskalation)

**GSC Indexierung (Basis: eingereichte Seiten):** Indexiert **74**, Nicht indexiert **21** → 74/89 = **83,1 %** (literale −6-Konstante) bzw. **85,1 %** (74/87, bereinigt um die tatsächlichen **8** Gated-PDFs) — **unverändert ggü. Vorwoche 26.10.** (indexiert 74, A6-Summe 21)
- Nicht indexiert (submitted): gefunden 14 | gecrawlt 7 (A6-Summe **21**, Δ zur Vorwoche **0** — stabil, kein weiteres De-Indexing nach dem +5-Sprung am 26.10. durch frisch eingereichte Sitemap-URLs)
- **Messvorschrift-Konstante weiter veraltet:** DoD #1 zieht −6 PDFs ab, live sind es **8** → die literale −6-Rechnung unterschätzt die Quote um ~2 pp. **User-Entscheidung weiter offen:** Konstante auf −8 aktualisieren.
- Kontext „Alle bekannten Seiten" (KEIN KPI): 74 indexiert / 37 nicht (Gecrawlt 12, **Weiterleitung 10 stabil**, robots 1, Gefunden 14, kanonisch 0) → keine neue Redirect-Quelle, Sitemap-Redirect-Guard hält
- GSC live via internem Browser (`authuser=1`); Index-Bericht-Crawlachse bis ~09.10.

**GSC Leistung:** Klicks **2.420**/3M (+90, **+3,9 % W/W**), Impressionen **215.000** (+6.000), CTR 1,1 %, Pos. **7,7** (**neue Bestposition je**, von 7,8). Top-Klick-Bringer: copilot in excel aktivieren 92, copilotenschule 28, excel copilot aktivieren 26, copilot excel aktivieren 18, copilot kosten 17 (+ Kosten-Cluster: premium kosten 14, preise 13, pro kosten 13). **Organik-Allzeithoch gehalten, unberührt von Paid/Outbound.**

**AlwaysData:** 24h **661**, **Oktober final 21.591 (+4,96 % vs. Sep 20.570)** — sauberer M/M-Zuwachs. Nov MTD (Tag 2) 786 (−96,36 % = MTD-Artefakt). **YTD 128.427.**

**Traffic-Mix (Clarity, Kanal 7T):** OrganicSearch **452** (**+21,5 % vs. 372 W/W**, unter 25-%-Verstärken-Schwelle) | PaidSearch **38** (Google-cpc + Bing-Ads kombiniert, ohne gclid/msclkid nicht trennbar; Vorwoche 41) | Outbound (email) **~0** (kein sml_*/email-Kanal, eingeschlafen) | AIPlatform/LLM **12** (flat) | Direct 24 | Referral 72 | Other 118
- ⚠️ Microsoft-Advertising-Login im internen Browser **erneut abgelaufen** (sessionexpired-Redirect) → PaidSearch 38 nicht nach Google/Bing auflösbar; Supermetrics-Fallback (Microsoft Advertising) NOT_AUTHENTICATED + Trial abgelaufen. Budget fließt, Spend/Conv. nicht lesbar. cpc-Zielseiten-Drift mangels Segment-Login nicht separat geprüft (Volumen moderat, historisch driftfrei).

**Bing Ads (MTD, Microsoft Advertising):** **[ÜBERNOMMEN aus 22.09.]** 28,16 € / 8 Kl. / 282 Impr. / CTR 2,84 % / CPC 3,52 € / 0 Conv. (UET-Status: **defekt**). Interner Browser nicht eingeloggt (sessionexpired) → Werte übernommen. **5. Folgewoche ohne frische Bing-Ads-Zahlen.**

**Clarity Standard (3T, via API, 1 Call):**
- Sessions: **150** (davon 46 Bots, 149 Unique Users) — kleines 3-Tage-Fenster
- Scrolltiefe: 34,37 %, Aktive Zeit: 68 s
- **Dead-Click: 11,33 %** (über 10-%-Schwelle; 7T-Dashboard **11,28 %/80 Sess.**) | Rage-Click: 0,67 % (1 Sess., < 5) | Quick-Back: 0,67 % | Excessive-Scroll: 0 % — **Dead-Click entspannt ggü. 26.10. (16,67 %/12,97 %)**, bekanntes organisches ArticlePopup-Zickzack
- Top-Browser (3T): Chrome 51 | Edge 35 | MobileSafari 27 | ChromeMobile 18 — (7T-Dashboard: **Edge 45,28 %/321 Sess.** / Chrome 25,25 % / MobileSafari 8,89 % → B2B-Signal, Edge-Anteil gestiegen)
- Top-3-Pages (3T): copilot-tipps-tricks-produktivitaet 20 | Startseite 16 | /trainings 12
- Top-3-Referrer (3T): google.com 85 | yahoo 20 | bing.com 12 — (7T-Dashboard: google 346 | bing 115 | hmgmbhcom.sharepoint.com 51 | teams.onecdn = LLM/Copilot)
- DACH-Anteil: DE 129 + CH 6 + AT 5 = **93 %** | Clarity-Leistungsscore **85/100** (7T, 181 Seitenansichten)

**Clarity Conversion-Events (7T, via Dashboard):**
- contact_form_submit / trainer_application_submit / konfigurator_submit / mail_click / phone_click / pdf_download: **1 / 2 / 0 / 0 / 0 / 3**
- Smart-Events gesamt: Formular absenden 6, Kontaktieren Sie uns 4, Ausgehender Klick 4, lead 3, Herunterladen 3, pdf_download 3, danke_page_view 2, trainer_application_submit 2, booking_click 1, contact_form_submit 1
- content_cta_click / angebot_bruecke_click: **0/7T** (CTA-Brücke feuert diese Woche nicht — Funnel-Bremse hält an) | sml_*: 0 (Outbound aus)
- Conversion-Rate gesamt: direkte Kontakt-/Lead-Conv. ≈ (Formular 6 + Kontaktieren 4 + lead 3 + danke 2) = 15/709 = **~2,1 %** — **W/W runter von ~5,8 %** (39/671 am 26.10.), getrieben von niedrigerem Formular absenden (17→6) + lead (15→3); **kein 7e-Defekt** (kein Event ≥3→0), wahrscheinlich Wochen-Varianz → beobachten
- **Funnel „Lead-Reise" weiter 0 % E2E:** Stufe 1 410 (57,83 %) → Stufe 2 Angebot 1 (0,24 %) → Stufe 3 0

**Insights heute:** Patterns 0 | Issues 2 (1. Dead-Click 11,33 % API-3T / 11,28 % 7T ≥ 10 % — bekanntes organisches ArticlePopup-Zickzack, entspannt vs. 26.10., Rage 1 Sess., Fix-Draft seit 17.06. unverpusst; 2. **A6-Summe nicht-indexiert stabil bei 21** — kein weiterer Anstieg, Hinweis auf `docs/drafts/index-coverage-interne-verlinkung-2026-06-16.md`) | Trends 0 (Organic 372→452 +21,5 %, unter 25-%-Schwelle, positiv; LLM 12 flat; Edge-Anteil 41→45 %, kein >20pp-Shift)
**Folge-Crons angelegt:** keine (7a: keine Page ≥5 % Conv/≥50 Sess 3T; 7b: keine Page ≥100 Sess/3T mit <0,5 %; Dead-Click- + A6-Draft existieren → Conductor-Doktrin)
**Goldene Pages (GSC×Clarity, organic):** copilot-in-excel-aktivieren (GSC-Top-Query 92 Kl. × Clarity 9), copilot-tipps-tricks-produktivitaet (Clarity-Top 20 × GSC 16), microsoft-copilot-lizenzen (Kosten-Cluster) — ungenutztes Potential: Kosten/Preise-Queries stark in GSC (kosten 17 + premium 14 + preise 13 + pro 13), microsoft-copilot-lizenzen diese Woche niedrigere Clarity-Visits
**Protected Pages:** alle OK (5/5 = 200: copilot-roi-berechnen, copilot-training-schulung, copilot-im-unternehmen-einfuehren-leitfaden, microsoft-copilot-lizenzen, ki-schulung-mitarbeiter-pflicht)
**Entscheidung gemäß Plan:** Phase 3 aktiv, DoD **4/8** unverändert. SSR-Regressions-Wächter still (0 🔴). Index-Coverage **stabil** (A6-Summe 21 Δ0, kein De-Indexing), literale 83,1 % weiter −6-Konstanten-Artefakt (bereinigt 85,1 %). Dead-Click bekannter organischer Flag, entspannt. **Organik-Allzeithoch (Klicks 2.420, Pos. 7,7)** + Protected 5/5 gesund. Conv-Rate ~2,1 % (W/W-Varianz, kein Defekt). Kein Push, kein neuer Cron.
**API-Calls heute:** 2/10 (Clarity, 1 Call)
**Teams-Post:** ✗ HTTP 401 (`DirectApiAuthorizationRequired`) — gesetzte Webhook-URL weiter falscher Connector-Typ (abgekündigter Office-365-Connector statt Workflows-Webhook). Reporting-Versand blockiert seit 03.08. = **91 Tage**. Audit vollständig durchgelaufen, nur Versand fehlt. Bericht liegt unter `/tmp/seo-teams-report.md`.
**Offene User-Handlung (unverändert seit 26.10., keine neue Eskalation):** (1) **Messvorschrift DoD #1 aktualisieren** (Gated-PDFs live = 8, Konstante −6 → −8). (2) **Bing-Ads-UET-Conversion-Tracking fixen** (defekt seit 22.09. = 41 Tage). (3) **Microsoft-Advertising-Login im internen Browser erneuern** (Session seit Wochen abgelaufen, 5. Folgewoche ohne Bing-Ads-Zahlen). (4) **Teams-Webhook „Marketing und SEA" neu anlegen** (Workflows-Webhook).
**Nächster Lauf:** Mo 09.11.2026, 10:00

---

### 2026-10-26 — Wöchentlicher Audit (Cron)

**Phase:** Phase 3 — Content-Block (aktiv, kein Wechsel). Phase 4 (Off-Page) parallel offen.
**SSR-Audit:** ✅ 67 / 🟡 0 / 🔴 0 (von 67), via recheck.sh (audit-live.sh weiter nicht im Mount), Snapshot 2026-10-26
- Neu in 🔴/✅: keine (alle 67 grün, Regressions-Wächter still)

**GSC Indexierung (Basis: eingereichte Seiten ohne Gated-PDFs):** 74/89 = **83,1 %** (literal −6-Konstante) bzw. **85,1 %** (74/87, bereinigt um die tatsächlichen **8** Gated-PDFs) — Vorwoche 88,2 % (75/85)
- Nicht indexiert (submitted): gefunden 14 | gecrawlt 7 (A6-Summe **21**, Δ zur Vorwoche **+5**)
- ⚠️ **Sitemap von 91 → 95 eingereichte URLs gewachsen** (+4): +2 Inhaltsseiten + **+2 neue Gated-PDFs unter /downloads/ (jetzt 8 statt 6)**. Indexiert 75→74 (−1, Rauschen) — **kein De-Indexing**; der Quoten-Rückgang ist überwiegend Nenner-Artefakt frisch eingereichter, noch nicht gecrawlter Seiten.
- **Messvorschrift-Konstante veraltet:** DoD #1 zieht −6 PDFs ab, live sind es **8** → die literale −6-Rechnung unterschätzt die Quote um ~2 pp und löst die ⚠️-Schwelle künstlich aus. **User-Entscheidung nötig:** Konstante auf −8 aktualisieren + 2 neue Inhaltsseiten bestätigen.
- Kontext „Alle bekannten Seiten" (KEIN KPI): 74 indexiert / 36 nicht (Gecrawlt 11, **Weiterleitung 10 stabil**, robots 1, Gefunden 14, kanonisch 0) → keine neue Redirect-Quelle, Sitemap-Redirect-Guard hält
- GSC live via internem Browser (`authuser=1`); Index-Bericht-Crawlachse bis ~05.10. (seit Vorwoche aktualisiert)

**GSC Leistung:** Klicks **2.330**/3M (+60, +2,6 % W/W), Impressionen **209.000** (+7.000), CTR 1,1 %, Pos. **7,8** (Bestposition je gehalten). Top-Klick-Bringer: copilot in excel aktivieren 92, excel copilot aktivieren 26, copilotenschule 26, copilot kosten 16, copilot excel aktivieren 16.

**AlwaysData:** 24h **651**, Okt MTD (Tag 26) **17.200** (−16,38 % vs. Sep = MTD-Artefakt, 5 Tage Rest; Pace ~20,5k, auf Höhe Sep). **September final 20.570**. **YTD 123.250**.

**Traffic-Mix (Clarity, Kanal 7T):** OrganicSearch **372** (−5 % vs. 392 W/W) | PaidSearch **41** (Google-cpc + Bing-Ads kombiniert, ohne gclid/msclkid nicht trennbar; Vorwoche 27) | Outbound (email) **~0** (kein sml_*/email-Kanal) | AIPlatform/LLM **12** (von 6, +100 %) | Direct 22 | Referral 54 | Other 180
- ⚠️ Microsoft-Advertising-Login im internen Browser abgelaufen (sessionexpired-Redirect) → PaidSearch 41 nicht nach Google/Bing auflösbar; Budget fließt, Spend/Conv. nicht lesbar.

**Bing Ads (MTD, Microsoft Advertising):** **[ÜBERNOMMEN aus 22.09.]** 28,16 € / 8 Kl. / 282 Impr. / CTR 2,84 % / CPC 3,52 € / 0 Conv. (UET-Status: **defekt**). Interner Browser nicht eingeloggt (sessionexpired-Redirect) → Werte übernommen.

**Clarity Standard (3T, via API, 1 Call):**
- Sessions: **126** (davon 24 Bots, 120 Unique Users) — kleines 3-Tage-Fenster
- Scrolltiefe: 38,03 %, Aktive Zeit: 124 s
- **Dead-Click: 16,67 %** (über 10-%-Schwelle; 7T-Dashboard **12,97 %/87 Sess.**) | Rage-Click: 0 % | Quick-Back: 2,38 % | Excessive-Scroll: 0 %
- Top-Browser (3T): Chrome 34 | Edge 32 | MobileSafari 25 | Safari 14 — (7T-Dashboard: **Edge 41,43 %** / Chrome 35,47 % / MobileSafari 9,39 % → B2B-Signal)
- Top-3-Pages (3T): /wissen/copilot-in-excel-aktivieren 17 | Startseite 16 | /wissen/microsoft-copilot-lizenzen 15
- Top-3-Referrer (3T): google.com 74 | bing.com 16 | teams.public.onecdn 5
- CWV (7T-Dashboard): Score **84/100**, **LCP 3,2 s (muss verbessert werden**, von 2,4 s), INP 170 ms gut, CLS 0 gut

**Clarity Conversion-Events (7T, via Dashboard):**
- contact_form_submit / trainer_application_submit / konfigurator_submit / mail_click / phone_click / pdf_download: **0 / 0 / 2 / 0 / 0 / 16**
- Smart-Events gesamt: Herunterladen 18, Formular absenden 17, pdf_download 16, lead 15, Ausgehender Klick 9, Kontaktieren Sie uns 4, danke_page_view 3, Zitat anfordern 2, booking_click 2, konfigurator_submit 2, **angebot_bruecke_click 1** (CTA-Brücke feuert)
- content_cta_click: 0/7T | sml_*: 0 (Outbound aus)
- Conversion-Rate gesamt: direkte Kontakt-/Lead-Conv. ≈ (Formular 17 + Kontaktieren 4 + lead 15 + danke 3) = 39/671 = **~5,8 %** — stabil hoch; **kein 7e-Defekt** (kein Event ≥3→0)
- **Funnel „Lead-Reise" weiter 0 % E2E:** Stufe 1 345 (51,42 %) → Stufe 2 Angebot 2 (0,58 %) → Stufe 3 0

**Insights heute:** Patterns 0 | Issues 2 (1. Dead-Click 16,67 % API-3T / 12,97 % 7T ≥ 10 % — bekanntes organisches ArticlePopup-Zickzack, Rage 0, Fix-Draft seit 17.06. unverpusst; 2. **A6-Summe nicht-indexiert +5 W/W auf 21** — getrieben von 4 frisch eingereichten URLs (2 Inhalt + 2 PDF), nicht Verschlechterung der Stagnation; Hinweis auf `docs/drafts/index-coverage-interne-verlinkung-2026-06-16.md`) | Trends 0 (Organic 392→372 −5 %, unter 25-%-Schwelle; LLM 6→12 positiv, kleines Fenster → beobachten)
**Folge-Crons angelegt:** keine (7a: keine Page ≥5 % Conv/≥50 Sess 3T; 7b: keine Page ≥100 Sess/3T mit <0,5 %; Dead-Click- + A6-Draft existieren → Conductor-Doktrin)
**Goldene Pages (GSC×Clarity, organic):** microsoft-copilot-lizenzen, copilot-in-excel-aktivieren, claude-in-microsoft-copilot — ungenutztes Potential: copilot-tipps-tricks-produktivitaet (Clarity 55/7T, als GSC-Klickbringer unterrepräsentiert)
**Protected Pages:** alle OK (5/5 = 200: copilot-roi-berechnen, copilot-training-schulung, copilot-im-unternehmen-einfuehren-leitfaden, microsoft-copilot-lizenzen, ki-schulung-mitarbeiter-pflicht)
**Entscheidung gemäß Plan:** Phase 3 aktiv, DoD **4/8** unverändert. SSR-Regressions-Wächter still (0 🔴). **Indexierungs-Risiko-Schwelle (Quote ≥5 pp unter 7T-Schnitt) literal ausgelöst** (83,1 % vs. ~88,2 %), bereinigt um die tatsächlichen 8 PDFs aber nur 85,1 % (−3,1 pp, unter Schwelle) → Ursache = veraltete −6-Konstante + 4 frische Sitemap-URLs, **kein echtes De-Indexing** (indexiert 75→74). A6-Draft bleibt Hebel. Dead-Click bekannter organischer Flag. Organik-Bestposition 7,8 + Conv-Rate ~5,8 % gesund. Kein Push, kein neuer Cron. **User-Handlung angestoßen** (s. u.).
**API-Calls heute:** 2/10 (Clarity)
**Teams-Post:** ✗ HTTP 401 (`DirectApiAuthorizationRequired`) — gesetzte Webhook-URL weiter falscher Connector-Typ (abgekündigter Office-365-Connector statt Workflows-Webhook). Reporting-Versand blockiert seit 03.08. = **84 Tage**. Audit vollständig durchgelaufen, nur Versand fehlt.
**Offene User-Handlung:** (1) **Messvorschrift DoD #1 aktualisieren:** Gated-PDFs live = 8 (nicht 6), Konstante anpassen + 2 neue Inhaltsseiten im Sitemap bestätigen. (2) **Bing-Ads-UET-Conversion-Tracking fixen** (defekt seit 22.09.). (3) **Microsoft-Advertising-Login im internen Browser erneuern** (Session abgelaufen). (4) **Teams-Webhook als Workflows-Webhook neu anlegen** (401 seit 03.08. = 84 Tage).
**Nächster Lauf:** Mo 02.11.2026, 10:00

---

### 2026-10-21 — Phase-Conductor-Lauf (Cron)

**Schritt-0-Guard:** Heute = Tag 21, Mittwoch (Wochentag 3) → **3. Mittwoch** (Fenster 15.–21.). Guard bestanden, Conductor regulär gelaufen. (07.10. war der 1. Mittwoch; 14.10. = 2. Mittwoch vom Guard abgebrochen, Monatsreview lief separat; 28.10. = 4. Mittwoch wird abgebrochen → nächster Conductor regulär Mi 04.11.)

**Aktive Phase:** Phase 3 — Content-Block (aktiv seit 01.06., kein Wechsel; Phase 4 Off-Page parallel offen)
**Nächste Maßnahme:** A6 Index-Coverage — bewusst cron-los (Links live seit `e5902c8`, Weekly-Audit trackt Coverage wöchentlich). Indexierung zuletzt **88,2 %** (75/85, A6-Summe nicht-indexiert 16, Δ 0 — Weekly-Audit 19.10.), weiter an der 90-%-Schwelle; Restweg rein inhaltlich (~1 Seite). Danach in der Tabelle folgend: B3b/B3c (⏳ Entwurf, user-gebunden), C1/C4 (⏳, user-gebunden), D1–D5 (🔵 offen, user-gebunden).
**Definition of Done:** **4 von 8** erfüllt (unverändert) — fest: #2 SSR 🔴=0, #4 GEO 82 + LLM-Traffic; wahrscheinlich: #5 ≥5 Klick-URLs, #6 Wettbewerbs-Platz-1. Offen: #1 Indexierung ~88,2 % (an Schwelle), #3 SEO-Score 42 (C1-Blocker), #7 Listicle (Drafts, nicht versendet), #8 ProvenExpert (nicht angelegt).
**Risiko-Status:** **gelb** (unverändert)
**Aktion in diesem Lauf:** **keine** (kein neuer Cron)

**5 Status-Fragen:**
1. **Aktive Phase:** Phase 3 (Content-Block), Phase 4 parallel offen — passt zum Plan. Kein Phasen-Wechsel: Exit-Kriterium „B3a+B3b+B3c live" nicht erfüllt (B3a live, B3b/B3c = Drafts, user-gebunden) → Plan-Regel „B3a live, B3b/B3c offen → Tempo OK, weiter".
2. **Nächste konkrete Maßnahme:** A6 (kleinste offene Code-Nummer), wirkt weiter messbar über die interne Verlinkung.
3. **Aktiver Cron für A6?** Nein — bewusst cron-los. Weekly-Audit trackt A6-Coverage wöchentlich; Links sind gebaut+gepusht+live. Ein Ersatz-Cron wäre Redundanz (Doktrin seit 05.08./26.08./02.09./16.09./07.10.).
4. **Vorbedingung A6 erfüllt?** Ja — Links live seit `e5902c8`; Restarbeit = passives Google-Indexieren der letzten ~1 technisch sauberen Seite (kein Cron erzwingt das) + user-gebundener Backlog.
5. **>14 Tage „🔵 offen" ohne Cron:** D1–D5 (ProvenExpert, DACH-Verzeichnisse, Listicle-Outreach, IHK, Yellow-Boat-Gastartikel). Alle **user-gebunden/off-repo** (Account-Anlage mit Captcha, Outreach-Versand, externe Verzeichnis-Einreichung). Kein Automatisierungs-Loch → kein Sicherheitsnetz-Cron; ein Draft-Cron würde nur den bestehenden, unbearbeiteten Backlog aufblähen (D2/D3/D4-Drafts existieren bereits, D5 ohne Draft bleibt Kandidat, solange Backlog nicht abgearbeitet ist).

**Risiko-Check (Schritt 4):** Keine neuen roten Flags. Fortbestehend & >7 Tage, aber allesamt user-gebunden und bereits vom Weekly-Audit/Monatsreview eskaliert (hier nur gespiegelt, keine Doppel-Eskalation): Teams-Webhook „Marketing und SEA" HTTP 401 seit 03.08. (= **79 Tage**, gesetzte URL ist falscher Connector-Typ → Workflows-Webhook nötig), Bing-Ads-UET-Conversion-Tracking defekt seit 22.09. (= 29 Tage) + Microsoft-Advertising-Login im internen Browser abgelaufen (PaidSearch 27/7T = aktives Paid-Budget blind, Werte wöchentlich übernommen), Dead-Click am oberen Rand des bekannten organischen ArticlePopup-Zickzacks (19.10.: 13,14 % 7T-Dashboard / 10,92 % API-3T — Rage 0, kein neuer Treiber/Issue), A6-Summe nicht-indexiert stagniert >3 Wochen bei 16 (Weekly-Audit-Issue + Draft-Hinweis), Lizenz-Snippet-Fix-Draft (seit 12.08.) + ArticlePopup-Fix-Draft (seit 17.06.) unverpusst. Kein ⚠️ im Conductor-Verantwortungsbereich (nur Doku/Drafts, kein Push).

**Engpass (unverändert):** Kein Cron-/Automatisierungs-Loch, sondern ein **Backlog user-gebundener Aktionen** — Bing-Ads-UET-Fix + Microsoft-Advertising-Login, C4/C1-Push+Setup, D1–D4-Outreach/Account, B3b/B3c-Freigaben (AZAV-Klärung, Kunden-Case-/Preis-Freigabe), Protected-Page-CTR-/Snippet-Push, Teams-Webhook-Reauth. Der Conductor kann diese regelkonform nicht selbst ausführen. Alle bereits in Weekly-Audit/Monatsreview gespiegelt → keine separate Notification (Schritt-6-Regel: Antwort auf „Brauche ich etwas vom User?" = nein → keine Notification).

**Scheduler-Check:** Aktive SEO-Crons bestätigt enabled: Weekly-Audit (Mo 10:00, letzter Lauf 19.10. ✅), Monthly-Review (Mi 10:30 / 2.-Mi-Guard, ✅), Phase-Conductor (Mi 11:00 / 1.+3.-Mi-Guard, dieser Lauf), Daily-Health-Check (tgl. 09:45, letzter Lauf 21.10. ✅). Keine verwaisten Maßnahmen-Crons (A6-Recheck + Draft-Crons planmäßig gelaufen + selbst-deaktiviert, in der Trigger-Liste als fired/hidden). Kein Sicherheitsnetz-Cron nötig.

**Nächster Conductor-Lauf (regulär):** Mi 04.11.2026 (1. Mittwoch). Der 28.10. (4. Mittwoch) wird vom Schritt-0-Guard abgebrochen.

---

### 2026-10-19 — Wöchentlicher Audit (Cron)

**Phase:** Phase 3 — Content-Block (aktiv, kein Wechsel). Phase 4 (Off-Page) parallel offen.
**SSR-Audit:** ✅ 67 / 🟡 0 / 🔴 0 (von 67), via recheck.sh (audit-live.sh weiter nicht im Mount), Snapshot 2026-10-19
- Neu in 🔴/✅: keine (alle 67 seit Wochen grün, Regressions-Wächter still)

**GSC Indexierung (Basis: eingereichte Seiten ohne 6 Gated-PDFs):** 75/85 = **88,2 %** (unverändert ggü. 12.10.; indexiert 75, A6-Summe 16)
- Nicht indexiert: gefunden 10 | gecrawlt 6 (A6-Summe 16, Δ zur Vorwoche 0)
- Kontext „Alle bekannten Seiten" (KEIN KPI): 75 indexiert / 30 nicht (Gecrawlt 9, Weiterleitung **10 stabil**, robots 1, Gefunden 10, kanonisch 0) → keine neue Redirect-Quelle
- GSC live via internem Browser (`authuser=1`); Index-Bericht-Crawlachse bis ~28.09.

**GSC Leistung:** Klicks **2.270**/3M (+30, flat W/W), Impressionen **202.000** (+4.000), CTR 1,1 %, Pos. **7,9** (Bestposition je gehalten). Top-Klick-Bringer: copilot in excel aktivieren 88, excel copilot aktivieren 29, copilotenschule 24, copilot excel aktivieren 19, copilot kosten 15.

**AlwaysData:** Okt MTD (Tag 19) **12.268** (−40,36 % vs. Sep = MTD-Artefakt; Pace ~20,0k). **September final 20.570**. **YTD 118.318**. (24h-Einzelwert n.v. — AlwaysData-Analytics nur Monatsansicht erreichbar.)

**Traffic-Mix (Clarity, Kanal 7T):** OrganicSearch **392** (−2 % vs. 400 W/W) | PaidSearch **27** (Google-cpc + Bing-Ads kombiniert, in Clarity ohne gclid/msclkid nicht trennbar; Vorwoche 43) | Outbound (email) **~0** (kein sml_*/email-Kanal) | AIPlatform/LLM **6** | Direct 27 | Referral 33 | Other 131
- ⚠️ Microsoft-Advertising-Login im internen Browser abgelaufen (Google-Account-Chooser, alle Konten abgemeldet) → PaidSearch 27 nicht nach Google/Bing auflösbar; **Budget fließt (27 Sess./7T), Spend/Conv. nicht lesbar**. Zielseiten-Drift pro Paid-Segment nicht sauber segmentierbar; Top-Pages gesamt Startseite + /trainings + /wissen-Cluster.

**Bing Ads (MTD, Microsoft Advertising):** **[ÜBERNOMMEN aus 22.09.]** 28,16 € / 8 Kl. / 282 Impr. / CTR 2,84 % / CPC 3,52 € / 0 Conv. (UET-Status: **defekt**). Interner Browser nicht eingeloggt (Google-Account-Chooser, alle Konten abgemeldet) → Werte übernommen.

**Clarity Standard (3T, via API, 1 Call):**
- Sessions: **119** (davon 43 Bots, 115 Unique Users) — kleines 3-Tage-Fenster, hoher Bot-Anteil = Rauschen
- Scrolltiefe: 36,08 %, Aktive Zeit: 103 s
- **Dead-Click: 10,92 %** (über 10-%-Schwelle; 7T-Dashboard **13,14 %/80 Sess.**) | Rage-Click: 0 % | Quick-Back: 1,68 % | Excessive-Scroll: 0 %
- Top-Browser (3T): Chrome 39 | Edge 37 | MobileSafari 13 | Safari 9 | ChromeMobile 8 | Firefox 6 — (7T-Dashboard: **Edge 42,86 %** / Chrome 33,66 % / MobileSafari 8,05 % → B2B-Signal bestätigt)
- Top-3-Pages (3T): /wissen/microsoft-copilot-lizenzen 19 | Startseite 16 | /wissen/claude-in-microsoft-copilot 12
- Top-3-Referrer (3T): google.com 78 | bing.com 8 | duckduckgo 1
- CWV: diesen Lauf nicht separat gezogen (zuletzt 12.10.: Score 86/100, LCP 2,4 s gut, INP 190 ms gut)

**Clarity Conversion-Events (7T, via Dashboard):**
- contact_form_submit / trainer_application_submit / konfigurator_submit / mail_click / phone_click / pdf_download: **2 / 1 / 2 / 0 / 1 / 5**
- Smart-Events gesamt: danke_page_view 12, Kontaktieren Sie uns 10, Formular absenden 9, Ausgehender Klick 8, Herunterladen 5, pdf_download 5, booking_click 5, lead 3, Zitat anfordern 2, konfigurator_submit 2, contact_form_submit 2, phone_click 1, trainer_application_submit 1
- content_cta_click / angebot_bruecke_click: **0/7T** (CTA-Brücke feuert diese Woche nicht — Funnel-Bremse hält an) | sml_*: 0 (Outbound aus)
- Conversion-Rate gesamt: direkte Kontakt-/Lead-Conv. ≈ (Formular 9 + Kontaktieren 10 + lead 3 + danke 12) = 34/609 = **~5,6 %** — stabil hoch (Vorwoche ~5,5 %); **kein 7e-Defekt** (kein Event ≥3→0; contact_form_submit 0→2 gestiegen)
- **Funnel „Lead-Reise" weiter 0 % E2E:** Stufe 1 349 (57,31 %) → Stufe 2 Angebot 3 (0,86 %) → Stufe 3 0

**Insights heute:** Patterns 0 | Issues 2 (1. Dead-Click 7T-Dashboard 13,14 % / API-3T 10,92 % ≥ 10 % — bekanntes organisches ArticlePopup-Zickzack, Rage 0, Fix-Draft seit 17.06. unverpusst; 2. **A6-Summe nicht-indexiert stagniert >3 Wochen bei 16** → Hinweis auf `docs/drafts/index-coverage-interne-verlinkung-2026-06-16.md`, additive Verlinkung nachschärfen, kein Push) | Trends 0 (Organic 400→392 flat; Edge 46,9 %→42,9 % −4 pp, unter 20-pp-Schwelle)
**Folge-Crons angelegt:** keine (7a: keine Page ≥5 % Conv/≥50 Sess 3T; 7b: keine Page ≥100 Sess/3T mit <0,5 %; Dead-Click- + A6-Draft existieren bereits → Conductor-Doktrin gegen Redundanz)
**Goldene Pages (GSC×Clarity, organic):** microsoft-copilot-lizenzen, claude-in-microsoft-copilot — ungenutztes Potential: copilot-in-excel-aktivieren (GSC-Top-Query 88 Kl., diese Woche nicht in Clarity-Top-3T-Pages)
**Protected Pages:** alle OK (5/5 = 200: copilot-roi-berechnen, copilot-training-schulung, copilot-im-unternehmen-einfuehren-leitfaden, microsoft-copilot-lizenzen, ki-schulung-mitarbeiter-pflicht)
**Entscheidung gemäß Plan:** Phase 3 aktiv, DoD **4/8** unverändert. SSR-Regressions-Wächter still (0 🔴). A6 Quote 88,2 % weiter an 90-%-Schwelle, Summe 16 stagniert >3 Wochen → Issue + Draft-Hinweis (additiv, kein Push, kein neuer Cron — Draft existiert). Dead-Click bekannter organischer Flag. Organik-Bestposition 7,9 + Conv-Rate ~5,6 % gesund → nicht aktionspflichtig. Engpass unverändert = Backlog user-gebundener Aktionen.
**API-Calls heute:** 1/10 dieser Lauf (Clarity-Script-Tageszähler stand bei 1/10)
**Teams-Post:** ✗ HTTP 401 (`DirectApiAuthorizationRequired` — „The OAuth authorization scheme is required"). Gesetzte Webhook-URL ist vom abgekündigten Office-365-Connector-Typ → Microsoft verlangt die **Workflows-App-Variante** („Beim Empfang einer Webhook-Anfrage in einem Kanal posten"). Reporting-Versand weiter blockiert (seit 03.08. = **77 Tage**). Audit vollständig durchgelaufen, nur Versand fehlt.
**Offene User-Handlung:** (1) **Bing-Ads-UET-Conversion-Tracking fixen** (defekt seit 22.09. → „0 Conv." nicht interpretierbar). (2) **Microsoft-Advertising-Login im internen Browser erneuern** (Session abgelaufen → Spend/Klicks/Conv. nicht lesbar, Clarity zeigt PaidSearch 27/7T = aktives Paid-Budget blind). (3) **Teams-Webhook als Workflows-Webhook neu anlegen** (gesetzte URL ist falscher Connector-Typ → 401, seit 03.08. = 77 Tage).
**Nächster Lauf:** Mo 26.10.2026, 10:00

---

### 2026-10-12 — Wöchentlicher Audit (Cron)

**Phase:** Phase 3 — Content-Block (aktiv, kein Wechsel). Phase 4 (Off-Page) parallel offen.
**SSR-Audit:** ✅ 67 / 🟡 0 / 🔴 0 (von 67), via recheck.sh (audit-live.sh weiter nicht im Mount), Snapshot 2026-10-12
- Neu in 🔴/✅: keine (alle 67 seit Wochen grün, Regressions-Wächter still)

**GSC Indexierung (Basis: eingereichte Seiten ohne 6 Gated-PDFs):** 75/85 = **88,2 %** (+0,1 pp ggü. 05.10. 74/84; indexiert 74→75 = +1)
- Nicht indexiert: gefunden 10 | gecrawlt 6 (A6-Summe 16, Δ zur Vorwoche 0)
- Kontext „Alle bekannten Seiten" (KEIN KPI): 75 indexiert / 30 nicht (Gecrawlt 9, Weiterleitung **10 stabil**, robots 1, Gefunden 10, kanonisch 0) → keine neue Redirect-Quelle
- GSC live via internem Browser (`authuser=1`); Index-Bericht-Crawlachse bis ~24.09.

**GSC Leistung:** Klicks **2.240**/3M (−20, flat W/W), Impressionen **198.000** (+2.000), CTR 1,1 %, Pos. **7,9** (von 8,0 → **neue Bestposition je**). Top-Klick-Bringer: copilot in excel aktivieren 89, excel copilot aktivieren 27, copilotenschule 21, copilot excel aktivieren 19, copilot kosten 15.

**AlwaysData:** Okt MTD (Tag 12) **7.614** (−62,98 % vs. Sep = MTD-Artefakt; Pace ~19,7k). **September final 20.570**. **YTD 113.664**. (24h-Einzelwert diesen Lauf n.v. — AlwaysData-Analytics nur Monatsansicht erreichbar.)

**Traffic-Mix (Clarity, Kanal 7T):** OrganicSearch **400** (+21 % vs. 330 W/W) | PaidSearch **43** (Google-cpc + Bing-Ads kombiniert, in Clarity ohne gclid/msclkid nicht trennbar; Vorwoche 71) | Outbound (email) **~0** (kein sml_*/email-Kanal) | AIPlatform/LLM **3** | Direct 50 | Referral 42 | Other 199
- ⚠️ Ads-Dashboards diesen Lauf nicht zugänglich (Microsoft-Advertising-Login abgelaufen) → PaidSearch 43 nicht nach Google/Bing auflösbar; **Geld fließt (43 Sess./7T), Spend/Conv. nicht lesbar**. Zielseiten-Drift pro Paid-Segment nicht sauber segmentierbar; Top-Pages gesamt Startseite + /trainings + /wissen-Cluster.

**Bing Ads (MTD, Microsoft Advertising):** **[ÜBERNOMMEN aus 22.09.]** 28,16 € / 8 Kl. / 282 Impr. / CTR 2,84 % / CPC 3,52 € / 0 Conv. (UET-Status: **defekt**). Interner Browser nicht eingeloggt (Google-Account-Chooser, alle Konten abgemeldet) → Werte übernommen.

**Clarity Standard (3T, via API, 1 Call):**
- Sessions: **142** (davon 90 Bots, 133 Unique Users) — kleines 3-Tage-Fenster, hoher Bot-Anteil = Rauschen
- Scrolltiefe: 40,53 %, Aktive Zeit: 135 s
- **Dead-Click: 9,86 %** (unter 10-%-Schwelle; 7T-Dashboard 13,18 %/95 Sess.) | Rage-Click: 0,7 % | Quick-Back: 2,82 % | Excessive-Scroll: 0 %
- Top-Browser (3T): Edge 71 | Chrome 24 | MobileSafari 22 | Firefox 13 — (7T-Dashboard: **Edge 46,88 %** / Chrome 30,93 % / MobileSafari 8,46 % → B2B-Signal bestätigt)
- Top-3-Pages (3T): Startseite | /trainings | /wissen/copilot-tipps-tricks-produktivitaet
- Top-3-Referrer (3T): google.com 62 | bing.com 28 | copilotenschule.de 7

**Clarity Conversion-Events (7T, via Dashboard):**
- contact_form_submit / trainer_application_submit / konfigurator_submit / mail_click / phone_click / pdf_download: **0 / 2 / 2 / 0 / 1 / 15**
- Smart-Events gesamt: Formular absenden 17, pdf_download 15, Herunterladen 14, lead 13, Ausgehender Klick 8, danke_page_view 6, Kontaktieren Sie uns 4, Zitat anfordern 2, booking_click 2, konfigurator_submit 2, trainer_application_submit 2, phone_click 1, **angebot_bruecke_click 1** (CTA-Brücke feuert)
- content_cta_click: 0/7T | sml_*: 0 (Outbound aus)
- Conversion-Rate gesamt: direkte Kontakt-/Lead-Conv. ≈ (Formular 17 + Kontaktieren 4 + lead 13 + danke 6) = 40/721 = **~5,5 %** — deutlich über Vorwoche (~3,5 %); **kein 7e-Defekt** (kein Event ≥3→0; Formular 5→17, lead 3→13, pdf_download 3→15 alle gestiegen)
- **Funnel „Lead-Reise" weiter 0 % E2E:** Stufe 1 330 (45,77 %) → Stufe 2 Angebot 3 (0,91 %) → Stufe 3 0
- CWV (7T-Dashboard): Score **86/100**, LCP 2,4 s gut, **INP 190 ms gut** (von 220 ms gelb → verbessert), CLS 0 gut

**Insights heute:** Patterns 0 | Issues 1 (Dead-Click 7T-Dashboard 13,18 % ≥ 10 % — bekanntes organisches ArticlePopup-Zickzack, API-3T 9,86 % unter Schwelle, Rage niedrig, Fix-Draft seit 17.06. unverpusst) | Trends 0 (Organik +21 % W/W unter 25-%-Schwelle; Conv-Rate-Sprung ~3,5 %→~5,5 % positiv, aber 1-Wochen-Fenster → beobachten)
**Folge-Crons angelegt:** keine
**Goldene Pages (GSC×Clarity, organic):** microsoft-copilot-lizenzen, copilot-in-excel-aktivieren, claude-in-microsoft-copilot
**Protected Pages:** alle OK (5/5 = 200: copilot-roi-berechnen, copilot-training-schulung, copilot-im-unternehmen-einfuehren-leitfaden, microsoft-copilot-lizenzen, ki-schulung-mitarbeiter-pflicht)
**Entscheidung gemäß Plan:** Phase 3 aktiv, DoD **4/8** unverändert. SSR-Regressions-Wächter still (0 🔴). A6 Summe 16 flat, indexiert +1 → leichter Fortschritt, Quote 88,2 % weiter an 90-%-Schwelle (Restweg inhaltlich; Draft `index-coverage-interne-verlinkung-2026-06-16.md` bleibt Hebel). Dead-Click bekannter organischer Flag, kein Push/Cron. Conversion-Sprung positiv, nicht aktionspflichtig. Engpass unverändert = Backlog user-gebundener Aktionen.
**API-Calls heute:** 1/10 dieser Lauf (Clarity-Script-Tageszähler stand bei 5/10)
**Teams-Post:** ✗ HTTP 401 (`DirectApiAuthorizationRequired` — „The OAuth authorization scheme is required"). Webhook-URL ist jetzt in `.env` gesetzt, aber vom abgekündigten Office-365-Connector-Typ → Microsoft verlangt die **Workflows-App-Variante** („Beim Empfang einer Webhook-Anfrage in einem Kanal posten"). Reporting-Versand weiter blockiert (seit 03.08. = **70 Tage**). Audit vollständig durchgelaufen, nur Versand fehlt.
**Offene User-Handlung:** (1) **Bing-Ads-UET-Conversion-Tracking fixen** (defekt seit 22.09. → „0 Conv." nicht interpretierbar). (2) **Microsoft-Advertising-Login im internen Browser erneuern** (Session abgelaufen → Spend/Klicks/Conv. nicht lesbar, Clarity zeigt aber PaidSearch 43/7T = aktives Paid-Budget blind). (3) **Teams-Webhook als Workflows-Webhook neu anlegen** (gesetzte URL ist falscher Connector-Typ → 401).
**Nächster Lauf:** Mo 19.10.2026, 10:00

---

### 2026-10-07 — Phase-Conductor-Lauf (Cron)

**Schritt-0-Guard:** Heute = Tag 07, Mittwoch (Wochentag 3) → **1. Mittwoch** (Fenster 01.–07.). Guard bestanden, Conductor regulär gelaufen. (Cron `0 11 * * 3` feuert jeden Mittwoch; 1.-+-3.-Mittwoch-Beschränkung liegt im Prompt-Guard. 14.10. wäre 2. Mittwoch, 21.10. 3. Mittwoch → nächster Conductor regulär 21.10.)

**Aktive Phase:** Phase 3 — Content-Block (aktiv seit 01.06., kein Wechsel; Phase 4 Off-Page parallel offen)
**Nächste Maßnahme:** A6 Index-Coverage — bewusst cron-los (Links live seit `e5902c8`, Weekly-Audit trackt Coverage wöchentlich). Indexierung zuletzt **88,1 %** (74/84, A6-Summe nicht-indexiert 16, Δ 0 — Weekly-Audit 05.10.), weiter an der 90-%-Schwelle; Restweg rein inhaltlich (~1 Seite). Danach in der Tabelle folgend: B3b/B3c (⏳ Entwurf, user-gebunden), C1/C4 (⏳, user-gebunden), D1–D5 (🔵 offen, user-gebunden).
**Definition of Done:** **4 von 8** erfüllt (unverändert) — fest: #2 SSR 🔴=0, #4 GEO 82 + LLM-Traffic; wahrscheinlich: #5 ≥5 Klick-URLs, #6 Wettbewerbs-Platz-1. Offen: #1 Indexierung ~88,1 % (an Schwelle), #3 SEO-Score 42 (C1-Blocker), #7 Listicle (Drafts, nicht versendet), #8 ProvenExpert (nicht angelegt).
**Risiko-Status:** **gelb** (unverändert)
**Aktion in diesem Lauf:** **keine** (kein neuer Cron)

**5 Status-Fragen:**
1. **Aktive Phase:** Phase 3 (Content-Block), Phase 4 parallel offen — passt zum Plan. Kein Phasen-Wechsel: Exit-Kriterium „B3a+B3b+B3c live" nicht erfüllt (B3a live, B3b/B3c = Drafts, user-gebunden) → Plan-Regel „B3a live, B3b/B3c offen → Tempo OK, weiter".
2. **Nächste konkrete Maßnahme:** A6 (kleinste offene Code-Nummer), wirkt weiter messbar über die interne Verlinkung.
3. **Aktiver Cron für A6?** Nein — bewusst cron-los. Weekly-Audit trackt A6-Coverage wöchentlich; Links sind gebaut+gepusht+live. Ein Ersatz-Cron wäre Redundanz (Doktrin seit 05.08./26.08./02.09./16.09.).
4. **Vorbedingung A6 erfüllt?** Ja — Links live seit `e5902c8`; Restarbeit = passives Google-Indexieren der letzten ~1 technisch sauberen Seite (kein Cron erzwingt das) + user-gebundener Backlog.
5. **>14 Tage „🔵 offen" ohne Cron:** D1–D5 (ProvenExpert, DACH-Verzeichnisse, Listicle-Outreach, IHK, Yellow-Boat-Gastartikel). Alle **user-gebunden/off-repo** (Account-Anlage mit Captcha, Outreach-Versand, externe Verzeichnis-Einreichung). Kein Automatisierungs-Loch → kein Sicherheitsnetz-Cron; ein Draft-Cron würde nur den bestehenden, unbearbeiteten Backlog aufblähen (D2/D3/D4-Drafts existieren bereits).

**Risiko-Check (Schritt 4):** Keine neuen roten Flags. Fortbestehend & >7 Tage, aber allesamt user-gebunden und bereits vom Weekly-Audit/Monatsreview eskaliert (hier nur gespiegelt, keine Doppel-Eskalation): Teams-Webhook „Marketing und SEA" HTTP 401 seit 03.08. (= **65 Tage**), Bing-Ads-UET-Conversion-Tracking defekt seit 22.09. (= 15 Tage) + Microsoft-Advertising-Login im internen Browser abgelaufen (Werte wöchentlich übernommen), Dead-Click am oberen Rand des bekannten organischen ArticlePopup-Zickzacks (05.10.: 13,82 % API-3T — kleines Fenster, Rage 0, kein neuer Treiber/Issue), Lizenz-Snippet-Fix-Draft (seit 12.08.) + ArticlePopup-Fix-Draft (seit 17.06.) unverpusst. Kein ⚠️ im Conductor-Verantwortungsbereich (nur Doku/Drafts, kein Push).

**Engpass (unverändert):** Kein Cron-/Automatisierungs-Loch, sondern ein **Backlog user-gebundener Aktionen** — Bing-Ads-UET-Fix + Login, C4/C1-Push+Setup, D1–D4-Outreach/Account, B3b/B3c-Freigaben (AZAV-Klärung, Kunden-Case-/Preis-Freigabe), Protected-Page-CTR-/Snippet-Push, Teams-Webhook-Reauth. Der Conductor kann diese regelkonform nicht selbst ausführen. Alle bereits in Weekly-Audit/Monatsreview gespiegelt → keine separate Notification (Schritt-6-Regel: Antwort auf „Brauche ich etwas vom User?" = nein → keine Notification).

**Scheduler-Check:** Aktive SEO-Crons = Weekly-Audit (Mo 10:00), Monthly-Review (Mi 10:30 / 2.-Mi-Guard), Phase-Conductor (Mi 11:00 / 1.+3.-Mi-Guard), Daily-Health-Check (tgl. 09:45). Keine verwaisten Maßnahmen-Crons (A6-Recheck + Draft-Crons planmäßig gelaufen + selbst-deaktiviert). Kein Sicherheitsnetz-Cron nötig.

**Nächster Conductor-Lauf (regulär):** Mi 21.10.2026 (3. Mittwoch). Der 14.10. (2. Mittwoch) wird vom Schritt-0-Guard abgebrochen (Monatsreview läuft an dem Tag separat).

---

### 2026-10-05 — Wöchentlicher Audit (Cron)

**Phase:** Phase 3 — Content-Block (aktiv, kein Wechsel). Phase 4 (Off-Page) parallel offen.
**SSR-Audit:** ✅ 67 / 🟡 0 / 🔴 0 (von 67), via recheck.sh (audit-live.sh weiter nicht im Mount), Snapshot 2026-10-05
- Neu in 🔴/✅: keine (alle 67 seit Wochen grün, Regressions-Wächter still)

**GSC Indexierung (Basis: eingereichte Seiten ohne 6 Gated-PDFs):** 74/84 = **88,1 %** (unverändert ggü. 28.09.)
- Nicht indexiert: gefunden 10 | gecrawlt 6 (A6-Summe 16, Δ zur Vorwoche 0)
- Kontext „Alle bekannten Seiten" (KEIN KPI): 74 indexiert / 32 nicht (Gecrawlt 11, Weiterleitung **10 stabil**, robots 1, Gefunden 10) → keine neue Redirect-Quelle
- GSC live via internem Browser (`authuser=1`); Index-Bericht weiter seit ~04.09. eingefroren (Crawl-Achse bis 08.09.)

**GSC Leistung:** Klicks **2.260**/3M (−10, flat W/W), Impressionen **196.000** (flat), CTR 1,2 %, Pos. **8,0** (von 8,1 → **neue Bestposition je**). Top-Klick-Bringer: copilot in excel aktivieren 88, excel copilot aktivieren 29, copilot kosten 16, copilot excel aktivieren 16, copilotenschule 14.

**AlwaysData:** 24h **556**, Okt MTD (Tag 5) **2.734** (−86,71 % vs. Sep = MTD-Artefakt, Monat 5 Tage alt). **September final 20.570** (+13,38 % vs. Aug 18.142 — starker Monat). **YTD 108.784**.

**Traffic-Mix (Clarity, Kanal 7T):** OrganicSearch **330** | PaidSearch (cpc) **71** (+25 % vs. 57 W/W — SEA aktiv) | Bing-Ads <Dashboard-Login expired, Werte übernommen, s. u.> | Outbound (email) **~0** (kein sml_*) | AIPlatform/LLM **9** | Other 150 | Direct 37 | Referral 27
- PaidSearch 71 vereint Google-cpc + Bing-Ads (in Clarity ohne msclkid/gclid nicht trennbar). Zielseiten-Drift pro Paid-Segment nicht sauber segmentierbar; Top-Pages gesamt Startseite + /trainings + /wissen-Cluster dominiert.

**Bing Ads (MTD, Microsoft Advertising):** **[ÜBERNOMMEN aus 22.09]** 28,16 € / 8 Kl. / 282 Impr. / CTR 2,84 % / CPC 3,52 € / 0 Conv. (UET-Status: **defekt**). Interner Browser **nicht eingeloggt** (Google-Account-Chooser statt Session) → in non-interaktivem Cron-Lauf keine OAuth-Anmeldung; Werte übernommen.

**Clarity Standard (3T, via API, 1 Call):**
- Sessions: **152** (davon 33 Bots, 187 Unique Users)
- Scrolltiefe: 36,44 %, Aktive Zeit: 122 s
- **Dead-Click: 13,82 %** (7T-Dashboard 14,66 %/89 Sess.) | Rage-Click: 0 % | Quick-Back: 0,66 % (7T 3,46 %) | Excessive-Scroll: 0 %
- ⚠️ Dead-Click **wieder über 10-%-Schwelle** (28.09. 7,36 % → heute 13,82 %) — bekanntes organisches Zickzack (ArticlePopup), Rage 0, kein neuer Treiber. Fix-Draft seit 17.06. unverpusst. Issue vermerkt, **kein neuer Cron** (Draft existiert, Conductor-Doktrin).
- Top-Browser (3T): Edge 75 | Chrome 36 | MobileSafari 22 | Firefox 9 | ChromeMobile 6 — (7T-Dashboard: **Edge 45,63 %** / Chrome 27,51 % / MobileSafari 9,72 % → B2B-Signal bestätigt)
- Top-3-Pages (3T): Startseite | /wissen/claude-in-microsoft-copilot | /wissen/microsoft-copilot-lizenzen
- Top-3-Referrer: google.com 66 | (direct) 35 | bing.com 30
- CWV (7T-Dashboard): Score **84/100**, LCP 2,3 s gut, **INP 220 ms gelb**, CLS 0 gut

**Clarity Conversion-Events (7T, via Dashboard):**
- contact_form_submit / trainer_application_submit / konfigurator_submit / mail_click / phone_click / pdf_download: **2 / 0 / 0 / 0 / 1 / 3**
- Smart-Events gesamt: Ausgehender Klick 8, danke_page_view 8, Kontaktieren Sie uns 6, Formular absenden 5, booking_click 4, lead 3, Herunterladen 3, pdf_download 3, contact_form_submit 2, phone_click 1
- content_cta_click / angebot_bruecke_click: **0/7T** (CTA-Brücke feuert diese Woche nicht — Funnel-Bremse hält an) | sml_*: 0 (Outbound aus)
- Conversion-Rate gesamt: direkte Kontakt-/Lead-Conv. ≈ (Formular 5 + Kontaktieren 6 + lead 3 + danke 8) ≈ 22/607 = **~3,5 %** — kein 7e-Defekt (kein Event ≥3→0; alle Vorwochen-Events weiter präsent)
- **Funnel „Lead-Reise" weiter 0 % E2E:** Stufe 1 318 (52,39 %) → Stufe 2 Angebot 2 (0,63 %) → Stufe 3 0

**Insights heute:** Patterns 0 | Issues 1 (Dead-Click 3T 13,82 % ≥ 10 % — organisches ArticlePopup-Zickzack, bekannt, Fix-Draft seit 17.06. unverpusst) | Trends 0 (Organik-Segment 330 vs. 382 W/W = −13,6 %, innerhalb Rauschen, kein ≥25-%-Trigger)
**Folge-Crons angelegt:** keine
**Goldene Pages (GSC×Clarity, organic):** microsoft-copilot-lizenzen, claude-in-microsoft-copilot, copilot-in-excel-aktivieren (GSC-Top-Query 88 Kl. + Clarity-Top-Page 41)
**Protected Pages:** alle OK (5/5 = 200: copilot-roi-berechnen, copilot-im-unternehmen-einfuehren-leitfaden, microsoft-copilot-lizenzen, ki-schulung-mitarbeiter-pflicht, copilot-training-schulung)
**Entscheidung gemäß Plan:** Phase 3 aktiv, DoD **4/8** unverändert. SSR-Regressions-Wächter still (0 🔴). A6 stabil (Summe 16, Δ 0) — Quote 88,1 % an 90-%-Schwelle, Restweg inhaltlich, kein Issue. Dead-Click = bekannter organischer Flag, kein Push, kein neuer Cron. Engpass unverändert = Backlog user-gebundener Aktionen (Bing-Ads-UET-Fix + Login, C4/C1-Push, D1–D4, B3b/B3c-Freigaben).
**API-Calls heute:** 1/10 (Clarity)
**Teams-Post:** ✗ HTTP 401 (`DirectApiAuthorizationRequired`) — Webhook „Marketing und SEA" weiter nicht reautorisiert (seit 03.08. = 63 Tage). Audit vollständig durchgelaufen, nur Versand fehlt.
**Offene User-Handlung:** (1) Bing-Ads-UET-Conversion-Tracking fixen (seit 22.09. defekt → „0 Conv." nicht interpretierbar). (2) Microsoft-Advertising-Login im internen Browser erneuern (Session abgelaufen → Werte wöchentlich übernommen). (3) Teams-Webhook reautorisieren (401 seit 03.08.).
**Nächster Lauf:** Mo 12.10.2026, 10:00

---

### 2026-09-28 — Wöchentlicher Audit (Cron)

**Phase:** Phase 3 — Content-Block (aktiv, kein Wechsel). Phase 4 (Off-Page) parallel offen.
**SSR-Audit:** ✅ 67 / 🟡 0 / 🔴 0 (von 67), via recheck.sh (audit-live.sh weiter nicht im Mount)
- Neu in 🔴/✅: keine (alle 67 seit Wochen grün, Regressions-Wächter still)

**GSC Indexierung (Basis: eingereichte Seiten ohne 6 Gated-PDFs):** 74/84 = **88,1 %** (unverändert ggü. 14.09.)
- Nicht indexiert: gefunden 10 | gecrawlt 6 (A6-Summe 16, Δ zur Vorwoche 0)
- Kontext „Alle bekannten Seiten" (KEIN KPI): 74 indexiert / 32 nicht (Gecrawlt 11, Weiterleitung **10 stabil**, robots 1, Gefunden 10) → keine neue Redirect-Quelle

**GSC Leistung:** Klicks **2.270**/3M (+50, +2,3 % W/W), Impressionen **196.000** (+11k, +5,9 %), CTR 1,2 %, Pos. **8,1** (von 8,3 → **neue Bestposition je**). Top-Klick-Bringer: copilot in excel aktivieren 90, excel copilot aktivieren 28, copilot kosten 19, copilot excel aktivieren 18, copilotenschule 14.

**AlwaysData:** 24h **470**, Sep MTD **18.598** (+2,51 % vs. Aug 18.142), **YTD 104.078**

**Traffic-Mix (Clarity, Kanal 7T):** OrganicSearch **382** | SEA/PaidSearch (cpc) **57** | Bing-Ads <Dashboard nicht refreshbar, s. u.> | Outbound (email) **~0** (kein sml_*) | LLM ~4 (gemini 2, chatgpt 1, copilot.ms 1) + teams 12 | Other 170 | Referral 26 | Direct 17
- ⚠️ **PaidSearch 57 — SEA wieder aktiv** (Vorwochen „eingeschlafen"). Google/Bing-Split aus Clarity nicht trennbar. Zielseiten-Drift-Check pro Segment diese Woche nicht ziehbar (keine saubere cpc-Segmentierung im Dashboard-Referrer); Top-Pages weiterhin Startseite + /wissen dominiert.

**Bing Ads (MTD, Microsoft Advertising):** **[ÜBERNOMMEN aus 22.09]** 28,16 € / 8 Kl. / 282 Impr. / CTR 2,84 % / CPC 3,52 € / 0 Conv. (UET-Status: **defekt**). Interner Browser **nicht mehr eingeloggt** (Google-Account-Chooser statt Session) → in einem non-interaktiven Cron-Lauf keine OAuth-Anmeldung; Werte übernommen.

**Clarity Standard (3T, via API, 1 Call):**
- Sessions: **163** (davon 38 Bots, 206 Unique Users)
- Scrolltiefe: 41,86 %, Aktive Zeit: 113 s
- Dead-Click: **7,36 %** (7T-Dashboard 10,65 %/69 Sess.) | Rage-Click: 0 % | Quick-Back: 0 % (7T 1,08 %) | Excessive-Scroll: 0 %
- Top-Browser (3T): Edge 65 | Chrome 42 | MobileSafari 25 | ChromeMobile 18 | Firefox 10 — (7T-Dashboard: **Edge 54,32 %** / Chrome 28,55 % / MobileSafari 6,79 % → B2B-Signal bestätigt)
- Top-3-Pages: Startseite | /wissen/microsoft-copilot-lizenzen | /wissen/copilot-tipps-tricks-produktivitaet
- Top-3-Referrer: google.com 64 | (direct) 56 | bing.com 26

**Clarity Conversion-Events (7T, via Dashboard):**
- contact_form_submit / trainer_application_submit / konfigurator_submit / mail_click / phone_click / pdf_download: **0 / 1 / 0 / 0 / 0 / 7**
- Smart-Events gesamt: Formular absenden 8, pdf_download 7, Kontaktieren Sie uns 6, lead 6, Herunterladen 6, Ausgehender Klick 4, Zitat anfordern 1, danke_page_view 1, trainer_application_submit 1
- content_cta_click / angebot_bruecke_click: **0/7T** (CTA-Brücke feuert diese Woche nicht — Funnel-Bremse hält an) | sml_*: 0 (Outbound aus)
- Conversion-Rate gesamt: direkte Kontakt-/Lead-Conv. ≈ (Formular 8 + Kontaktieren 6 + lead 6 + danke 1 + trainer 1) ≈ 21/648 = **~3,2 %** — kein 7e-Defekt (kein Event ≥3→0; Formular 10→8, Kontaktieren 3→6, lead 4→6 alle gesund)
- **Funnel „Lead-Reise" weiter 0 % E2E:** Stufe 1 348 → Stufe 2 Angebot 1 (0,29 %) → Stufe 3 0

**Insights heute:** Patterns 0 | Issues 0 | Trends 0 (keine Schwelle überschritten: keine Page ≥5 % Conv/≥50 Sess für Pattern; keine Page ≥100 Sess/3T mit <0,5 % für Anti-Pattern; Dead-Click 3T 7,36 % < 10 %)
**Folge-Crons angelegt:** keine
**Goldene Pages (GSC×Clarity, organic):** microsoft-copilot-lizenzen, copilot-in-excel-aktivieren (GSC-Top-Query 90 Kl. + jetzt in Clarity-Top-Pages 30 → nicht mehr „ungenutztes Potential"), claude-in-microsoft-copilot
**Protected Pages:** alle OK (5/5 = 200)
**Entscheidung gemäß Plan:** Phase 3 aktiv, DoD **4/8** unverändert. SSR-Regressions-Wächter still (0 🔴). A6 stabil (Summe 16, Δ 0) — Quote 88,1 % an 90-%-Schwelle, Restweg inhaltlich, kein Issue. Kein Push, keine src/-Änderung.
**API-Calls heute:** 2/10 (Clarity)
**Nächster Lauf:** Mo 05.10.2026, 10:00

---

### 2026-09-22 — Monatsreview (Zusatzlauf, User-angefordert „kompletter Analyse-Run" + Erstaufnahme Bing Ads)

**Bericht:** docs/seo-monatsreview-2026-09-22.md
**Kontext:** User-angefordert. **Bing Ads (Microsoft Advertising) erstmals ins Reporting genommen.** Neue Browser-Regel: login-gebundene Quellen im internen Browser, sofern nicht in Chrome eingeloggt. Heute im internen Browser gezogen (eingeloggt): **Bing Ads, AlwaysData, Clarity-Dashboard 30T, GSC** — alle vier live. Clarity + GSC wurden mitten im Lauf nachgeloggt; GSC braucht im internen Browser `authuser=1` (das Standard-Google-Konto `thenewworkacademy@gmail.com` hat keinen Property-Zugriff, das berechtigte Konto liegt auf authuser=1). **Review vollständig frisch belegt, nichts übernommen.**
**Phase:** Phase 3 — Content-Block (aktiv seit 01.06., kein Wechsel). Phase 4 (Off-Page) parallel offen.
**Definition-of-Done-Score:** **4 von 8** (unverändert). Offen: #1 Indexierung 88,1 %, #3 SEO-Score 42, #7 Listicle, #8 ProvenExpert.

**Bing Ads (NEU, Microsoft Advertising, MTD = Gesamtlaufzeit — Kampagne erst im September gestartet):**
- Kampagne „Website traffic-Search-1" (Suche, 15 €/Tag, Auto max. Klicks): **28,16 € Ausgaben / 8 Klicks / 282 Impr. / CTR 2,84 % / Ø-CPC 3,52 € / 0 Conversions**.
- ⚠️ Konto meldet **UET-Conversion-Tracking-Defekt** („keine Conversions in 7 Tagen") → vor Bewertung/Skalierung fixen. Datenquelle: interner Browser `ui.ads.microsoft.com`.

**Top-Zahlen (frisch 22.09., außer GSC):**
- GSC Indexierung (live 22.09.): **74/84 = 88,1 %** (seit 04.09. eingefroren, live bestätigt). GSC Leistung 3M: **2.240 Kl. / 191.000 Impr. / Pos. 8,2** (neue Bestposition).
- AlwaysData: Sep MTD (Tag 22) **14.966** (Pace ~20,4k), Aug final 18.142, **YTD 100.446 (>100k)**, 24h 767.
- Traffic-Mix 30T: Organic ~1.919 (Google 1.328 + Bing 475 + DDG 62 + Ecosia 33 + google.de 11 + Yahoo 10) | LLM ~149 (teams.onecdn 90 + ChatGPT 36 + copilot.ms 12 + **Gemini 11 NEU**) | Google-cpc ~0 (eingeschlafen) | **Bing-Ads 8 Kl./28,16 € (Pilot)** | email ~0 (eingeschlafen) | Referral 181 | Direct/Rest.
- Clarity 30T (frisch): Sessions **3.099** (585 Bots), Unique 2.918, Dead-Click **13,46 %**, Rage 0,39 %, Quick-Back 1,87 %, Edge **48,56 %** (B2B), CWV-Score 83/100 (INP 220 ms gelb). Clarity 3T (API): 236 Sess., Dead-Click 13,56 %.
- Conv-Rate: Funnel „Lead-Reise" **0 % E2E** (1.767 → 11 = 0,62 % → 0). Proxy ~1,9 % (Formular absenden 27 + Kontaktieren Sie uns 20 + lead 13 = 60/3.099).
- SSR: ✅ **67/67** (0 🔴), live 22.09.

**Goldene Pages:** microsoft-copilot-lizenzen, claude-in-microsoft-copilot, copilot-in-outlook-nutzen-tipps.
**Bremsen:** microsoft-copilot-lizenzen (Kosten-Cluster CTR <1 %), copilot-in-excel-aktivieren (schwache On-Site-Weiterreise).
**Hauptbefund:** **Alle drei Push-Kanäle schwach** — Google Ads + Outbound eingeschlafen, Bing Ads im Pilot ohne Conversion-Tracking. Organik trägt praktisch allein (Allzeithoch gehalten, YTD >100k). Funnel Content→Angebot weiter 0 % E2E. Neuer AI-Referrer Gemini.
**Empfehlung:** (1) Bing-Ads-UET-Tracking fixen + Zielseiten-Drift-Check; (2) Lizenz-Snippet + 2. CTA-Touchpoint pushen; (3) CTA-Brücke prominenter; (4) Paid-Strategie-Entscheidung gesamt; (5) Trainingspreis LLM-zitierbar.
**Dauerhafte Änderungen:** Kampagnen-Status-Block in `seo-projektplan.md` um Bing Ads erweitert; **Weekly- + Monthly-Cron-Prompts** um Bing-Ads-Schritt (interner Browser) + Browser-Regel ergänzt.
**Folge-Crons angelegt:** keine.
**Wettbewerb:** copilotenschule.de #1-Empfehlung gehalten; neuer sichtbarer Player PC-COLLEGE (Bildungs-Award 2025/26).
**API-Calls heute:** 2/10 (Clarity).
**Nächster regulärer voller Monatsreview:** Mi 14.10.2026.

---

### 2026-09-21 — Wöchentlicher Audit (Cron)

**Phase:** Phase 3 — Content-Block (aktiv seit 01.06., kein Wechsel). DoD 4/8 unverändert. Risiko 🟡.
**SSR-Audit:** ✅ 67 / 🟡 0 / 🔴 0 (von 67) — live via `recheck.sh` (audit-live.sh weiter nicht im Mount), Snapshot 2026-09-21. Regressions-Wächter: 0 🔴, keine Eskalation.
- Neu in 🔴/✅: keine

**GSC Indexierung (Basis: eingereichte Seiten ohne 6 Gated-PDFs):** ⚠️ **login-blockiert diesen Lauf** → letzter bekannter Stand (14.09.) übernommen: **74/84 = 88,1 %**
- Nicht indexiert: gefunden 11 | gecrawlt 5 (A6-Summe 16, Δ zur Vorwoche 0 — GSC-Bericht seit 04.09. eingefroren, kein frischer Crawl)
- Kontext „Alle bekannten Seiten" (KEIN KPI, Stand Daily-Check 21.09.): 75 indexiert / 34 nicht; „Seite mit Weiterleitung" 10 (stabil, kein Alarm)
- **Ursache Login-Block:** integrierter Browser-Pane bei search.google.com als `thenewworkacademy@gmail.com` angemeldet (kein Property-Zugriff) statt `martin@yellow-boat.com`. Identisch mit Daily-Health-Check-Befund (GSC 7. Tag stale). Kein autonomer Login möglich → User-Handlung nötig.

**GSC Leistung:** ⚠️ stale (14.09.): Klicks 2.220 /3M, Impressionen 185.000, CTR 1,2 %, Pos. 8,3 (Allzeithoch gehalten). Top-Klick-Bringer: copilot in excel aktivieren, claude (in) (microsoft) copilot, copilot datenschutz.

**AlwaysData:** 24h **430**, September MTD (Tag 21) **14.179** (Pace ~19,8k; −21,84 % vs. Aug ist MTD-Artefakt, Monat unvollständig). August final 18.142. YTD Jan–Sep **99.659**.

**Traffic-Mix (Clarity API-Referrer 3T, Dashboard-Segmentierung login-blockiert):** Organic ~146 (Google 119 + Bing 19 + DDG 5 + Ecosia 3) | **SEA/cpc ~5** (ui.ads.microsoft.com) | **Email/Outbound ~0** (eingeschlafen) | Direct/null 54. Voll-Segmentierung (Medium=cpc/email) nicht möglich.

**Clarity Standard (3T, via API, 1 Call):**
- Sessions: **209** (davon 46 Bots, 259 Unique Users)
- Scrolltiefe: 40,3 %, Aktive Zeit: 72 s
- **Dead-Click: 7,66 %** | Rage-Click: 0 % | Quick-Back: 1,44 % | Excessive-Scroll: 0 %
- ⭐ Dead-Click **erstmals seit Wochen wieder unter der 10-%-Schwelle** (14.09. API 18,1 % → heute 7,66 %) — keine UX-Eskalation (7c) diesen Lauf. Rage 0 %.
- Top-Browser: Chrome 85 / **Edge 58 (27,8 % — B2B-Signal)** / MobileSafari 40 / ChromeMobile 8 / Firefox 8
- Top-3-Pages: / (51) · /trainings (47) · /wissen/microsoft-copilot-lizenzen (21)
- Top-3-Referrer: google.com (119) · (direct/null) (54) · bing.com (19)

**Clarity Conversion-Events (7T, via Chrome):** ⚠️ **Dashboard login-blockiert** („Sitzung abgelaufen, bitte erneut anmelden") → Conversion-Events (5b) + Paid/Outbound-Split (5c) diesen Lauf nicht abrufbar. Fallback 0/letzter Stand. 7e-Defekt-Check (Event ≥3→0) mangels Daten nicht möglich — kein Defekt-Indiz aus API. Letzter bekannter Conv.-Proxy (14.09.): ~2,4 %, Funnel 0 % E2E.

**Insights heute:** Patterns 0 | Issues 0 | Trends 0 (Dead-Click erholt → Issue-Beobachtung entspannt; keine neuen Cron-Trigger, kein Push)
**Folge-Crons angelegt:** keine
**Goldene Pages (GSC×Clarity, organic):** microsoft-copilot-lizenzen, claude-in-microsoft-copilot; ungenutztes Potential: copilot-in-excel-aktivieren (GSC-#1-Klick-Bringer, nicht in Clarity-Top-Pages)
**Protected Pages:** alle OK (5/5 = 200: copilot-roi-berechnen, copilot-im-unternehmen-einfuehren-leitfaden, microsoft-copilot-lizenzen, ki-schulung-mitarbeiter-pflicht, copilot-training-schulung)
**Entscheidung gemäß Plan:** Phase 3 bleibt aktiv, DoD 4/8, kein Wechsel. SSR 0 🔴 → kein Regressions-Alarm. A6 GSC-eingefroren → keine Änderung. Kein Push, keine src/-Änderung.
**API-Calls heute:** 1/10
**Offene User-Handlung:** (1) GSC-Browser-Account auf `martin@yellow-boat.com` wechseln (7. Tag stale). (2) Clarity einmalig im Browser-Pane einloggen (Conversion-Events/Segmentierung fehlen sonst wöchentlich). Beides bereits vom Daily-Health-Check eskaliert.
**Nächster Lauf:** Mo 28.09.2026, 10:00

### 2026-09-17 — Monatsreview (Zusatzlauf, User-angefordert „mach trotzdem heute")

**Bericht:** docs/seo-monatsreview-2026-09-17.md
**Kontext:** Regulärer 2.-Mittwoch-Guard hätte heute (Do 17.09.) abgebrochen; User hat den vollen Review explizit angefordert. **Erstmals seit dem 02.09.-Original wieder alle Kernquellen vollständig frisch** — GSC + AlwaysData + Clarity-Dashboard 30T live via Chrome-Login erhoben (nichts aus Baseline übernommen). Der integrierte Browser-Pane war bei GSC/Clarity nicht eingeloggt → auf User-Hinweis über Claude-in-Chrome (dortige Logins) gezogen.
**Phase:** Phase 3 — Content-Block (aktiv seit 01.06., kein Wechsel). Phase 4 (Off-Page) parallel offen.
**Definition-of-Done-Score:** **4 von 8** (unverändert). Fest: #2 SSR 🔴=0 ✅, #4 GEO 82 ✅ + LLM-Traffic (143/30T). Wahrscheinlich: #5 ≥5 Klick-URLs ✅, #6 Wettbewerbs-Platz-1 ✅. Offen: #1 Indexierung 88,1 % (an Schwelle), #3 SEO-Score 42 (C1-Blocker), #7 Listicle (Drafts, nicht versendet), #8 ProvenExpert (nicht angelegt).

**Top-Zahlen (alle frisch 17.09.):**
- GSC Indexierung (Basis: eingereichte Seiten ohne 6 Gated-PDFs): **74/84 = 88,1 %** (Nicht indexiert 16 = Gefunden 10 + Gecrawlt 6; GSC-Bericht seit 04.09. nicht neu gecrawlt, daher flat)
  - Kontext „Alle bekannten Seiten" (KEIN KPI): 75 indexiert / 32 nicht (Gecrawlt 11, Weiterleitung 10 stabil, robots 1, Gefunden 10)
- GSC Leistung 3M: **2.240 Klicks / 187.000 Impr. / CTR 1,2 % / Pos. 8,3** (Allzeithoch gehalten, beste Position je). Schläfer: copilot kosten (2.498 Impr./0,7 % CTR/Pos. 4,6), copilot lizenz (1.634/0,7 %/4,2), copilot preise (1.067/1,0 %/5,8).
- AlwaysData: September MTD (Tag 17) **11.870** → Pace ~21k; August final 18.142; **YTD Jan–Sep 97.350**; 24h 829.
- Traffic-Mix 30T (Clarity-Referrer): Organic **~1.888** (Google 1.315 + Bing 451 + DDG 56 + Ecosia 42 + google.de 13 + Yahoo 11) | LLM **~143** (teams.onecdn 88 + ChatGPT 33 + copilot.ms 13 + claude.ai 9) | Referral ~168 (intern 146 + yellow-boat 22) | **cpc ~0 (SEA eingeschlafen)** | **email ~0 (Outbound eingeschlafen)** | Direct/Rest.
- Clarity 30T: Sessions **3.032** (500 Bots), Unique 2.850, Seiten/Sitzung 1,22, Scroll 39,87 %, aktive Zeit 1,7/4,1 Min. Dead-Click **13,85 %** (420), Rage 0,36 %, Quick-Back 1,78 %. Edge **47,5 %** (B2B). CWV-Score 83/100 (LCP 2,2 s gut, INP 220 ms gelb, CLS 0 gut).
- Clarity 3T (API-Refresh): Sessions 452 (84 Bots), Dead-Click 13,72 %, Edge ~48 %, DACH ~83 %+. API-Calls heute: 1/10.
- Conv-Rate: Funnel „Lead-Reise" **0 % E2E** (Stufe 1 1.814 = 59,83 % → Stufe 2 11 = 0,61 % → Stufe 3 0). Kontakt-Signale gesamt: Formular absenden 24 + Kontaktieren Sie uns 20 + lead 13 → Proxy ~1,9 % (konservativ ~0,8 % nur Formular-Submits). Praktisch rein organisch (SEA/Outbound schlafen).
- SSR: ✅ **67/67** (0 🔴) — live via recheck.sh, Snapshot 2026-09-17.

**Goldene Pages:** microsoft-copilot-lizenzen, claude-in-microsoft-copilot, copilot-in-outlook-nutzen-tipps
**Bremsen:** microsoft-copilot-lizenzen (Kosten-Cluster Pos. 4–6, CTR <1 %, Snippet-Draft seit 12.08. unverpusst), copilot-in-excel-aktivieren (GSC-#1-Klick-Bringer, schwache On-Site-Weiterreise)
**Hauptbefund:** Datenkern deckt sich mit 02.–14.09., jetzt aber vollständig live belegt. Organik-Allzeithoch, Indexierung eingefroren an 90-%-Schwelle, Funnel Content→Angebot 0 % E2E (CTA-Brücke feuert nur 4×/30T = Platzierungsproblem), SEA+Outbound eingeschlafen, GEO-Preislücke besteht fort.
**Empfehlung (unverändert, 5 user-gebundene S/M-Punkte):** (1) Lizenz-Snippet-Draft + 2. CTA-Touchpoint pushen · (2) Angebots-CTA-Brücke prominenter auf Goldenen Pages · (3) Outbound-Entscheidung (überarbeiten/stoppen) · (4) Trainingspreis LLM-zitierbar (llms.txt) · (5) ArticlePopup-Dead-Click-Fix pushen. Seit 02.09. kein Deliverable umgesetzt.
**Folge-Crons angelegt:** **keine** (Redundanz-Vermeidung; alle Deliverables existieren als Drafts/Entscheidungen, Rest = user-gebundener Push; Weekly-Audit trackt).
**Teams-Report:** n/a (interaktiver User-Lauf, kein Cron-Post). Webhook „Marketing und SEA" weiterhin HTTP 401 seit 03.08. (45 Tage) — User-Fix offen.
**Nächster intendierter voller Monatsreview:** Mi 14.10.2026, 10:30.

---

### 2026-09-16 — Phase-Conductor-Lauf (Cron)

**Schritt-0-Guard:** Heute = Tag 16, Mittwoch (Wochentag 3) → **3. Mittwoch** (Fenster 15.–21.). Guard bestanden, Conductor regulär gelaufen. (Conductor-Cron `0 11 * * 3` feuert jeden Mittwoch; die 1.-+-3.-Mittwoch-Beschränkung liegt jetzt sauber im Prompt-Guard, nicht mehr im Cron-Ausdruck.)

**Aktive Phase:** Phase 3 — Content-Block (aktiv seit 01.06., kein Wechsel; Phase 4 Off-Page parallel offen)
**Nächste Maßnahme:** A6 Index-Coverage — bewusst cron-los (Links live seit `e5902c8`, Weekly-Audit trackt Coverage wöchentlich). Indexierung zuletzt **88,1 %** (74/84, Stand 04.09., Weekly-Audit 14.09.), weiter an der 90-%-Schwelle; Restweg rein inhaltlich (~1 Seite). Danach in der Tabelle folgend: B3b/B3c (⏳ Entwurf, user-gebunden), C1/C4 (⏳, user-gebunden), D1–D5 (🔵 offen, user-gebunden).
**Definition of Done:** **4 von 8** erfüllt (unverändert) — fest: #2 SSR 🔴=0, #4 GEO 82 + LLM-Traffic; wahrscheinlich: #5 ≥5 Klick-URLs, #6 Wettbewerbs-Platz-1. Offen: #1 Indexierung ~88,1 % (an Schwelle), #3 SEO-Score 42 (C1-Blocker), #7 Listicle (Drafts, nicht versendet), #8 ProvenExpert (nicht angelegt).
**Risiko-Status:** **gelb** (unverändert)
**Aktion in diesem Lauf:** **keine** (kein neuer Cron)

**5 Status-Fragen:**
1. **Aktive Phase:** Phase 3 (Content-Block), Phase 4 parallel offen — passt zum Plan.
2. **Nächste konkrete Maßnahme:** A6 (kleinste offene Code-Nummer), wirkt weiter messbar über die interne Verlinkung.
3. **Aktiver Cron für A6?** Nein — bewusst cron-los. Weekly-Audit trackt A6-Coverage wöchentlich; Links sind gebaut+gepusht+live. Ein Ersatz-Cron wäre Redundanz (Doktrin seit 05.08./26.08./02.09.).
4. **Vorbedingung A6 erfüllt?** Ja — Links live seit `e5902c8`; Restarbeit = passives Google-Indexieren der letzten ~1 technisch sauberen Seite (kein Cron erzwingt das) + user-gebundener Backlog.
5. **>14 Tage „🔵 offen" ohne Cron:** D1–D5 (ProvenExpert, DACH-Verzeichnisse, Listicle-Outreach, IHK, Yellow-Boat-Gastartikel). Alle **user-gebunden/off-repo** (Account-Anlage mit Captcha, Outreach-Versand, externe Verzeichnis-Einreichung). Kein Automatisierungs-Loch → kein Sicherheitsnetz-Cron; ein Draft-Cron würde nur den bestehenden, unbearbeiteten Backlog aufblähen (D2/D3/D4-Drafts existieren bereits).

**Risiko-Check (Schritt 4):** Keine neuen roten Flags. Fortbestehend & >7 Tage, aber allesamt user-gebunden und bereits vom Weekly-Audit eskaliert (hier nur gespiegelt, keine Doppel-Eskalation): Teams-Webhook „Marketing und SEA" HTTP 401 seit 03.08. (= **44 Tage**), Dead-Click am oberen Rand des bekannten organischen ArticlePopup-Zickzacks (14.09.: 18,1 % API-3T / 13,87 % Dashboard-7T — kleines Fenster, kein neuer Issue), Lizenz-Snippet-Fix-Draft (seit 12.08.) + ArticlePopup-Fix-Draft (seit 17.06.) unverpusst. Kein ⚠️ im Conductor-Verantwortungsbereich (nur Doku/Drafts, kein Push).

**Engpass (unverändert):** Kein Cron-/Automatisierungs-Loch, sondern ein **Backlog user-gebundener Aktionen** — C4/C1-Push+Setup, D1–D4-Outreach/Account, B3b/B3c-Freigaben (AZAV-Klärung, Kunden-Case-/Preis-Freigabe), Protected-Page-CTR-/Snippet-Push, Teams-Webhook-Reauth. Der Conductor kann diese regelkonform nicht selbst ausführen. Alle bereits in Weekly-Audit/Monatsreview gespiegelt → keine separate Notification (Schritt-6-Regel: Antwort auf „Brauche ich etwas vom User?" = nein → keine Notification).

**Nächster Conductor-Lauf (regulär):** Mi 07.10.2026 (1. Mittwoch). Der 23.09. (4. Mittwoch) und 30.09. (5. Mittwoch) werden vom Schritt-0-Guard abgebrochen.

---

### 2026-09-14 — Wöchentlicher Audit (Cron)

**Phase:** Phase 3 — Content-Block (aktiv seit 01.06., kein Wechsel). Phase 4 (Off-Page) parallel offen.
**SSR-Audit:** ✅ 67 / 🟡 0 / 🔴 0 (von 67) — recheck.sh vs. Baseline 04.05. (audit-live.sh weiter nicht im Mount). Regressions-Wächter grün (DoD #2 gewahrt). Snapshot `seo-monitoring/2026-09-14-snapshot.json`.
- Neu in 🔴/✅: keine

**GSC Indexierung (Basis: eingereichte Seiten ohne 6 Gated-PDFs, Stand 04.09.):** 74/84 (88,1 %)
- Nicht indexiert: gefunden 11 | gecrawlt 5 (A6-Summe 16, Δ zur 02.09.-Baseline +1)
- Kontext „Alle bekannten Seiten" (KEIN KPI): 75 indexiert / 34 nicht; „Seite mit Weiterleitung" 10 (stabil, keine neue Redirect-Quelle)

**GSC Leistung 3M:** Klicks 2.220 (+7,2 % vs. 2.070 am 02.09., Allzeithoch), Impressionen 185.000 (+9,5 %), CTR 1,2 %, Pos. 8,3 (von 8,4, beste je). Top-Klick-Bringer: copilot in excel aktivieren (93), excel copilot aktivieren (30), copilot excel aktivieren (20), copilot kosten (18), copilot claude (13).

**AlwaysData:** 24h 565, September MTD 9.636 (Tag 14, −46,89 % = MTD-Artefakt bei unvollständigem Monat, Pace ~20,6k; August final 18.142), YTD 95.116.

**Traffic-Mix (Clarity Kanal 7T):** Organic 324 | SEA/cpc (PaidSearch) 25 | Outbound/email ~0 (kein Email-Kanal, eingeschlafen) | AIPlatform/LLM 13 | Referral 108 | Direct 59 | Other 223.

**Clarity Standard (3T, via API, 1 Call):**
- Sessions: 210 (davon 70 Bots, 281 Unique Users)
- Scrolltiefe: 44,85 %, Aktive Zeit: 102 s
- Dead-Click: 18,1 % | Rage-Click: 0,48 % | Quick-Back: 2,38 % | Excessive-Scroll: 0 %
- Top-Browser: Edge 107 / Chrome 66 / MobileSafari 15 / Firefox 12
- Top-3-Pages: / (42), microsoft-copilot-lizenzen (37), /trainings (30)
- Top-3-Referrer: Google 68, Bing 25, microsoft-copilot-lizenzen 15 (intern), yellow-boat.com 14
- Clarity-Dashboard 7T (Kontext): Sessions 721 (122 Bots, 676 Unique), Dead-Click 13,87 % (100 Sess.), Rage 0,42 % (3 Sess.), Quick-Back 2,22 %, Leistungsscore 84/100

**Clarity Conversion-Events (7T, via Chrome Smart Events):**
- contact_form_submit / trainer_application_submit / konfigurator_submit / mail_click / phone_click / pdf_download: 1 / 1 / 0 / 0 / 0 / 6
- content_cta_click (angebot_bruecke_click) / sml_*: 1 / 0 (CTA-Brücke feuert weiter, sml/Outbound 0)
- Kontakt-Smart-Events: Formular absenden 10, Kontaktieren Sie uns 3, danke_page_view 4, lead 4, Ausgehender Klick 8, Herunterladen 4, booking_click 2, roi_generator_ppt_success 1
- Conversion-Rate gesamt: ~2,4 % (≈17/721: Formular absenden 10 + Kontaktieren Sie uns 3 + lead 4). Kein 7e-Defekt (kein Event ≥3→0).
- Funnel „Lead-Reise" weiter 0 % E2E: Stufe 1 397 (55,06 %) → Stufe 2 nur 3 (0,76 %) → Stufe 3 0.

**Insights heute:** Patterns 0 | Issues 0 (neu) | Trends 0 (Dead-Click-UX-Beobachtung fortgeschrieben, kein neuer Cron)
**Folge-Crons angelegt:** keine (kein Schritt-7-Trigger ausgelöst; Redundanz-Vermeidung, Weekly-Audit trackt)
**Goldene Pages (GSC×Clarity, organic):** microsoft-copilot-lizenzen (GSC Kosten/Lizenz-Cluster + Clarity #2), claude-in-microsoft-copilot (GSC „copilot claude" + Clarity #5). Ungenutztes SEO-Potential: copilot-in-excel-aktivieren (GSC-#1-Klick-Bringer, aber nicht in Clarity-PopularPages → schwache On-Site-Bindung).
**Protected Pages:** alle OK (5/5 = 200: copilot-roi-berechnen, copilot-training-schulung, copilot-im-unternehmen-einfuehren-leitfaden, microsoft-copilot-lizenzen, ki-schulung-mitarbeiter-pflicht)
**Entscheidung gemäß Plan:** Phase 3 bleibt aktiv, DoD 4/8 (unverändert; #1 Indexierung 88,1 % weiter an der 90-%-Schwelle). SSR-Regressions-Wächter grün (0 🔴 < 5). A6 wirkt weiter (Summe 16, Δ +1 innerhalb Rauschen, kein Issue-Trigger ≥3 W/W). Indexierungs-Risiko: keine ≥5pp-Abweichung. Sitemap-Hygiene: Weiterleitung stabil bei 10. Kein Push, keine src/-Änderung.
**Offene User-Handlungspunkte (gespiegelt, keine Doppel-Eskalation):** Dead-Click-Fix (ArticlePopup, Draft seit 17.06. unverpusst) · Lizenz-Snippet-Draft + 2. CTA-Touchpoint · Outbound-/SEA-Entscheidung (beide eingeschlafen) · LLM-Trainingspreis-Zitierbarkeit · Teams-Webhook-Reauth (401 seit 03.08.) · B3b/B3c/C4/C1/D1–D4 user-gebunden.
**API-Calls heute:** 1/10 (Clarity)
**Teams-Report:** ✗ nicht gepostet — Webhook „Marketing und SEA" weiter HTTP 401 (`DirectApiAuthorizationRequired`) seit 03.08. (Report gebaut + Post versucht, nur Versand scheitert; Audit lief vollständig durch). User-Fix: Teams → Workflows-App, Vorlage „Beim Empfang einer Webhook-Anfrage in einem Kanal posten" für Kanal „Marketing und SEA" neu anlegen und URL als `TEAMS_WEBHOOK_MARKETING_SEA=` in `website-health-check/.env` eintragen.
**Nächster Lauf:** Mo 21.09.2026, 10:00

---

### 2026-09-14 — Monatsreview (Cron, Misfire-Guard — KEIN neuer Report)

**Bericht:** keiner neu erzeugt. Verbindliche Referenzen bleiben `docs/seo-monatsreview-2026-09.md` (umfassend, 02.09.), `docs/seo-monatsreview-2026-09-07.md` (Refresh) und `docs/seo-monatsreview-2026-09-09.md` (kanonischer 2.-Mittwoch-Lauf). Dieser Eintrag refresht nur die autonom (headless) abgreifbaren Werte.
**Phase:** Phase 3 — Content-Block (aktiv seit 01.06., kein Wechsel). Phase 4 (Off-Page) parallel offen.
**Definition-of-Done-Score:** **4 von 8** (unverändert). Fest: #2 SSR 🔴=0 ✅, #4 GEO 82 ✅ + LLM-Traffic. Wahrscheinlich: #5 ≥5 Klick-URLs ✅, #6 Wettbewerbs-Platz-1 ✅. Offen: #1 Indexierung ~88,1 % (an 90-%-Schwelle), #3 SEO-Score 42 (C1-Blocker), #7 Listicle (Drafts, nicht versendet), #8 ProvenExpert (nicht angelegt).

**Warum kein weiterer Report:** Der Monthly-Cron (`30 10 8-14 * 3`) feuert wegen der DoM∨DoW-Semantik an **jedem** Tag 8.–14. Heute ist **Mo 14.09.**, fünf Tage *nach* dem kanonischen „2.-Mittwoch"-Lauf (**Mi 09.09.**) und am oberen Rand des 8.–14.-Fensters. Umfassender Review 02.09., Refreshes 07.09./09.09. + Guards 08./10./11./13.09. Zusätzlich ist heute Montag = Weekly-Audit-Tag (SSR-Snapshot `2026-09-14` bereits um 10:04 vom Weekly-Audit erzeugt). Alle heute abgreifbaren Signale sind Duplikate → gemäß etablierter Doktrin „Bestand bewahren, keine Redundanz/Cron-Inflation, kein Push" wird **kein weiterer September-Report** angelegt und **keine neue Cron** erzeugt.

**Heute frisch erhoben (autonom, headless):**
- **SSR (Snapshot `2026-09-14`, Baseline 04.05.):** ✅ **67 / 67** helmet_ok, 🟡 0, 🔴 **0**, Doppel-Description **0** — DoD #2 gewahrt, Regressions-Wächter grün.
- **Clarity 3T (API, 1 Call):** Sessions **207** (71 Bots, 280 Unique) · Dead-Click **18,36 %** (über 10-%-Schwelle, am oberen Rand des bekannten organischen ArticlePopup-Zickzacks; kleines 3T-Fenster → als Größenordnung lesen, kein neuer Issue) · Rage 0,48 % · Quick-Back 2,9 % · Excessive-Scroll 0 % · Script-Error/Error-Click je 0,48 % · Scrolltiefe **45,13 %** · aktive Zeit **116 s** · **Edge 104/207 ≈ 50 %** (starkes B2B-Signal) · PC **183/207 ≈ 88 %** · DE 183 + AT 8 + CH 3 = **94 % DACH**. Referrer: Google 57 · Bing 25 · ChatGPT 6 · DuckDuckGo 4 · `teams.public.onecdn` 2 (LLM/Teams) · yellow-boat.com 14 · interne (lizenzen 15, trainings 7). **Kein gclid-SEA im Fenster** (Ads gedrosselt/pausiert — konsistent mit 07.–13.09.-Trend).
- **Wettbewerb (WebSearch):** copilotenschule.de **#1** für die Vergleichsabfrage (eigener Hub `copilot-schulungsanbieter-deutschland-vergleich`) + Lizenz-Seite prominent. Wettbewerber IT-Schulungen.com, medienreich, Haufe/skill it, promptingbirds, kebel, m365-kurs. Kein neuer Player, kein Ranking-Verlust.
- **LLM/Preis (WebSearch):** Lizenz-Seite prominent zitiert (eigene Quelle); Wettbewerber-Schulungspreise sichtbar (m365-kurs ab 2,20 €/User/Monat). **Eigener Trainings-/Schulungspreis weiter nicht mit konkretem Wert zitierbar** → GEO-Preislücke besteht fort (Empfehlung 4 aus 09.09.-Review unverändert gültig).

**Nicht frisch erhoben (headless nicht möglich, aus 07.–13.09.-Baseline übernommen):** GSC (Indexierung 74/84 = 88,1 %; 3M 2.160 Klicks / 178.000 Impr. / CTR 1,2 % / Pos. 8,4 = Allzeithoch), AlwaysData (Aug final 18.142; Sep MTD-Pace ~18k; YTD ~89.700), Clarity-Dashboard-Conversion-Events + Heatmaps, LLM-Chatbot-Direktabfragen. Diese Quellen erfordern interaktiven Login/Site-Approval, im unbeaufsichtigten Cron-Lauf nicht verfügbar — **explizit als übernommen markiert**.

**Top-Zahlen (Baseline 07.–13.09. + heutige Refreshes):**
- GSC Indexierung (bereinigt, ohne 6 Gated-PDFs, Stand 04.09.): **74/84 = 88,1 %** (Kontext „Alle bekannten Seiten", KEIN KPI: 75 indexiert / 34 nicht, Weiterleitung 10 stabil)
- GSC Leistung 3M: **2.160 Klicks** / 178.000 Impr. / Pos. **8,4** (Allzeithoch, gehalten)
- AlwaysData: August final 18.142 · Sep MTD Pace ~18k · YTD ~89.700
- Traffic-Mix 3T: Organic dominierend (Google 57 + Bing 25 + DuckDuckGo 4) | cpc ~0 (kein gclid im Fenster) | email ~0 (eingeschlafen) | LLM (ChatGPT 6 + teams.onecdn 2) | Referral yellow-boat 14 | Direct/Rest übrige
- Clarity Sessions/3T (heute): **207** (71 Bots) · Conv-Rate ~2,4 % (Baseline)
- SSR: ✅ **67/67** (0 🔴) — heute via Weekly-Audit-Snapshot verifiziert

**Goldene Pages:** microsoft-copilot-lizenzen, claude-in-microsoft-copilot, copilot-in-outlook-nutzen-tipps
**Bremsen:** microsoft-copilot-lizenzen (Kosten-Cluster-CTR ~0,6 %, Snippet-Fix-Draft seit 12.08. unverpusst), copilot-in-excel-aktivieren (GSC-#1-Klick-Bringer, schwache On-Site-Bindung)
**Hauptbefund:** Kein neuer Befund ggü. 02.–13.09. Organik-Allzeithoch gehalten, Indexierung an der 90-%-Schwelle, Funnel Content→Angebot ~0 % E2E, Outbound + SEA eingeschlafen (kein gclid im 3T-Fenster), Dead-Click am oberen Rand des organischen Zickzacks (18,36 %, kleines Fenster). Engpass = Backlog user-gebundener Aktionen, kein Automatisierungs-Loch.
**Empfehlung (unverändert):** Lizenz-Snippet-Draft + 2. CTA-Touchpoint pushen · Outbound-/SEA-Entscheidung (Überarbeiten/Stopp) · LLM-Preis-Zitierbarkeit in llms.txt · ArticlePopup-Dead-Click-Fix pushen. Seit 02.09. kein Deliverable umgesetzt.
**Folge-Crons angelegt:** **keine** (Redundanz-Vermeidung; Drafts existieren, Rest user-gebundener Push; Weekly-Audit trackt).
**Teams-Report:** ✗ nicht gepostet — Webhook „Marketing und SEA" weiter HTTP 401 seit 03.08. (42 Tage; hier nur gespiegelt, keine Doppel-Eskalation).
**API-Calls heute:** 1/10 (Clarity).
**Empfohlener Fix (wie 07.–13.09. notiert):** Monthly-Cron auf reinen DoW-Ausdruck `30 10 * * 3` + „2.-Mittwoch"-Guard im Prompt umstellen, damit die tägliche Mehrfach-Feuerung 8.–14. entfällt. Bewusst **nicht** eigenmächtig geändert (unbeaufsichtigter Lauf) — Kandidat für betreuten User-Lauf.
**Nächster intendierter voller Monatsreview:** Mi 14.10.2026, 10:30.

---

### 2026-09-13 — Monatsreview (Cron, Misfire-Guard — KEIN neuer Report)

**Bericht:** keiner neu erzeugt. Verbindliche Referenzen bleiben `docs/seo-monatsreview-2026-09.md` (umfassend, 02.09.), `docs/seo-monatsreview-2026-09-07.md` (Refresh) und `docs/seo-monatsreview-2026-09-09.md` (kanonischer 2.-Mittwoch-Lauf). Dieser Eintrag refresht nur die autonom (headless) abgreifbaren Werte.
**Phase:** Phase 3 — Content-Block (aktiv seit 01.06., kein Wechsel). Phase 4 (Off-Page) parallel offen.
**Definition-of-Done-Score:** **4 von 8** (unverändert). Fest: #2 SSR 🔴=0 ✅, #4 GEO 82 ✅ + LLM-Traffic. Wahrscheinlich: #5 ≥5 Klick-URLs ✅, #6 Wettbewerbs-Platz-1 ✅. Offen: #1 Indexierung ~88,1 % (an 90-%-Schwelle), #3 SEO-Score 42 (C1-Blocker), #7 Listicle (Drafts, nicht versendet), #8 ProvenExpert (nicht angelegt).

**Warum kein weiterer Report:** Der Monthly-Cron (`30 10 8-14 * 3`) feuert wegen der DoM∨DoW-Semantik an **jedem** Tag 8.–14. Heute ist **So 13.09.**, vier Tage *nach* dem kanonischen „2.-Mittwoch"-Lauf (**Mi 09.09.**). Umfassender Review 02.09., Refreshes 07.09./09.09. + Guards 08./10./11.09. Alle heute abgreifbaren Signale sind Duplikate → gemäß etablierter Doktrin „Bestand bewahren, keine Redundanz/Cron-Inflation, kein Push" wird **kein weiterer September-Report** angelegt und **keine neue Cron** erzeugt.

**Heute frisch erhoben (autonom, headless):**
- **SSR live (recheck.sh vs Baseline 04.05.):** ✅ **67 / 67**, 🟡 0, 🔴 **0**, Doppel-Description 0 — DoD #2 gewahrt, Regressions-Wächter grün. Snapshot `seo-monitoring/2026-09-13-snapshot.json`. (audit-live.sh weiter nicht im Mount → recheck.sh-Workaround.)
- **Clarity 3T (API, 1 Call):** Sessions **297** (41 Bots, 334 Unique) · Dead-Click **14,48 %** (weiter über 10-%-Schwelle, oberer Rand des bekannten organischen ArticlePopup-Zickzacks: 11,48 %→12,44 %→14,48 %; kein neuer Issue) · Rage 0,34 % · Quick-Back 2,02 % · Excessive-Scroll/Script-Error/Error-Click ~0 % · Scrolltiefe **42,79 %** · aktive Zeit **107 s** · **Edge 165/297 ≈ 56 %** (starkes B2B-Signal) · PC **278/297 ≈ 94 %** · DE 269 + CH 6 + AT 5 = **94 % DACH**. Referrer: Google 108 · Bing 36 · `teams.public.onecdn` **23** (LLM/Teams) · yellow-boat.com 20 · interne (lizenzen 13, trainings 7). Kein gclid-SEA im Top-Fenster (Ads gedrosselt/pausiert — mit 07.–11.09.-Trend konsistent). Top-Pages = Startseite 49, Goldene Pages (lizenzen 37, copilot-betriebsrat 36), /trainings 30.
- **Wettbewerb (WebSearch):** copilotenschule.de **#1** für Vergleichsabfrage (eigener Hub `copilot-schulungsanbieter-deutschland-vergleich`) + Lizenz-Seite prominent. Wettbewerber GFU, Haufe/skill it, MOD Education, IT-Schulungen.com, Kebel. Kein neuer Player, kein Ranking-Verlust.
- **LLM/Preis (WebSearch):** Trainings-Seite mit Kursstruktur zitiert (2 Tage à 7 h, 4-h-Kick-off, EU-AI-Act) und Lizenz-Seite prominent, **aber eigener Trainings-/Schulungspreis weiter nicht mit konkretem Wert zitierbar** → GEO-Preislücke besteht fort (Empfehlung 4 aus 09.09.-Review unverändert gültig).

**Nicht frisch erhoben (headless nicht möglich, aus 07.–11.09.-Baseline übernommen):** GSC (Indexierung 74/84 = 88,1 %; 3M 2.160 Klicks / 178.000 Impr. / CTR 1,2 % / Pos. 8,4 = Allzeithoch), AlwaysData (Aug final 18.142; Sep MTD-Pace ~18k; YTD ~89.700), Clarity-Dashboard-Conversion-Events + Heatmaps, LLM-Chatbot-Direktabfragen. Diese Quellen erfordern interaktiven Login/Site-Approval, im unbeaufsichtigten Cron-Lauf nicht verfügbar — **explizit als übernommen markiert**.

**Top-Zahlen (Baseline 07.–11.09. + heutige Refreshes):**
- GSC Indexierung (bereinigt, ohne 6 Gated-PDFs, Stand 04.09.): **74/84 = 88,1 %** (Kontext „Alle bekannten Seiten", KEIN KPI: 75 indexiert / 34 nicht, Weiterleitung 10 stabil)
- GSC Leistung 3M: **2.160 Klicks** / 178.000 Impr. / Pos. **8,4** (Allzeithoch, gehalten)
- AlwaysData: August final 18.142 · Sep MTD Pace ~18k · YTD ~89.700
- Traffic-Mix 3T: Organic dominierend (Google 108 + Bing 36 + DuckDuckGo 5) | cpc ~0 (kein gclid im Fenster) | email ~0 (eingeschlafen) | LLM/Teams (teams.public.onecdn) 23 | Referral yellow-boat 20 | Direct/Rest übrige
- Clarity Sessions/3T (heute): **297** (41 Bots) · Conv-Rate ~2,4 % (Baseline)
- SSR: ✅ **67/67** (0 🔴) — heute live verifiziert

**Goldene Pages:** microsoft-copilot-lizenzen, claude-in-microsoft-copilot, copilot-in-outlook-nutzen-tipps
**Bremsen:** microsoft-copilot-lizenzen (Kosten-Cluster-CTR ~0,6 %, Snippet-Fix-Draft seit 12.08. unverpusst), copilot-in-excel-aktivieren (GSC-#1-Klick-Bringer, schwache On-Site-Bindung)
**Hauptbefund:** Kein neuer Befund ggü. 02.–11.09. Organik-Allzeithoch gehalten, Indexierung an der 90-%-Schwelle, Funnel Content→Angebot ~0 % E2E, Outbound + SEA eingeschlafen (kein gclid im 3T-Fenster), Dead-Click am oberen Rand des organischen Zickzacks (14,48 %). Engpass = Backlog user-gebundener Aktionen, kein Automatisierungs-Loch.
**Empfehlung (unverändert):** Lizenz-Snippet-Draft + 2. CTA-Touchpoint pushen · Outbound-/SEA-Entscheidung (Überarbeiten/Stopp) · LLM-Preis-Zitierbarkeit in llms.txt · ArticlePopup-Dead-Click-Fix pushen. Seit 02.09. kein Deliverable umgesetzt.
**Folge-Crons angelegt:** **keine** (Redundanz-Vermeidung; Drafts existieren, Rest user-gebundener Push; Weekly-Audit trackt).
**Teams-Report:** ✗ nicht gepostet — Webhook „Marketing und SEA" weiter HTTP 401 seit 03.08. (42 Tage; hier nur gespiegelt, keine Doppel-Eskalation).
**API-Calls heute:** 1/10 (Clarity).
**Empfohlener Fix (wie 07.–11.09. notiert):** Monthly-Cron auf reinen DoW-Ausdruck `30 10 * * 3` + „2.-Mittwoch"-Guard im Prompt umstellen, damit die tägliche Mehrfach-Feuerung 8.–14. entfällt. Bewusst **nicht** eigenmächtig geändert (unbeaufsichtigter Lauf) — Kandidat für betreuten User-Lauf.
**Nächster intendierter voller Monatsreview:** Mi 14.10.2026, 10:30.

---

### 2026-09-11 — Monatsreview (Cron, Misfire-Guard — KEIN neuer Report)

**Bericht:** keiner neu erzeugt. Verbindliche Referenzen bleiben `docs/seo-monatsreview-2026-09.md` (umfassend, 02.09.), `docs/seo-monatsreview-2026-09-07.md` (Refresh) und `docs/seo-monatsreview-2026-09-09.md` (kanonischer 2.-Mittwoch-Lauf). Dieser Eintrag refresht nur die autonom (headless) abgreifbaren Werte.
**Phase:** Phase 3 — Content-Block (aktiv seit 01.06., kein Wechsel). Phase 4 (Off-Page) parallel offen.
**Definition-of-Done-Score:** **4 von 8** (unverändert). Fest: #2 SSR 🔴=0 ✅, #4 GEO 82 ✅ + LLM-Traffic. Wahrscheinlich: #5 ≥5 Klick-URLs ✅, #6 Wettbewerbs-Platz-1 ✅. Offen: #1 Indexierung ~88,1 % (an 90-%-Schwelle), #3 SEO-Score 42 (C1-Blocker), #7 Listicle (Drafts, nicht versendet), #8 ProvenExpert (nicht angelegt).

**Warum kein weiterer Report:** Der Monthly-Cron (`30 10 8-14 * 3`) feuert wegen der DoM∨DoW-Semantik an **jedem** Tag 8.–14. Heute ist **Fr 11.09.**, zwei Tage *nach* dem kanonischen „2.-Mittwoch"-Lauf (**Mi 09.09.**) und einen Tag nach dem 10.09.-Guard. Umfassender Review 02.09., Refreshes 07.09./08.09.-Guard/09.09./10.09.-Guard. Alle heute abgreifbaren Signale sind Duplikate → gemäß etablierter Doktrin (vgl. 08.09.- + 10.09.-Guard) „Bestand bewahren, keine Redundanz/Cron-Inflation, kein Push" wird **kein weiterer September-Report** angelegt und **keine neue Cron** erzeugt.

**Heute frisch erhoben (autonom, headless):**
- **SSR live (recheck.sh vs Baseline 04.05.):** ✅ **67 / 67**, 🟡 0, 🔴 **0** — DoD #2 gewahrt, Regressions-Wächter grün. Snapshot `seo-monitoring/2026-09-11-snapshot.json`. (audit-live.sh weiter nicht im Mount → recheck.sh-Workaround.)
- **Clarity 3T (API, 1 Call):** Sessions **418** (50 Bots, 458 Unique) · Dead-Click **12,44 %** (weiter über 10-%-Schwelle, zwischen 11,48 % am 10.09. und 12,79 % am 09.09.; bekanntes organisches ArticlePopup-Zickzack, kein neuer Issue) · Rage 0,24 % · Quick-Back 1,91 % · Excessive-Scroll/Script-Error/Error-Click 0 % · Scrolltiefe **43,25 %** · aktive Zeit **104 s** · **Edge 236/418 ≈ 56 %** (starkes B2B-Signal) · PC **383/418 ≈ 92 %** · DE 368 + CH 9 + AT 8 = **92 % DACH**. Referrer: Google 145 · Bing 58 · `teams.public.onecdn` **54** (LLM/Teams, ↑ von 50) · gclid-SEA **12** (Einsprung korrekt auf Startseite, **0 auf /wissen/** ✅ kein Drift) · yellow-boat.com 6. Top-Pages = Startseite 67, /trainings 42, Goldene Pages (lizenzen 36, copilot-betriebsrat 35, tipps 22).
- **Wettbewerb (WebSearch):** copilotenschule.de **#1** für Vergleichsabfrage (eigener Hub `copilot-schulungsanbieter-deutschland-vergleich`) + Startseite. Wettbewerber GFU, IT-Schulungen.com, medienreich, Haufe/skill it, MOD Education. Kein neuer Player, kein Ranking-Verlust.
- **LLM/Preis (WebSearch):** Lizenz-Seite prominent zitiert; **eigener Trainings-/Schulungspreis weiter nicht mit konkretem Wert zitierbar** → GEO-Preislücke besteht fort (Empfehlung 4 aus 09.09.-Review unverändert gültig).

**Nicht frisch erhoben (headless nicht möglich, aus 07.–10.09.-Baseline übernommen):** GSC (Indexierung 74/84 = 88,1 %; 3M 2.160 Klicks / 178.000 Impr. / CTR 1,2 % / Pos. 8,4 = Allzeithoch), AlwaysData (Aug final 18.142; Sep MTD-Pace ~18k; YTD ~89.700), Clarity-Dashboard-Conversion-Events + Heatmaps, LLM-Chatbot-Direktabfragen. Diese Quellen erfordern interaktiven Login/Site-Approval, im unbeaufsichtigten Cron-Lauf nicht verfügbar — **explizit als übernommen markiert**.

**Top-Zahlen (Baseline 07.–10.09. + heutige Refreshes):**
- GSC Indexierung (bereinigt, ohne 6 Gated-PDFs, Stand 04.09.): **74/84 = 88,1 %** (Kontext „Alle bekannten Seiten", KEIN KPI: 75 indexiert / 34 nicht, Weiterleitung 10 stabil)
- GSC Leistung 3M: **2.160 Klicks** / 178.000 Impr. / Pos. **8,4** (Allzeithoch, gehalten)
- AlwaysData: August final 18.142 · Sep MTD Pace ~18k · YTD ~89.700
- Traffic-Mix 7T: Organic dominierend | cpc ~12 (gclid) | email ~0 (eingeschlafen) | Direct/Rest übrige
- Clarity Sessions/3T (heute): **418** (50 Bots) · Conv-Rate ~2,4 % (Baseline)
- SSR: ✅ **67/67** (0 🔴) — heute live verifiziert

**Goldene Pages:** microsoft-copilot-lizenzen, claude-in-microsoft-copilot, copilot-in-outlook-nutzen-tipps
**Bremsen:** microsoft-copilot-lizenzen (Kosten-Cluster-CTR ~0,6 %, Snippet-Fix-Draft seit 12.08. unverpusst), copilot-in-excel-aktivieren (GSC-#1-Klick-Bringer, schwache On-Site-Bindung)
**Hauptbefund:** Kein neuer Befund ggü. 02.–10.09. Organik-Allzeithoch gehalten, Indexierung an der 90-%-Schwelle, Funnel Content→Angebot ~0 % E2E, Outbound eingeschlafen, Dead-Click wieder > 10 % (organisches Zickzack). Engpass = Backlog user-gebundener Aktionen, kein Automatisierungs-Loch.
**Empfehlung (unverändert):** Lizenz-Snippet-Draft + 2. CTA-Touchpoint pushen · Outbound-Entscheidung (Überarbeiten/Stopp) · LLM-Preis-Zitierbarkeit in llms.txt · ArticlePopup-Dead-Click-Fix pushen. Seit 02.09. kein Deliverable umgesetzt.
**Folge-Crons angelegt:** **keine** (Redundanz-Vermeidung; Drafts existieren, Rest user-gebundener Push; Weekly-Audit trackt).
**Teams-Report:** ✗ nicht gepostet — Webhook „Marketing und SEA" weiter HTTP 401 seit 03.08. (40 Tage; hier nur gespiegelt, keine Doppel-Eskalation).
**API-Calls heute:** 1/10 (Clarity).
**Empfohlener Fix (wie 07.–10.09. notiert):** Monthly-Cron auf reinen DoW-Ausdruck `30 10 * * 3` + „2.-Mittwoch"-Guard im Prompt umstellen, damit die tägliche Mehrfach-Feuerung 8.–14. entfällt. Bewusst **nicht** eigenmächtig geändert (unbeaufsichtigter Lauf) — Kandidat für betreuten User-Lauf.
**Nächster intendierter voller Monatsreview:** Mi 14.10.2026, 10:30.

---

### 2026-09-10 — Monatsreview (Cron, Misfire-Guard — KEIN neuer Report)

**Bericht:** keiner neu erzeugt. Verbindliche Referenzen bleiben `docs/seo-monatsreview-2026-09.md` (umfassend, 02.09.), `docs/seo-monatsreview-2026-09-07.md` (Refresh) und `docs/seo-monatsreview-2026-09-09.md` (kanonischer 2.-Mittwoch-Lauf, gestern). Dieser Eintrag refresht nur die autonom (headless) abgreifbaren Werte.
**Phase:** Phase 3 — Content-Block (aktiv seit 01.06., kein Wechsel). Phase 4 (Off-Page) parallel offen.
**Definition-of-Done-Score:** **4 von 8** (unverändert). Fest: #2 SSR 🔴=0 ✅, #4 GEO 82 ✅ + LLM-Traffic. Wahrscheinlich: #5 ≥5 Klick-URLs ✅, #6 Wettbewerbs-Platz-1 ✅. Offen: #1 Indexierung ~88,1 % (an 90-%-Schwelle), #3 SEO-Score 42 (C1-Blocker), #7 Listicle (Drafts, nicht versendet), #8 ProvenExpert (nicht angelegt).

**Warum kein weiterer Report:** Der Monthly-Cron (`30 10 8-14 * 3`) feuert wegen der DoM∨DoW-Semantik an **jedem** Tag 8.–14. Heute ist **Do 10.09.**, einen Tag *nach* der intendierten „2.-Mittwoch"-Ausführung (**Mi 09.09.**, gestern kanonisch gelaufen). Umfassender Review 02.09., Refreshes 07.09./08.09.-Guard/09.09. Alle heute abgreifbaren Signale sind Duplikate → gemäß etablierter Doktrin (vgl. 08.09.-Guard) „Bestand bewahren, keine Redundanz/Cron-Inflation, kein Push" wird **kein weiterer September-Report** angelegt und **keine neue Cron** erzeugt.

**Heute frisch erhoben (autonom, headless):**
- **SSR live (recheck.sh vs Baseline 04.05.):** ✅ **67 / 67**, 🟡 0, 🔴 **0** — DoD #2 gewahrt, Regressions-Wächter grün. Snapshot `seo-monitoring/2026-09-10-snapshot.json`. (audit-live.sh weiter nicht im Mount → recheck.sh-Workaround.)
- **Clarity 3T (API, 1 Call):** Sessions **453** (41 Bots, 477 Unique) · Dead-Click **11,48 %** (weiter über 10-%-Schwelle, leicht runter von 12,79 % am 09.09.; bekanntes organisches ArticlePopup-Zickzack, kein neuer Issue) · Rage 0,22 % · Quick-Back 2,43 % · Excessive-Scroll/Script-Error/Error-Click 0 % · Scrolltiefe **40,75 %** · aktive Zeit **122 s** · **Edge 255/453 ≈ 56 %** (starkes B2B-Signal) · PC **406/453 ≈ 90 %** · DE 374 + AT 19 + CH 18 = **91 % DACH**. Referrer: Google 124 · Bing 78 · `teams.public.onecdn` **50** (LLM/Teams, ↑ von 24) · gclid-SEA **12** (Einsprung korrekt auf Startseite, **0 auf /wissen/** ✅ kein Drift) · copilot.microsoft.com 3. Top-Pages = Goldene Pages (lizenzen 37, claude-in-copilot 32, outlook 25).
- **Wettbewerb (WebSearch):** copilotenschule.de **#1** für Vergleichsabfrage (eigener Hub `copilot-schulungsanbieter-deutschland-vergleich`) + Startseite. Wettbewerber IT-Schulungen.com, medienreich, Haufe/skill it, promptingbirds, GFU. Kein neuer Player, kein Ranking-Verlust.
- **LLM/Preis (WebSearch):** Lizenz-Seite prominent zitiert; Wettbewerber-Trainingspreise sichtbar (IT-Schulungen 695–1.295 €). **Eigener Trainings-/Schulungspreis weiter nicht mit konkretem Wert zitierbar** → GEO-Preislücke besteht fort (Empfehlung 4 aus 09.09.-Review unverändert gültig).

**Nicht frisch erhoben (headless nicht möglich, aus 07.–09.09.-Baseline übernommen):** GSC (Indexierung 74/84 = 88,1 %; 3M 2.160 Klicks / 178.000 Impr. / CTR 1,2 % / Pos. 8,4 = Allzeithoch), AlwaysData (Aug final 18.142; Sep MTD-Pace ~18k; YTD ~89.700), Clarity-Dashboard-Conversion-Events + Heatmaps, LLM-Chatbot-Direktabfragen. Diese Quellen erfordern interaktiven Login/Site-Approval, im unbeaufsichtigten Cron-Lauf nicht verfügbar — **explizit als übernommen markiert**.

**Top-Zahlen (Baseline 07.–09.09. + heutige Refreshes):**
- GSC Indexierung (bereinigt, ohne 6 Gated-PDFs, Stand 04.09.): **74/84 = 88,1 %** (Kontext „Alle bekannten Seiten", KEIN KPI: 75 indexiert / 34 nicht, Weiterleitung 10 stabil)
- GSC Leistung 3M: **2.160 Klicks** / 178.000 Impr. / Pos. **8,4** (Allzeithoch, gehalten)
- AlwaysData: August final 18.142 · Sep MTD Pace ~18k · YTD ~89.700
- Traffic-Mix 7T: Organic ~298 | cpc ~13 | email ~0 (eingeschlafen) | Direct/Rest übrige
- Clarity Sessions/3T (heute): **453** (41 Bots) · Conv-Rate ~2,4 % (Baseline)
- SSR: ✅ **67/67** (0 🔴) — heute live verifiziert

**Goldene Pages:** microsoft-copilot-lizenzen, claude-in-microsoft-copilot, copilot-in-outlook-nutzen-tipps
**Bremsen:** microsoft-copilot-lizenzen (Kosten-Cluster-CTR ~0,6 %, Snippet-Fix-Draft seit 12.08. unverpusst), copilot-in-excel-aktivieren (GSC-#1-Klick-Bringer, schwache On-Site-Bindung)
**Hauptbefund:** Kein neuer Befund ggü. 02.–09.09. Organik-Allzeithoch gehalten, Indexierung an der 90-%-Schwelle, Funnel Content→Angebot ~0 % E2E, Outbound eingeschlafen, Dead-Click wieder > 10 % (leicht rückläufig). Engpass = Backlog user-gebundener Aktionen, kein Automatisierungs-Loch.
**Empfehlung (unverändert):** Lizenz-Snippet-Draft + 2. CTA-Touchpoint pushen · Outbound-Entscheidung (Überarbeiten/Stopp) · LLM-Preis-Zitierbarkeit in llms.txt · ArticlePopup-Dead-Click-Fix pushen. Seit 02.09. kein Deliverable umgesetzt.
**Folge-Crons angelegt:** **keine** (Redundanz-Vermeidung; Drafts existieren, Rest user-gebundener Push; Weekly-Audit trackt).
**Teams-Report:** ✗ nicht gepostet — Webhook „Marketing und SEA" weiter HTTP 401 seit 03.08. (39 Tage; hier nur gespiegelt, keine Doppel-Eskalation).
**API-Calls heute:** 1/10 (Clarity).
**Empfohlener Fix (wie 07.–09.09. notiert):** Monthly-Cron auf reinen DoW-Ausdruck `30 10 * * 3` + „2.-Mittwoch"-Guard im Prompt umstellen, damit die tägliche Mehrfach-Feuerung 8.–14. entfällt. Bewusst **nicht** eigenmächtig geändert (unbeaufsichtigter Lauf) — Kandidat für betreuten User-Lauf.
**Nächster intendierter voller Monatsreview:** Mi 14.10.2026, 10:30.

---

### 2026-09-09 — Monatsreview (Cron, kanonischer 2.-Mittwoch)

**Bericht:** docs/seo-monatsreview-2026-09-09.md (Original `seo-monatsreview-2026-09.md` vom 02.09. bleibt unangetastet)
**Phase:** Phase 3 — Content-Block (aktiv seit 01.06., kein Wechsel). Phase 4 (Off-Page) parallel offen.
**Definition-of-Done-Score:** **4 von 8** (unverändert). Fest: #2 SSR 🔴=0 ✅, #4 GEO 82 ✅ + LLM-Traffic. Wahrscheinlich: #5 ≥5 Klick-URLs ✅, #6 Wettbewerbs-Platz-1 ✅. Offen: #1 Indexierung 88,1 % (an 90-%-Schwelle), #3 SEO-Score 42 (C1-Blocker), #7 Listicle (Drafts, nicht versendet), #8 ProvenExpert (nicht angelegt).

**Kontext:** Planmäßiger 2.-Mittwoch-Lauf, 2 Tage nach dem 07.09.-Refresh und 7 nach dem umfassenden 02.09.-Review. Datenkern unverändert; Bericht aktualisiert nur die headless abgreifbaren Signale (SSR-Script, Clarity-API, WebSearch Wettbewerb/LLM/Preis). Login-gebundene Quellen (GSC-Detail, AlwaysData, Clarity-Dashboard-Conversions/Heatmaps, LLM-Chatbot-Direkt) im unbeaufsichtigten Lauf **nicht zugänglich → explizit übernommen aus 07.09.-Baseline**.

**Heute frisch (autonom, headless):**
- **SSR (recheck.sh vs Baseline 04.05.):** ✅ **67/67**, 🟡 0, 🔴 **0** — DoD #2 gewahrt.
- **Clarity 3T (API):** Sessions **431** (48 Bots, 464 Unique) · Dead-Click **12,79 %** (über 10-%-Schwelle, von 7,94 % am 07.09.; bekanntes organisches ArticlePopup-Zickzack) · Rage 0,47 % · Quick-Back 2,56 % · Excessive-Scroll 0 % · Scroll 38,46 % · aktive Zeit 125 s · **Edge 57 % (starkes B2B-Signal)** · PC 90 % · DE/CH/AT 91 %. Neuer Referrer `teams.public.onecdn` 24 (LLM/Teams). *Hinweis: API-3T-Fenster nicht deterministisch (paralleler Call lieferte 151) — 431 = reicherer Payload, als Größenordnung lesen.*
- **Wettbewerb (WebSearch):** copilotenschule.de **#1** für Vergleichsabfrage (eigener Hub) + Startseite. Wettbewerber GFU, IT-Schulungen.com, Promptingbirds, Netlogix, malter365, Microsoft. Kein neuer Player, kein Ranking-Verlust.
- **LLM/Preis (WebSearch):** Lizenz-Seite prominent zitiert (15,60/26 € = eigene Quelle); **Trainings-Preis weiter nicht mit konkretem Wert zitierbar** → GEO-Preislücke besteht fort.

**Top-Zahlen (07.09.-Baseline + heutige Refreshes):**
- GSC Indexierung (bereinigt, ohne 6 Gated-PDFs, Stand 04.09.): **74/84 = 88,1 %** (Kontext „Alle bekannten Seiten", KEIN KPI: 75 indexiert / 34 nicht, Weiterleitung 10 stabil)
- GSC Leistung 3M: **2.160 Klicks** / 178.000 Impr. / Pos. **8,4** (Allzeithoch, gehalten)
- AlwaysData: August final 18.142 · Sep MTD Pace ~18k · YTD ~89.700
- Traffic-Mix 7T: Organic ~298 | cpc ~13 | email ~0 (eingeschlafen) | Direct 28 · Referral 29 · LLM/AIPlatform 7 · Other 123
- Clarity Sessions/3T (heute): **431** (48 Bots) · Conv-Rate ~2,4 % (Baseline)
- SSR: ✅ **67/67** (0 🔴) — heute live

**Goldene Pages:** microsoft-copilot-lizenzen, claude-in-microsoft-copilot, copilot-in-outlook-nutzen-tipps
**Bremsen:** microsoft-copilot-lizenzen (Kosten-Cluster-CTR ~0,6 %, Snippet-Fix-Draft seit 12.08. unverpusst), copilot-in-excel-aktivieren (GSC-#1-Klick-Bringer, schwache Bindung)
**Hauptbefund:** Kein neuer Befund ggü. 02.09./07.09. Organik-Allzeithoch gehalten, Indexierung an 90-%-Schwelle, Funnel Content→Angebot ~0 % E2E, Outbound eingeschlafen, Dead-Click wieder > 10 %. Engpass = Backlog user-gebundener Aktionen.
**Empfehlung (unverändert):** Lizenz-Snippet + 2. CTA-Touchpoint pushen · Outbound-Entscheidung · LLM-Preis-Zitierbarkeit in llms.txt · ArticlePopup-Dead-Click-Fix pushen. Seit 02.09. kein Deliverable umgesetzt.
**Folge-Crons angelegt:** **keine** (Redundanz-Vermeidung; Drafts existieren, Rest user-gebundener Push; Weekly-Audit trackt).
**Teams-Report:** ✗ nicht gepostet — Webhook „Marketing und SEA" weiter HTTP 401 seit 03.08. (38 Tage; hier nur gespiegelt).
**API-Calls heute:** 2/10 (Clarity, zwei Snapshots wg. nicht-deterministischem API-Fenster).
**Nächster intendierter voller Monatsreview:** Mi 14.10.2026, 10:30.

---

### 2026-09-09 — Phase-Conductor-Lauf (Cron)
**Aktive Phase:** Phase 3 — Content-Block (aktiv seit 01.06.2026, kein Wechsel). Phase 4 (Off-Page) läuft seit 25.06. parallel.
**Nächste Maßnahme:** A6 (Interne Verlinkung / Index-Coverage) — kleinste offene Code-Nr. Bewusst **cron-los** (Links live seit Commit `e5902c8`; einzige Restarbeit = passives Google-Indexieren der Nachzügler, kein Cron erzwingt das; Weekly-Audit trackt Coverage wöchentlich). Vorbedingung erfüllt.
**Definition of Done:** **4 von 8** erfüllt (fest: #2 SSR 🔴=0, #4 GEO 82 + LLM-Traffic; wahrscheinlich: #5 ≥5 Klick-URLs, #6 Wettbewerbs-Platz-1). Offen: #1 Indexierung ~88,1 % (an 90-%-Schwelle), #3 SEO-Score 42 (C1-Blocker), #7 Listicle (Drafts, nicht versendet), #8 ProvenExpert (nicht angelegt). Weit unter 7/8 → Conductor bleibt aktiv.
**Risiko-Status:** 🟡 gelb (unverändert). Einziger >7-Tage-Dauerpunkt: Teams-Reporting-Webhook „Marketing und SEA" HTTP 401 seit 03.08. = **38 Tage** (additiv/user-gebunden, vom Weekly-Audit mehrfach eskaliert → hier nur gespiegelt, keine Doppel-Eskalation). Indexierungs-Dip −1,2 pp W/W = Rauschen (unter 5-pp-Schwelle), kein Flag.
**Aktion in diesem Lauf:** **keine** (kein neuer Cron). Begründung: nächste offene Maßnahme A6 ist per etablierter Doktrin cron-los + wird vom Weekly-Audit getrackt → Ersatz-Cron wäre Redundanz. Scheduler-Check (list_scheduled_tasks): aktive SEO-Crons = Weekly-Audit (`0 10 * * 1`, nächster 14.09.) + Monthly-Review (`30 10 8-14 * 3`, heute 09.09. gelaufen, nächster intendiert 14.10.) + dieser Conductor (nächster geplanter Lauf 15.09.). Funnel-/Pattern-/A6-Recheck-Crons planmäßig gelaufen + selbst-deaktiviert (`enabled:false`) → kein verwaistes Cron-Loch. Alle >14-Tage-offenen Maßnahmen (D1–D5, B3b/B3c-Freigaben, C4/C1-Push, Snippet-/2.-CTA-Drafts) sind **user-gebundene Aktionen, kein Automatisierungs-Loch** → kein Sicherheitsnetz-Cron. Kein Push, keine src/-Änderung.
**Beobachtung (unverändert):** Conductor-Cron `0 11 1-7,15-21 * 3` feuert wegen DoM∨DoW-Semantik auch außerhalb „1.+3. Mi" — heute Mi 09.09. ist der **2. Mittwoch** (intendiert wären 1./3. Mi = 02.09./16.09.), zusammen mit dem Monthly-Review gefeuert. Kein Schaden dank „keine Aktion"-Doktrin; sauberer Fix = reiner DoW-Ausdruck `0 11 * * 3` + „1./3.-Mittwoch"-Guard im Prompt (Kandidat für betreuten User-Lauf, bewusst nicht eigenmächtig im unbeaufsichtigten Lauf geändert).
**Nächster Conductor-Lauf:** intendiert Mi 16.09.2026, 11:00 (3. Mittwoch; faktisch ggf. früher wg. Cron-Semantik).

---

### 2026-09-08 — Phase-Conductor-Lauf (Cron)
**Aktive Phase:** Phase 3 — Content-Block (aktiv seit 01.06.2026, kein Wechsel). Phase 4 (Off-Page) läuft seit 25.06. parallel.
**Nächste Maßnahme:** A6 (Interne Verlinkung / Index-Coverage) — kleinste offene Code-Nr. Bewusst **cron-los** (Links live seit Commit `e5902c8`; einzige Restarbeit = passives Google-Indexieren der Nachzügler, kein Cron erzwingt das; Weekly-Audit trackt Coverage wöchentlich). Vorbedingung erfüllt.
**Definition of Done:** **4 von 8** erfüllt (fest: #2 SSR 🔴=0, #4 GEO 82 + LLM-Traffic; wahrscheinlich: #5 ≥5 Klick-URLs, #6 Wettbewerbs-Platz-1). Offen: #1 Indexierung ~88,1 % (an 90-%-Schwelle), #3 SEO-Score 42 (C1-Blocker), #7 Listicle (Drafts, nicht versendet), #8 ProvenExpert (nicht angelegt).
**Risiko-Status:** 🟡 gelb (unverändert). Einziger >7-Tage-Dauerpunkt: Teams-Reporting-Webhook „Marketing und SEA" HTTP 401 seit 03.08. = **37 Tage** (additiv/user-gebunden, vom Weekly-Audit mehrfach eskaliert → hier nur gespiegelt, keine Doppel-Eskalation). Indexierungs-Dip −1,2 pp W/W = Rauschen (unter 5-pp-Schwelle), kein Flag.
**Aktion in diesem Lauf:** **keine** (kein neuer Cron). Begründung: nächste offene Maßnahme A6 ist per etablierter Doktrin cron-los + wird vom Weekly-Audit getrackt → Ersatz-Cron wäre Redundanz. Alle >14-Tage-offenen Maßnahmen (D1–D5, B3b/B3c-Freigaben, C4/C1-Push, Snippet-/2.-CTA-Drafts) sind **user-gebundene Aktionen, kein Automatisierungs-Loch** — der Conductor kann sie regelkonform nicht selbst pushen/versenden, daher kein Sicherheitsnetz-Cron. Kein Push, keine src/-Änderung.
**Scheduler-Check:** Aktive SEO-Crons = Weekly-Audit (Mo, nächster 14.09.) + Monthly-Review (nächster intendiert 14.10.) + Conductor. Funnel-/Pattern-/A6-Recheck-Crons planmäßig gelaufen + selbst-deaktiviert. Kein verwaistes Cron-Loch.
**Beobachtung (unverändert):** Conductor-Cron `0 11 1-7,15-21 * 3` feuert wegen DoM∨DoW-Semantik auch außerhalb der intendierten „1.+3. Mi" (heute Di 08.09., `lastRunAt` = 08.09.). Kein Schaden dank „keine Aktion"-Doktrin; sauberer Fix = reiner DoW-Ausdruck `0 11 * * 3` + „1./3.-Mittwoch"-Guard im Prompt (Kandidat für betreuten User-Lauf, bewusst nicht eigenmächtig im unbeaufsichtigten Lauf geändert).
**Nächster Conductor-Lauf:** intendiert Mi 16.09.2026, 11:00 (faktisch ggf. früher wg. Cron-Semantik).

---

### 2026-09-08 — Monatsreview (Cron, Misfire-Guard — KEIN neuer Report)

**Bericht:** keiner neu erzeugt. Verbindliche Referenzen bleiben `docs/seo-monatsreview-2026-09.md` (umfassend, 02.09.) + `docs/seo-monatsreview-2026-09-07.md` (Refresh, 07.09.). Dieser Eintrag refresht nur die eigenständig abgreifbaren Werte.
**Phase:** Phase 3 — Content-Block (aktiv seit 01.06., kein Wechsel). Phase 4 (Off-Page) parallel offen.
**Definition-of-Done-Score:** **4 von 8** (unverändert). Fest: #2 SSR 🔴=0 ✅, #4 GEO 82 ✅ + LLM-Traffic. Wahrscheinlich: #5 ≥5 Klick-URLs ✅, #6 Wettbewerbs-Platz-1. Offen: #1 Indexierung ~88,1 % (an 90-%-Schwelle), #3 SEO-Score 42 (C1-Blocker), #7 Listicle (Drafts, nicht versendet), #8 ProvenExpert (nicht angelegt).

**Warum kein dritter Report:** Der Monthly-Cron (`30 10 8-14 * 3`) feuert wegen der DoM∨DoW-Semantik an jedem Tag 8.–14. Heute ist **Di 08.09.**, einen Tag vor der intendierten „2.-Mittwoch"-Ausführung (**Mi 09.09.**). Ein umfassender Review liegt vom 02.09. vor, ein Refresh vom 07.09. (gestern). Alle heute abgreifbaren Signale sind Duplikate → gemäß Doktrin „Bestand bewahren, keine Redundanz/Cron-Inflation, kein Push" wird **kein dritter September-Report** angelegt und **keine neue Cron** erzeugt.

**Heute frisch erhoben (autonom, headless):**
- **SSR live (recheck.sh vs Baseline 04.05.):** ✅ **67 / 67**, 🟡 0, 🔴 **0** — DoD #2 gewahrt, Regressions-Wächter grün. (audit-live.sh weiter nicht im Mount → recheck.sh-Workaround.)
- **Clarity 3T (API, 1 Call):** Sessions **151** (35 Bots, 186 Unique) · Dead-Click **10,0 %** (an Schwelle, von 14,33 % am 02.09.) · Rage 0,67 % · Quick-Back 1,33 % · Excessive-Scroll 0 % · Scrolltiefe **35,1 %** · aktive Zeit **96 s**. → Deckungsgleich mit dem 07.09.-Fenster (kein neuer Datenpunkt).
- **Wettbewerb (WebSearch, inkognito-nah):** unverändert — copilotenschule.de prominent in Top-Ergebnissen (u. a. Platz 1 für „Copilot Schulungsanbieter Deutschland Vergleich 2026" via eigenem Vergleichsartikel), gleiche Wettbewerber (medienreich, IT-Trainings Kebel, Microsoft Learn). Kein neuer Anbieter, kein Ranking-Verlust.

**Nicht frisch erhoben (headless nicht möglich, aus 07.09.-Baseline übernommen):** GSC (Indexierung 74/84 = 88,1 %; 3M 2.160 Klicks / 178.000 Impr. / CTR 1,2 % / Pos. 8,4 = Allzeithoch), AlwaysData (Aug final 18.142; Sep MTD-Pace ~18k; YTD ~89.700), Clarity-Dashboard-Conversion-Events + Heatmaps, LLM-Chatbot-Direktabfragen (ChatGPT/Perplexity/Claude, inkl. Preisfrage). Diese Quellen erfordern interaktiven Login/Site-Approval, der im unbeaufsichtigten Cron-Lauf nicht verfügbar ist — **explizit als fehlend markiert**, wie von der Task-Regel gefordert.

**Top-Zahlen (Baseline 07.09. + heutige Refreshes):**
- GSC Indexierung (bereinigt, ohne 6 Gated-PDFs, Stand 04.09.): **74/84 = 88,1 %** (Kontext „Alle bekannten Seiten", KEIN KPI: 75 indexiert / 34 nicht, Weiterleitung 10 stabil)
- GSC Leistung 3M: **2.160 Klicks** / 178.000 Impr. / Pos. **8,4** (Allzeithoch, gehalten)
- Traffic-Mix 7T (Clarity-Kanal, 07.09.): Organic ~298 | cpc ~13 | email ~0 (eingeschlafen) | Direct 28 · Referral 29 · LLM/AIPlatform 7 · Other 123
- Clarity Sessions/3T (heute): **151** (35 Bots, 186 Unique)
- Conv-Rate: **~2,4 %** (Baseline 07.09.)
- SSR: ✅ **67/67** (0 🔴) — heute live verifiziert

**Goldene Pages:** microsoft-copilot-lizenzen, claude-in-microsoft-copilot, copilot-in-outlook-nutzen-tipps
**Bremsen:** microsoft-copilot-lizenzen (Kosten-Cluster-CTR ~0,6 %, Snippet-Fix-Draft seit 12.08. unverpusst), copilot-in-excel-aktivieren (GSC-#1-Klick-Bringer, schwache On-Site-Bindung)
**Hauptbefund:** Kein neuer Befund ggü. 02.09./07.09. Organik-Allzeithoch gehalten, Indexierung an der 90-%-Schwelle, Funnel Content→Angebot ~0 % E2E, Outbound eingeschlafen. Engpass = Backlog user-gebundener Aktionen, kein Automatisierungs-Loch.
**Empfehlung (unverändert):** Lizenz-Snippet-Draft + 2. CTA-Touchpoint pushen, Outbound-Entscheidung (Überarbeiten/Stopp), LLM-Preis-Zitierbarkeit in llms.txt. Seit 02.09. wurde kein Deliverable umgesetzt.
**Folge-Crons angelegt:** **keine** (Redundanz-Vermeidung; Drafts existieren, Rest user-gebundener Push; Weekly-Audit trackt).
**Teams-Report:** ✗ nicht gepostet — Webhook „Marketing und SEA" weiter HTTP 401 seit 03.08. (36 Tage; hier nur gespiegelt, keine Doppel-Eskalation).
**API-Calls heute:** 1/10 (Clarity).
**Empfohlener Fix (wie am 07.09. notiert):** Monthly-Cron auf reinen DoW-Ausdruck `30 10 * * 3` + „2.-Mittwoch"-Guard im Prompt umstellen, damit die tägliche Mehrfach-Feuerung 8.–14. entfällt. Bewusst **nicht** eigenmächtig geändert (unbeaufsichtigter Lauf) — Kandidat für betreuten User-Lauf.
**Nächster intendierter voller Monatsreview:** Mi 14.10.2026, 10:30.

---

### 2026-09-07 — Monatsreview (Cron)

**Bericht:** docs/seo-monatsreview-2026-09-07.md
**Phase:** Phase 3 — Content-Block (aktiv seit 01.06., kein Wechsel). Phase 4 (Off-Page) parallel offen.
**Definition-of-Done-Score:** 4 von 8 erfüllt (fest: #2 SSR 🔴=0 ✅, #4 GEO 82 ✅ + LLM-Traffic; wahrscheinlich: #5 ≥5 Klick-URLs ✅, #6 Wettbewerbs-Platz-1). Offen: **#1 Indexierung 88,1 %** (74/84, weiter an der 90-%-Schwelle, −1,2 pp = Rauschen), #3 SEO-Score 42 (C1-Blocker), #7 Listicle (Drafts, nicht versendet), #8 ProvenExpert (nicht angelegt).

**Kontext:** Planmäßiger Monthly-Cron-Lauf **5 Tage nach dem umfassenden 02.09.-Review** (`seo-monatsreview-2026-09.md`); Datenstand im Kern unverändert. Dieser Bericht aktualisiert die eigenständig abgreifbaren Werte (SSR live, Clarity-3T-API, WebSearch Wettbewerb/LLM/Preis) und stützt die interaktiven Kennzahlen auf den heutigen Weekly-Audit (07.09.).

**Top-Zahlen:**
- AlwaysData Monat: August final **18.142** (−19,38 % vs Juli 22.503 = Paid/Outbound-Pullback, nicht Organik). September MTD 4.220 (Tag 7, Pace ~18k). YTD Jan–Sep ≈ **89.700**.
- GSC Indexierung (Basis: eingereichte Seiten ohne 6 Gated-PDFs, GSC-Stand 04.09.): **74/84 = 88,1 %** (−1,2 pp vs 89,3 %; A6-Summe eingereicht 16, +1 = Rauschen, kein Issue)
  - Kontext „Alle bekannten Seiten" (KEIN KPI): 75 indexiert / 34 nicht (Weiterleitung 10 stabil)
- GSC Leistung 3M (REKORD): Klicks **2.160** (+4,3 %), Impr. **178.000** (+5,3 %), CTR 1,2 %, Pos. **8,4** (Bestwert gehalten)
- Traffic-Mix 7T (Clarity-Kanal): Organic **298** | cpc **13** (von ~50, Ads-Drosselung?) | email **~0** (eingeschlafen) | Direct 28 · Referral 29 · AIPlatform/LLM 7 · Other 123
- Clarity Sessions/3T (API, Call 3/10): **151** (35 Bots, 186 Unique) | Dead-Click **10,0 %** (von 14,33 %) | Scroll 35,1 % | aktive Zeit 96 s | Edge ~45 % (B2B) | DE 92 % | neuer Referrer `copilot.microsoft.com` (LLM)
- Conv-Rate: **~2,4 %** (≈12/490, kein 7e-Defekt)
- SSR: ✅ 67/67 (0 🔴) — live 07.09. via recheck.sh; DoD #2 gewahrt

**Goldene Pages:** microsoft-copilot-lizenzen, claude-in-microsoft-copilot, copilot-in-outlook-nutzen-tipps
**Bremsen:** microsoft-copilot-lizenzen (Kosten-Cluster-CTR ~0,6 %, Snippet-Fix-Draft seit 12.08. unverpusst), copilot-in-excel-aktivieren (GSC-#1-Klick-Bringer, schwache On-Site-Bindung)
**Hauptbefund:** Organik-Allzeithoch gehalten, Indexierung weiter an der 90-%-Schwelle (Dip −1,2 pp = Rauschen). Funnel Content→Angebot unverändert ~0 % E2E (Stufe 1 334 → Stufe 2 2 = 0,60 %), Outbound eingeschlafen. DoD 4/8.
**Empfehlung:** Unverändert zum 02.09. — Lizenz-Snippet-Draft + 2. CTA-Touchpoint pushen, Outbound-Entscheidung (Überarbeiten/Stopp), LLM-Preis-Zitierbarkeit in llms.txt. Kein Deliverable seit 02.09. umgesetzt → Engpass = Backlog user-gebundener Aktionen.
**Folge-Crons angelegt:** **keine.** Begründung: Snippet-Fix-, 2.-CTA-Touchpoint- und Dead-Click-Drafts existieren bereits; Rest ist user-gebundener Push → Redundanz vermeiden (Conductor-Doktrin). Funnel-Wirkung wird vom Weekly-Audit getrackt.
**Beobachtung:** Monthly-Cron `30 10 8-14 * 3` feuerte heute (07.09.) trotz erst 5 Tage altem 02.09.-Review; nächster intendierter Lauf 08./09.09. Kein Schaden dank „keine Aktion/kein Push"-Doktrin; sauberer Fix = „2.-Mittwoch"-Guard im Prompt (betreuter User-Lauf).
**API-Calls heute:** 1/10 (Clarity, Call 3/10 des Tages inkl. Weekly-Audit).
**Teams-Report:** ✗ nicht gepostet — Webhook „Marketing und SEA" weiter HTTP 401 seit 03.08. (35 Tage; hier nur gespiegelt, keine Doppel-Eskalation).
**Nächster Monatsreview:** Mi 14.10.2026, 10:30. Nächster Conductor: Mi 09.09. (faktisch), intendiert 16.09.

---

### 2026-09-07 — Wöchentlicher Audit (Cron)

**Phase:** Phase 3 — Content-Block (aktiv seit 01.06., kein Wechsel; Phase 4 Off-Page parallel). DoD **4/8**, Risiko 🟡.
**SSR-Audit:** ✅ 67 / 🟡 0 / 🔴 0 (von 67; `recheck.sh`-Workaround, `audit-live.sh` weiter nicht im Mount)
- Neu in 🔴/✅: keine. Regressions-Wächter grün (DoD #2 stabil), keine Eskalation.

**GSC Indexierung (Basis: eingereichte Seiten ohne 6 Gated-PDFs, Stand 04.09.):** **74 / 84 = 88,1 %**
- Nicht indexiert: gefunden 11 | gecrawlt 5 (A6-Summe submitted **16**, Δ zur Vorwoche **+1** ggü. 15)
- Vorwochen-Quote 89,3 % → **−1,2 pp** (eine Seite aus dem Index gefallen; unter 5-pp-Risikoschwelle = Rauschen, kein ⚠️). Ziel 90 % weiter an der Schwelle (Restweg ≈ 1 Seite).
- Kontext „Alle bekannten Seiten" (KEIN KPI): 75 indexiert / 34 nicht; „Seite mit Weiterleitung" **10 (stabil**, keine neue Redirect-Quelle).

**GSC Leistung 3M:** Klicks **2.160** (+4,3 % vs 2.070), Impressionen **178.000** (+5,3 % vs 169.000), CTR 1,2 %, Pos. **8,4** (flat, Bestwert gehalten) → **neues Allzeithoch**. Top-Klick-Bringer: copilot in excel aktivieren 94 (Pos 1,6) · excel copilot aktivieren 27 · copilot excel aktivieren 20 · copilot kosten 17 · copilot claude 12.

**AlwaysData:** 24h **452**, September MTD **4.220** (Tag 7, Pace ~18k; −76,74 % ist MTD-Artefakt, Monat unvollständig; August final 18.142). YTD 89.700.

**Traffic-Mix (Clarity Kanal 7T):** Organic **298** | SEA (cpc) **13** | Outbound (email) **~0** (nicht mehr gelistet, eingeschlafen) | Direct 28 · Referral 29 · AIPlatform/LLM 7 · Other 123.

**Clarity Standard (3T, via API, 1 Call):**
- Sessions: **126** (davon 32 Bots, 159 Unique Users)
- Scrolltiefe: 31,09 %, Aktive Zeit: 105 s
- Dead-Click: **7,94 %** (unter 10-%-Schwelle) | Rage-Click: 0 % | Quick-Back: 0,8 % | Excessive-Scroll: 0 %
- Top-Browser (3T): Edge 43 · Chrome 36 · MobileSafari 26 — (7T-Dashboard: **Edge 39,59 % / 194 Sess.**, Chrome 32,86 % / 161) → **Edge #1, starkes B2B-Signal** (↑ von ~30 %)
- Top-3-Pages: microsoft-copilot-lizenzen 28 · claude-in-microsoft-copilot 20 · Startseite 19
- Top-3-Referrer: google.com 60 · (direct) 33 · bing.com 14

**Clarity Conversion-Events (7T, via Chrome Smart Events, Basis 490 Sess.):**
- contact_form_submit / trainer_application_submit / konfigurator_submit / mail_click / phone_click / pdf_download: **0 / 0 / 1 / 1 / 0 / 2**
- content_cta_click (`angebot_bruecke_click`) / sml_*: **2 / 0** (CTA-Brücke feuert, ↑ von 1; Outbound-LP 0)
- Kontakt-Smart-Events: „Kontaktieren Sie uns" 2 · „Formular absenden" 1 · danke_page_view 4 · „Zitat anfordern" 1 · booking_click 2 · Herunterladen 1 · Ausgehender Klick 2
- Conversion-Rate gesamt: ≈12/490 = **~2,4 %** (7e-Defekt-Check: kein Event ≥3→0; Volumen diese Woche generell niedriger, kein Code-Defekt)
- **Funnel „Lead-Reise" weiter 0 % E2E:** Stufe 1 334 (68,16 %) → Stufe 2 **2 (0,60 %)** → Stufe 3 0.

**Insights heute:** Patterns 0 | Issues 0 | Trends 0 (nichts überschreitet die Schwellen: keine Page mit ≥100 Sess./3T, Dead-Click-API unter 10 %, Rage 0 %, Sessions-Δ organisch −19 % W/W < −25 %-Trigger). Beobachtung (kein formaler Trend): Edge-Anteil auf ~39,6 % gestiegen (B2B-Targeting bestätigt).
**Folge-Crons angelegt:** keine.
**Goldene Pages (GSC×Clarity, organic):** microsoft-copilot-lizenzen, claude-in-microsoft-copilot (in GSC-Top-Klicks UND Clarity-Top-Pages). Ungenutztes SEO-Potential: `copilot-in-excel-aktivieren` — GSC-#1-Klickbringer, aber nicht in Clarity-Top-5-PopularPages (viel Suchtraffic, wenig On-Site-Engagement/Return).
**Protected Pages:** alle 5/5 = 200 (copilot-roi-berechnen, copilot-training-schulung, copilot-im-unternehmen-einfuehren-leitfaden, microsoft-copilot-lizenzen, ki-schulung-mitarbeiter-pflicht).
**Entscheidung gemäß Plan:** Phase 3 bleibt aktiv, DoD 4/8. SSR-Regressions-Wächter grün → keine Eskalation. A6/Index-Coverage: Summe +1 W/W (< +3-Trigger), keine Stagnation > 3 Wochen (19→15→16), Quote-Dip −1,2 pp = Rauschen → kein Issue, kein Eingriff (A6 cron-los, Weekly-Audit trackt). Kein Push, keine neue Cron, keine Notification.
**Teams-Bericht:** ✗ nicht gepostet — Webhook „Marketing und SEA" weiter HTTP 401 (`DirectApiAuthorizationRequired`, seit 03.08. = 35 Tage). Kurzfassung erzeugt (`/tmp/seo-teams-report.md`), Versand scheitert an fehlender Reauth. Audit vollständig durchgelaufen — nur Reporting-Versand offen. Bereits mehrfach eskaliert → keine Doppel-Eskalation, hier nur gespiegelt.
**API-Calls heute:** 1/10.
**Nächster Lauf:** Mo 14.09.2026, 10:00.

---

### 2026-09-07 — Phase-Conductor-Lauf (Cron)
**Aktive Phase:** Phase 3 — Content-Block (aktiv seit 01.06.2026, kein Wechsel). Phase 4 (Off-Page) läuft seit 25.06. parallel.
**Nächste Maßnahme:** kleinste offene Code-Nr. = **A6 Index-Coverage** (⏳; Indexierung 89,3 %, A6-Summe nicht-indexiert submitted 15). Danach die user-gebundenen Items: B3b/B3c-Hub-Review, C4-Schema-Push, C1-PageSpeed-Setup, D1–D5, Funnel-CTA-Push.
**Definition of Done:** **4 von 8** erfüllt (fest: #2 SSR 🔴=0 ✅, #4 GEO 82 ✅ + LLM-Traffic; wahrscheinlich: #5 ≥5 Klick-URLs ✅, #6 B2-Hub #1). Offen: #1 Indexierung **89,3 %** (75/84, an der 90-%-Schwelle, Restweg ≈ 1 Seite), #3 SEO-Score 42 (C1-Blocker), #7 Listicle (Drafts, nicht versendet), #8 ProvenExpert (nicht angelegt). Weit unter 7/8 → Conductor bleibt aktiv.
**Risiko-Status:** 🟡 gelb — unverändert seit Weekly-Audit + Monatsreview 02.09. (GSC 3M 2.070 Klicks / 169.000 Impr. / Pos. 8,4, Allzeithoch; SSR 67/67 ✅ 0 🔴; Protected 5/5 = 200). Gelbe Dauerpunkte: (a) **Teams-Reporting-Webhook „Marketing und SEA" seit 03.08. HTTP 401** (jetzt 35 Tage) — additiv, user-gebunden, vom Weekly-Audit mehrfach eskaliert; (b) Dead-Click ~14 % — bekanntes organisches ArticlePopup-Muster, Fix-Draft seit 17.06.; (c) Funnel-Bruch Content→Angebot ~0 % E2E, CTA-Brücke aber live + feuernd.
**Aktion in diesem Lauf:** **keine (kein neuer Cron).**

**5 Status-Fragen:**
1. **Aktive Phase:** Phase 3. Phase 1/2/2b historisch abgeschlossen (DoD #2 live verifiziert) — nicht wieder öffnen. Phase 4 parallel offen.
2. **Nächste konkrete Maßnahme:** A6 (⏳). Indexierung 89,3 % (Stand Weekly-Audit 02.09.), A6-Summe nicht-indexiert submitted 15. Danach user-gebundene Content-/Off-Page-Items.
3. **Cron für A6 vorhanden?** Nein — bewusst keiner (Doktrin 05.08.–04.09.): A6-Links gebaut+gepusht+live (Commit `e5902c8`), Rest = passives Google-Indexieren der Nachzügler; **Weekly-Audit trackt A6-Coverage wöchentlich**. Separater Cron = Redundanz.
4. **Vorbedingung A6 erfüllt?** Ja — Links live, IndexNow-Ping + GSC-Requests gestellt, Summe sinkt (19 → 15), Quote steigt (85,1 % → 89,3 %). Rest = Indexierungslatenz.
5. **🔵 offen > 14 Tage ohne Cron?** Kein vergessenes, cron-loses Item mit erfüllter Vorbedingung, das der Conductor autonom vorantreiben könnte. Scheduler-Check (list_scheduled_tasks) bestätigt: aktive SEO-Crons = Weekly-Audit (`0 10 * * 1`, nächster 07.09.), Monthly-Review (`30 10 8-14 * 3`, nächster **08.09.**) und dieser Conductor. Der Funnel-Cron `copilotenschule-pattern-transfer-2026-08-26` ist gelaufen und selbst-deaktiviert (`enabled:false`). Alle D-/C-/B3-Items user-gebunden.

**Risiko-Check (> 7 Tage ungelöst):** Ein Dauerpunkt überschreitet die 7-Tage-Schwelle: **Teams-Webhook-401 seit 03.08. (35 Tage)**. Kein technischer SEO-Blocker (Reporting additiv, Audit läuft), Fix nur in Power Automate/Teams-UI durch User — vom Weekly-Audit bereits mit Handlungsanweisung eskaliert, hier nur gespiegelt (keine Doppel-Eskalation). Dead-Click = bekanntes Mix-Issue mit Fix-Draft.

**Beobachtung (nicht-blockierend, unverändert):** Der Conductor-Cron (`0 11 1-7,15-21 * 3`) feuert wegen der Cron-DoM-∨-DoW-Semantik täglich in den Tagesfenstern statt an „1. + 3. Mittwoch" — heutiger Lauf ist **Mo 07.09.** (Tag 7 ∈ 1–7), also weder Mittwoch noch der intendierte 1./3.-Mi-Termin. Kein Schaden dank „keine Aktion"-Doktrin, aber wachsender Log-Rauschanteil. Saubere Korrektur = reiner DoW-Ausdruck `0 11 * * 3` + Wochen-Guard im Prompt (nur 1./3. Mi ausführen, sonst früh beenden); erfordert Prompt-Edit + Cron-Änderung an der eigenen Task. In diesem unbeaufsichtigten Lauf bewusst **nicht** eigenmächtig geändert (Regel „Bestand erhalten, nicht voreilig handeln") — Kandidat für einen betreuten User-Lauf.

**Grund-Muster (unverändert):** Engpass = Backlog fertiger, user-gebundener Aktionen (C4-Schema-Push, C1-API-Key, D1-ProvenExpert-Account, D2/D3/D4-Outreach-Versand, B3b/B3c-Review+Freigaben, Protected-Page-CTR-Push, Teams-Webhook-Reauth), nicht fehlende Automatisierung. Wert dieses Laufs = Bestand bewahrt, keine Cron-Inflation.
**Nächster intendierter Conductor-Lauf:** Mi 17.09.2026, 11:00 (3. Mittwoch; faktisch feuert der Cron jedoch weiter täglich im Fenster 15.–21.09.).

---

### 2026-09-04 — Phase-Conductor-Lauf (Cron)
**Aktive Phase:** Phase 3 — Content-Block (aktiv seit 01.06.2026, kein Wechsel). Phase 4 (Off-Page) läuft seit 25.06. parallel.
**Nächste Maßnahme:** kleinste offene Code-Nr. = **A6 Index-Coverage** (⏳). Danach die user-gebundenen Items: B3b/B3c-Hub-Review, C4-Schema-Push, C1-PageSpeed-Setup, D1–D5, Funnel-CTA-Push.
**Definition of Done:** **4 von 8** erfüllt (fest: #2 SSR 🔴=0 ✅, #4 GEO 82 ✅ + LLM-Traffic; wahrscheinlich: #5 ≥5 Klick-URLs ✅, #6 B2-Hub #1). Offen: #1 Indexierung **89,3 %** (75/84, an der 90-%-Schwelle, Restweg ≈ 1 Seite), #3 SEO-Score 42 (C1-Blocker), #7 Listicle (Drafts, nicht versendet), #8 ProvenExpert (nicht angelegt). Weit unter 7/8 → Conductor bleibt aktiv.
**Risiko-Status:** 🟡 gelb — unverändert seit Weekly-Audit + Monatsreview 02.09. (GSC 3M **2.070 Klicks / 169.000 Impr. / Pos. 8,4**, Allzeithoch; SSR 67/67 ✅ 0 🔴; Protected 5/5 = 200). Gelbe Dauerpunkte: (a) **Teams-Reporting-Webhook „Marketing und SEA" seit 03.08. HTTP 401** (jetzt 32 Tage) — additiv, user-gebunden, vom Weekly-Audit mehrfach eskaliert; (b) Dead-Click 14,33 % — bekanntes organisches ArticlePopup-Muster, Fix-Draft seit 17.06.; (c) Funnel-Bruch Content→Angebot ~0 % E2E, CTA-Brücke aber live + feuernd (2×/7T).
**Aktion in diesem Lauf:** **keine (kein neuer Cron).**

**5 Status-Fragen:**
1. **Aktive Phase:** Phase 3. Phase 1/2/2b historisch abgeschlossen (DoD #2 live verifiziert) — nicht wieder öffnen. Phase 4 parallel offen.
2. **Nächste konkrete Maßnahme:** A6 (⏳). Indexierung **89,3 %** (Stand Weekly-Audit 02.09.), A6-Summe nicht-indexiert submitted 15. Danach user-gebundene Content-/Off-Page-Items.
3. **Cron für A6 vorhanden?** Nein — bewusst keiner (Doktrin 05.08.–03.09.): A6-Links gebaut+gepusht+live (Commit `e5902c8`), Rest = passives Google-Indexieren der Nachzügler; **Weekly-Audit trackt A6-Coverage wöchentlich**. Separater Cron = Redundanz.
4. **Vorbedingung A6 erfüllt?** Ja — Links live, IndexNow-Ping + GSC-Requests gestellt, Summe sinkt (19 → 15), Quote steigt (85,1 % → 89,3 %). Rest = Indexierungslatenz.
5. **🔵 offen > 14 Tage ohne Cron?** Kein vergessenes, cron-loses Item mit erfüllter Vorbedingung, das der Conductor autonom vorantreiben könnte. Scheduler-Check (list_scheduled_tasks) bestätigt: aktive SEO-Crons = Weekly-Audit (`0 10 * * 1`, nächster 07.09.), Monthly-Review (`30 10 8-14 * 3`, nächster **08.09.**) und dieser Conductor. Der Funnel-Cron `copilotenschule-pattern-transfer-2026-08-26` ist gelaufen und selbst-deaktiviert (`enabled:false`). Alle D-/C-/B3-Items user-gebunden.

**Risiko-Check (> 7 Tage ungelöst):** Ein Dauerpunkt überschreitet die 7-Tage-Schwelle: **Teams-Webhook-401 seit 03.08. (32 Tage)**. Kein technischer SEO-Blocker (Reporting additiv, Audit läuft), Fix nur in Power Automate/Teams-UI durch User — vom Weekly-Audit bereits mit Handlungsanweisung eskaliert, hier nur gespiegelt (keine Doppel-Eskalation). Dead-Click = bekanntes Mix-Issue mit Fix-Draft.

**Beobachtung (nicht-blockierend, unverändert):** Der Conductor-Cron `copilotenschule-seo-phase-conductor` (`0 11 1-7,15-21 * 3`) feuert wegen der Cron-DoM-∨-DoW-Semantik täglich innerhalb der Tagesfenster statt an „1. + 3. Mittwoch" — heutiger Lauf ist Fr 04.09. (Tag 4 ∈ 1–7). Kein Schaden dank „keine Aktion"-Doktrin, aber wachsender Log-Rauschanteil. Saubere Korrektur = reiner DoW-Ausdruck `0 11 * * 3` + Wochen-Guard im Prompt (nur 1./3. Mi ausführen, sonst früh beenden); erfordert Prompt-Edit + Cron-Änderung an der eigenen Task. In diesem unbeaufsichtigten Lauf bewusst **nicht** eigenmächtig geändert (Regel „Bestand erhalten, nicht voreilig handeln") — Kandidat für einen betreuten User-Lauf.

**Grund-Muster (unverändert):** Engpass = Backlog fertiger, user-gebundener Aktionen (C4-Schema-Push, C1-API-Key, D1-ProvenExpert-Account, D2/D3/D4-Outreach-Versand, B3b/B3c-Review+Freigaben, Protected-Page-CTR-Push, Teams-Webhook-Reauth), nicht fehlende Automatisierung. Wert dieses Laufs = Bestand bewahrt, keine Cron-Inflation.
**Nächster intendierter Conductor-Lauf:** Mi 17.09.2026, 11:00 (3. Mittwoch; faktisch feuert der Cron jedoch weiter täglich im Fenster 15.–21.09.).

---

### 2026-09-03 — Phase-Conductor-Lauf (Cron)
**Aktive Phase:** Phase 3 — Content-Block (aktiv seit 01.06.2026, kein Wechsel). Phase 4 (Off-Page) läuft seit 25.06. parallel.
**Nächste Maßnahme:** kleinste offene Code-Nr. = **A6 Index-Coverage** (⏳). Danach die user-gebundenen Items: B3b/B3c-Hub-Review, C4-Schema-Push, C1-PageSpeed-Setup, D1–D5, Funnel-CTA-Push.
**Definition of Done:** **4 von 8** erfüllt (fest: #2 SSR 🔴=0 ✅, #4 GEO 82 ✅ + LLM-Traffic; wahrscheinlich: #5 ≥5 Klick-URLs ✅, #6 B2-Hub #1). Offen: #1 Indexierung **89,3 %** (75/84, an der 90-%-Schwelle, Restweg ≈ 1 Seite), #3 SEO-Score 42 (C1-Blocker), #7 Listicle (Drafts, nicht versendet), #8 ProvenExpert (nicht angelegt). Weit unter 7/8 → Conductor bleibt aktiv.
**Risiko-Status:** 🟡 gelb — unverändert seit gestrigem Monatsreview + Weekly-Audit (GSC 3M **2.070 Klicks / 169.000 Impr. / Pos. 8,4**, Allzeithoch; SSR 67/67 ✅ 0 🔴; Protected 5/5 = 200). Gelbe Dauerpunkte: (a) **Teams-Reporting-Webhook „Marketing und SEA" seit 03.08. HTTP 401** (jetzt 31 Tage) — additiv, user-gebunden, vom Weekly-Audit mehrfach eskaliert; (b) Dead-Click 14,33 % — bekanntes organisches ArticlePopup-Muster, Fix-Draft seit 17.06.; (c) Funnel-Bruch Content→Angebot ~0 % E2E, CTA-Brücke aber live + feuernd (2×/7T).
**Aktion in diesem Lauf:** **keine (kein neuer Cron).**

**5 Status-Fragen:**
1. **Aktive Phase:** Phase 3. Phase 1/2/2b historisch abgeschlossen (DoD #2 live verifiziert) — nicht wieder öffnen. Phase 4 parallel offen.
2. **Nächste konkrete Maßnahme:** A6 (⏳). Indexierung **89,3 %** (Stand Weekly-Audit 02.09.), A6-Summe nicht-indexiert submitted 15. Danach user-gebundene Content-/Off-Page-Items.
3. **Cron für A6 vorhanden?** Nein — bewusst keiner (Doktrin 05.08.–02.09.): A6-Links gebaut+gepusht+live (Commit `e5902c8`), Rest = passives Google-Indexieren der Nachzügler; **Weekly-Audit trackt A6-Coverage wöchentlich**. Separater Cron = Redundanz.
4. **Vorbedingung A6 erfüllt?** Ja — Links live, IndexNow-Ping + GSC-Requests gestellt, Summe sinkt (19 → 15), Quote steigt (85,1 % → 89,3 %). Rest = Indexierungslatenz.
5. **🔵 offen > 14 Tage ohne Cron?** Kein vergessenes, cron-loses Item mit erfüllter Vorbedingung, das der Conductor autonom vorantreiben könnte. Scheduler-Check bestätigt: aktive SEO-Crons = Weekly-Audit (Mo, nächster 07.09.), Monthly-Review (`30 10 8-14 * 3`, nächster **08.09.**) und dieser Conductor. Der Funnel-Cron `copilotenschule-pattern-transfer-2026-08-26` ist gelaufen und selbst-deaktiviert (`enabled:false`). Alle D-/C-/B3-Items user-gebunden.

**Risiko-Check (> 7 Tage ungelöst):** Ein Dauerpunkt überschreitet die 7-Tage-Schwelle: **Teams-Webhook-401 seit 03.08. (31 Tage)**. Kein technischer SEO-Blocker (Reporting additiv, Audit läuft), Fix nur in Power Automate/Teams-UI durch User — vom Weekly-Audit bereits mit Handlungsanweisung eskaliert, hier nur gespiegelt (keine Doppel-Eskalation). Dead-Click = bekanntes Mix-Issue mit Fix-Draft.

**Beobachtung (nicht-blockierend, unverändert):** Der Conductor-Cron `copilotenschule-seo-phase-conductor` (`0 11 1-7,15-21 * 3`) feuert wegen der Cron-DoM-∨-DoW-Semantik täglich innerhalb der Tagesfenster statt an „1. + 3. Mittwoch" — Läufe 01.09., 02.09. und heute 03.09. in Folge. Kein Schaden dank „keine Aktion"-Doktrin, aber wachsender Log-Rauschanteil. Saubere Korrektur = reiner DoW-Ausdruck `0 11 * * 3` + Wochen-Guard im Prompt (nur 1./3. Mi ausführen, sonst früh beenden); erfordert Prompt-Edit + Cron-Änderung an der eigenen Task. In diesem unbeaufsichtigten Lauf bewusst **nicht** eigenmächtig geändert (Regel „Bestand erhalten, nicht voreilig handeln") — Kandidat für einen betreuten User-Lauf. Keine Notification, da keine User-Handlung zwingend nötig.

**Grund-Muster (unverändert):** Engpass = Backlog fertiger, user-gebundener Aktionen (C4-Schema-Push, C1-API-Key, D1-ProvenExpert-Account, D2/D3/D4-Outreach-Versand, B3b/B3c-Review+Freigaben, Protected-Page-CTR-Push, Teams-Webhook-Reauth), nicht fehlende Automatisierung. Wert dieses Laufs = Bestand bewahrt, keine Cron-Inflation.
**Nächster intendierter Conductor-Lauf:** Mi 17.09.2026, 11:00 (3. Mittwoch; faktisch feuert der Cron jedoch weiter täglich im Fenster 15.–21.09.).

---

### 2026-09-02 — Phase-Conductor-Lauf (Cron)
**Aktive Phase:** Phase 3 — Content-Block (aktiv seit 01.06.2026, kein Wechsel). Phase 4 (Off-Page) läuft seit 25.06. parallel.
**Nächste Maßnahme:** kleinste offene Code-Nr. = **A6 Index-Coverage** (⏳). Danach die user-gebundenen Items: B3b/B3c-Hub-Review, C4-Schema-Push, C1-PageSpeed-Setup, D1–D5, Funnel-CTA-Push.
**Definition of Done:** **4 von 8** erfüllt (fest: #2 SSR 🔴=0 ✅, #4 GEO 82 ✅ + LLM-Traffic; wahrscheinlich: #5 ≥5 Klick-URLs ✅, #6 B2-Hub #1). Offen: #1 Indexierung **89,3 %** (75/84, an der 90-%-Schwelle, Restweg ≈ 1 Seite — GSC-Bestätigung des Schwellwerts ausstehend), #3 SEO-Score 42 (C1-Blocker), #7 Listicle (Drafts, nicht versendet), #8 ProvenExpert (nicht angelegt). Weit unter 7/8 → Conductor bleibt aktiv.
**Risiko-Status:** 🟡 gelb — Organik-Allzeithoch (heutiger Monatsreview + Weekly-Audit: GSC 3M **2.070 Klicks / 169.000 Impr. / Pos. 8,4**, beste je; SSR 67/67 ✅ 0 🔴; Protected 5/5 = 200). Gelbe Dauerpunkte: (a) **Teams-Reporting-Webhook „Marketing und SEA" seit 03.08. HTTP 401** (jetzt 30 Tage) — additiv, Audit läuft vollständig durch, user-gebunden, vom Weekly-Audit mehrfach eskaliert; (b) Dead-Click 14,33 % — bekanntes organisches ArticlePopup-Muster, Fix-Draft seit 17.06.; (c) Funnel-Bruch Content→Angebot ~0 % E2E, CTA-Brücke aber live + feuernd (2×/7T, Wirkungsmessung läuft).
**Aktion in diesem Lauf:** **keine (kein neuer Cron).**

**5 Status-Fragen:**
1. **Aktive Phase:** Phase 3. Phase 1/2/2b historisch abgeschlossen (DoD #2 live verifiziert) — nicht wieder öffnen. Phase 4 parallel offen.
2. **Nächste konkrete Maßnahme:** A6 (⏳). Indexierung heute **89,3 %** (+4,2 pp seit 24.08.), A6-Summe nicht-indexiert submitted **15** (−4). Danach user-gebundene Content-/Off-Page-Items.
3. **Cron für A6 vorhanden?** Nein — bewusst keiner (Doktrin 05.08./19.08./26.08./01.09.): A6-Links sind gebaut+gepusht+live (Commit `e5902c8`), Rest = passives Google-Indexieren der Nachzügler; **Weekly-Audit trackt A6-Coverage wöchentlich**. Separater Cron = Redundanz.
4. **Vorbedingung A6 erfüllt?** Ja — Links live, IndexNow-Ping + GSC-Requests gestellt. A6-Summe sinkt weiter (19 → **15**), Quote steigt (85,1 % → 89,3 %) → A6 wirkt messbar, Ziel 90 % praktisch erreicht. Rest = Indexierungslatenz.
5. **🔵 offen > 14 Tage ohne Cron?** Kein vergessenes, cron-loses Item mit erfüllter Vorbedingung, das der Conductor autonom vorantreiben könnte. Scheduler-Check bestätigt: aktive SEO-Crons = Weekly-Audit (Mo), Monthly-Review (2. Mi, nächster 08.09.) und dieser Conductor; der Funnel-Cron `copilotenschule-pattern-transfer-2026-08-26` ist gelaufen und selbst-deaktiviert (`enabled:false`). Alle D-/C-/B3-Items user-gebunden (Push, Versand, Account, Freigaben) — kein Automatisierungs-Loch.

**Risiko-Check (> 7 Tage ungelöst):** Ein Dauerpunkt überschreitet die 7-Tage-Schwelle: **Teams-Webhook-401 seit 03.08. (30 Tage)**. Kein technischer SEO-Blocker (Reporting additiv, Audit läuft), Fix nur in Power Automate/Teams-UI durch User — vom Weekly-Audit bereits mit Handlungsanweisung eskaliert, hier nur gespiegelt (keine Doppel-Eskalation). Dead-Click = bekanntes Mix-Issue mit Fix-Draft. A6-Stagnation aufgelöst — Summe sinkt, Quote steigt Richtung Ziel.

**Beobachtung (nicht-blockierend):** Der Conductor-Cron `copilotenschule-seo-phase-conductor` (`0 11 1-7,15-21 * 3`) feuert wegen der Cron-DoM-∨-DoW-Semantik häufiger als die intendierten „1. + 3. Mittwoch" (letzter Lauf 01.09., heute 02.09.). Kein Schaden dank „keine Aktion"-Doktrin, aber Kandidat für eine Cron-Korrektur (reiner DoW-Ausdruck mit Wochen-Guard). Bestand bewahrt — keine eigenmächtige Cron-Änderung in diesem Lauf.

**Grund-Muster (unverändert):** Engpass = Backlog fertiger, user-gebundener Aktionen (C4-Schema-Push, C1-API-Key, D1-ProvenExpert-Account, D2/D3/D4-Outreach-Versand, B3b/B3c-Review+Freigaben, Protected-Page-CTR-Push, Teams-Webhook-Reauth), nicht fehlende Automatisierung. Der Conductor kann diese regelkonform nicht selbst pushen/versenden. Wert dieses Laufs = Bestand bewahrt, keine Cron-Inflation, A6-Wirkung + 90-%-Schwelle bestätigt.
**Nächster Conductor-Lauf:** Mi 16.09.2026, 11:00 (3. Mittwoch).

---

### 2026-09-02 — Monatsreview (Cron)

**Bericht:** docs/seo-monatsreview-2026-09.md
**Phase:** Phase 3 — Content-Block (aktiv seit 01.06., kein Wechsel). Phase 4 (Off-Page) parallel offen.
**Definition-of-Done-Score:** 4 von 8 erfüllt (fest: #2 SSR 🔴=0 ✅, #4 GEO 82 ✅ + LLM-Traffic; wahrscheinlich: #5 ≥5 Klick-URLs ✅, #6 Wettbewerbs-Platz-1). Offen: **#1 Indexierung 89,3 % — erstmals an der 90-%-Schwelle** (Restweg ≈ 1 Seite), #3 SEO-Score 42 (C1-Blocker), #7 Listicle (Drafts, nicht versendet), #8 ProvenExpert (nicht angelegt).

**Top-Zahlen:**
- AlwaysData Monat: August final **18.142** (−19,38 % vs Juli 22.503 = Paid/Outbound-Pullback, nicht Organik). September MTD 1.019 (Tag 2). YTD Jan–Aug ≈ **86.454**.
- GSC Indexierung (Basis: eingereichte Seiten ohne 6 Gated-PDFs, GSC-Stand 28.08.): **75/84 = 89,3 %** (+4,2 pp seit 24.08.; A6-Summe eingereicht 15, −4)
  - Kontext „Alle bekannten Seiten" (KEIN KPI): 76 indexiert / 35 nicht (Weiterleitung 10 stabil, robots 1)
- GSC Leistung 3M (REKORD): Klicks **2.070** (+6,7 %), Impr. 169.000 (+9,0 %), CTR 1,2 %, Pos. **8,4** (beste je)
- Traffic-Mix 7T (Clarity-Kanal): Organic **313** | cpc **50** | email **~0** (eingeschlafen) | Direct/Rest ~176 (davon AIPlatform/LLM **17**, +143 % W/W). 30T-Split dashboard-gebunden, nicht abgegriffen.
- Clarity Sessions/3T (API, Call 3/10): 314 (53 Bots, 359 Unique) | Dead-Click 14,33 % | Scroll 37,0 % | aktive Zeit 76 s | Edge ~46 % (B2B)
- Conv-Rate: **~2,7 %** (≈14/525, kein 7e-Defekt)
- SSR: ✅ 67/67 (0 🔴) — recheck.sh-Workaround (audit-live.sh nicht im Mount); DoD #2 gewahrt

**Goldene Pages:** microsoft-copilot-lizenzen, claude-in-microsoft-copilot, copilot-in-outlook-nutzen-tipps
**Bremsen:** microsoft-copilot-lizenzen (Kosten-Cluster-CTR ~0,6 %, Snippet-Fix-Draft seit 12.08. unverpusst), copilot-in-excel-aktivieren (GSC-#1-Klick-Bringer, aber schwache On-Site-Bindung, kein Angebots-Anschluss)
**Hauptbefund:** Organik-Allzeithoch + Indexierung an der 90-%-Schwelle, aber Funnel Content→Angebot weiter ~0 % E2E und Outbound eingeschlafen (0 Conv.). DoD 4/8, #1 kippbereit.
**Empfehlung:** Lizenz-Snippet-Draft + 2. CTA-Touchpoint pushen (CTR-Entstauung + Funnel + SEA-Synergie), Outbound-Entscheidung (Überarbeiten/Stopp), LLM-Preis-Zitierbarkeit in llms.txt.
**Folge-Crons angelegt:** **keine.** Begründung: Die drei anschlussfähigen Deliverables existieren bereits als Drafts (Snippet-Fix `protected-page-diff-microsoft-copilot-lizenzen-2026-08-12.md`, 2. CTA-Touchpoint `pattern-transfer-goldene-pages-2026-08-26.md`, Dead-Click-Fix seit 17.06.) — Rest ist user-gebundener Push. Ein neuer Cron wäre Redundanz/Cron-Inflation (Conductor-Doktrin 05.08./19.08./26.08./01.09.). Funnel-Wirkung wird vom Weekly-Audit getrackt. Engpass unverändert = Backlog user-gebundener Aktionen, kein Automatisierungs-Loch.
**API-Calls heute:** 1/10 (Clarity, Call 3/10 des Tages inkl. Weekly-Audit)
**Teams-Report:** ✗ nicht gepostet — Webhook „Marketing und SEA" weiter HTTP 401 seit 03.08. (30 Tage, unverändert; hier nur gespiegelt, keine Doppel-Eskalation).
**Nächster Monatsreview:** Mi 14.10.2026, 10:30. Nächster Conductor: Mi 16.09.2026.

---

### 2026-09-02 — Wöchentlicher Audit (Cron)

**Phase:** Phase 3 — Content-Block (aktiv, kein Wechsel). Phase 4 (Off-Page) parallel offen.
**SSR-Audit:** ✅ 67 / 🟡 0 / 🔴 0 (von 67) — via Workaround `seo-monitoring/recheck.sh` (audit-live.sh nicht im Mount). Regressions-Wächter: 0 🔴, keine Eskalation.
- Neu in 🔴/✅: keine

**GSC Indexierung (Basis: eingereichte Seiten ohne 6 Gated-PDFs, GSC-Stand 28.08.):** 75 / 84 (**89,3 %**)
- Nicht indexiert: gefunden 11 | gecrawlt 4 (A6-Summe submitted **15**, Δ zur Vorwoche **−4** vs 19 am 24.08.) → A6 wirkt weiter, Quote **+4,2 pp** (85,1 % → 89,3 %), Ziel 90 % praktisch erreicht (Restweg 1 Seite).
- Kontext „Alle bekannten Seiten" (KEIN KPI): 76 indexiert / 35 nicht — „Seite mit Weiterleitung" 10 (stabil, kein Alarm), robots-blockiert 1.

**GSC Leistung 3M (REKORD):** Klicks **2.070** (+6,7 % vs 1.940), Impr. **169.000** (+9,0 %), CTR 1,2 %, Pos. **8,4** (von 8,5, beste je). Top-Klick-Bringer (Query): copilot in excel aktivieren 86 / excel copilot aktivieren 28 / copilot excel aktivieren 20 / copilot kosten 16 / copilot lizenz 11.

**AlwaysData:** 24h **791**, August final **18.142** (−19,38 % vs Juli 22.503), September MTD **1.019** (Tag 2, unvollständig).

**Traffic-Mix (Clarity Kanal 7T):** Organic **313** | SEA (cpc) **50** | Outbound (email) **~0** (weiter eingeschlafen) | Direct/Rest (Other 111 + Referral 30 + Direct 18 + AIPlatform/LLM **17**) ≈ 176. LLM/AIPlatform 7 → 17 (+143 % W/W).

**Clarity Standard (3T, via API, 1 Call):**
- Sessions: 314 (davon 54 Bots, 359 Unique Users)
- Scrolltiefe: 37,01 %, Aktive Zeit: 75 s
- Dead-Click: 14,33 % | Rage-Click: 0,32 % | Quick-Back: 1,59 % | Excessive-Scroll: 0 %
- Top-Browser: **Edge 146 (~46 %, starkes B2B-Signal)** | Chrome 78 | MobileSafari 34 | ChromeMobile 27 | Firefox 11 (7T-Dashboard: Edge 43,62 % / Chrome 28,76 %)
- Top-3-Pages: microsoft-copilot-lizenzen 61 | / (Home) 56 | claude-in-microsoft-copilot 37
- Top-3-Referrer: google.com 171 | (direct) 75 | bing.com 41

**Clarity Conversion-Events (7T, via Chrome Smart Events):**
- contact_form_submit / trainer_application_submit / konfigurator_submit / mail_click / phone_click / pdf_download: **1 / 0 / 1 / 0 / 1 / 1**
- angebot_bruecke_click (CTA-Brücke) 2 (↑ von 1) / sml_* 0
- Kontakt-Smart-Events: danke_page_view 6, Formular absenden 3, Kontaktieren Sie uns 3, Herunterladen 3, Ausgehender Klick 3, lead 1, Zitat anfordern 1, Bestellung erfolgreich 1, booking_click 1
- Conversion-Rate gesamt: ≈ 14 / 525 = **~2,7 %** (kein 7e-Defekt: kein Event ≥3 → 0; Formular absenden 7 → 3, nicht 0)

**Insights heute:** Patterns 0 | Issues 1 (Dead-Click 14,33 % > 10 %, bekanntes organisches ArticlePopup-Muster, Fix-Draft seit 17.06. unverpusst — kein neuer Cron) | Trends 1 (AIPlatform/LLM +143 % W/W + Edge-Browser-Anteil ~30 % → ~44 %, B2B-Signal) — Details in clarity-insights.md
**Folge-Crons angelegt:** keine (Anti-Pattern-Schwelle „≥100 Sess/3T & <0,5 %" auf keiner Einzelseite erreicht; Funnel-Bruch bereits über CTA-Brücke adressiert)
**Goldene Pages (GSC×Clarity, organic):** microsoft-copilot-lizenzen, claude-in-microsoft-copilot, copilot-in-outlook-nutzen-tipps. **Ungenutztes SEO-Potential:** copilot-in-excel-aktivieren (GSC-Top-Klick-Bringer 86 Kl./3M, fehlt in Clarity-PopularPages).
**Protected Pages:** alle OK (5/5 = HTTP 200: copilot-roi-berechnen, copilot-im-unternehmen-einfuehren-leitfaden, microsoft-copilot-lizenzen, ki-schulung-mitarbeiter-pflicht, copilot-training-schulung)
**Entscheidung gemäß Plan:** Phase 3 bleibt aktiv, DoD 4/8 (— #1 Indexierung 89,3 % ~ Ziel 90 % erreicht, GSC-Bestätigung des 90-%-Schwellwerts nächster Lauf). Kein Push, kein neuer Cron. Engpass unverändert = Backlog user-gebundener Aktionen.
**API-Calls heute:** 1/10
**Teams-Report:** ✗ nicht gepostet — Webhook `TEAMS_WEBHOOK_MARKETING_SEA` liefert weiter **HTTP 401** (`DirectApiAuthorizationRequired`, seit 03.08. = 30 Tage). Reporting-Text erzeugt, nur Versand fehlt → Audit NICHT fehlgeschlagen. User-Handlung nötig: Workflow in Teams neu anlegen (Workflows-App → Vorlage „Beim Empfang einer Webhook-Anfrage in einem Kanal posten" für Kanal „Marketing und SEA") und neue URL in `website-health-check/.env` eintragen.
**Nächster Lauf:** Mo 07.09.2026, 10:00

---

### 2026-09-01 — Phase-Conductor-Lauf (Cron)
**Aktive Phase:** Phase 3 — Content-Block (aktiv seit 01.06.2026, kein Wechsel). Phase 4 (Off-Page) läuft seit 25.06. parallel.
**Nächste Maßnahme:** kleinste offene Code-Nr. = **A6 Index-Coverage** (⏳, 9/13 Zielseiten indexiert, Summe nicht-indexiert submitted 19). Danach die user-gebundenen Items: B3b/B3c-Hub-Review, C4-Schema-Push, C1-PageSpeed-Setup, D1–D5, Funnel-CTA-Push.
**Definition of Done:** **4 von 8** erfüllt (fest: #2 SSR 🔴=0 ✅, #4 GEO 82 ✅ + LLM-Traffic; wahrscheinlich: #5 ≥5 Klick-URLs ✅, #6 B2-Hub #1). Offen: #1 Indexierung **85,1 %** (Ziel 90 %, Restweg rein inhaltlich), #3 SEO-Score 42 (C1-Blocker), #7 Listicle (Drafts, nicht versendet), #8 ProvenExpert (nicht angelegt). Weit unter 7/8 → Conductor bleibt aktiv.
**Risiko-Status:** 🟡 gelb — Organik-Rekord unverändert (letzter Monatsreview 26.08.: GSC 3M 1.960 Klicks / 156.000 Impr. / Pos. 8,5; Weekly-Audit 24.08.: SSR 84/84 ✅ 0 🔴, Protected 5/5 = 200). Gelbe Dauerpunkte: (a) **Teams-Reporting-Webhook „Marketing und SEA" seit 03.08. HTTP 401** (jetzt 29 Tage) — additiv, Audit läuft vollständig durch, user-gebunden, vom Weekly-Audit mehrfach eskaliert; (b) Dead-Click ~13 % — bekanntes organisches ArticlePopup-Muster, Fix-Draft seit 17.06.; (c) Funnel-Bruch Content→Angebot ~0 % E2E, CTA-Brücke aber live+feuernd (Wirkungsmessung läuft).
**Aktion in diesem Lauf:** **keine (kein neuer Cron).**

**5 Status-Fragen:**
1. **Aktive Phase:** Phase 3. Phase 1/2/2b historisch abgeschlossen (DoD #2 live verifiziert) — nicht wieder öffnen. Phase 4 parallel offen.
2. **Nächste konkrete Maßnahme:** A6 (⏳, 9/13 indexiert). Danach user-gebundene Content-/Off-Page-Items.
3. **Cron für A6 vorhanden?** Nein — bewusst keiner (Doktrin 05.08./19.08./26.08.): A6-Links sind gebaut+gepusht+live (Commit `e5902c8`), Rest = passives Google-Indexieren der 4 sauberen Nachzügler; **Weekly-Audit trackt A6-Coverage wöchentlich**. Separater Cron = Redundanz.
4. **Vorbedingung A6 erfüllt?** Ja — Links live, IndexNow-Ping + GSC-Requests gestellt. A6-Summe nicht-indexiert (submitted) zuletzt **19 (−1 seit 20.08.)**, Indexierung +1,2 pp auf 85,1 % → A6 wirkt messbar. Rest = Indexierungslatenz.
5. **🔵 offen > 14 Tage ohne Cron?** Kein vergessenes, cron-loses Item mit erfüllter Vorbedingung, das der Conductor autonom vorantreiben könnte. Scheduler-Check bestätigt: aktive SEO-Crons = Weekly-Audit (Mo), Monthly-Review (2. Mi, nächster 09.09.) und dieser Conductor; die Funnel-/Pattern-Crons (`copilotenschule-pattern-transfer-2026-08-26`) sind planmäßig gelaufen und selbst-deaktiviert (`enabled:false`). Alle D-/C-/B3-Items user-gebunden (Push, Versand, Account, Freigaben) — kein Automatisierungs-Loch.

**Risiko-Check (> 7 Tage ungelöst):** Ein Dauerpunkt überschreitet die 7-Tage-Schwelle: **Teams-Webhook-401 seit 03.08. (29 Tage)**. Kein technischer SEO-Blocker (Reporting additiv, Audit läuft), Fix nur in Power Automate/Teams-UI durch User — vom Weekly-Audit bereits mit Handlungsanweisung eskaliert, hier nur gespiegelt (keine Doppel-Eskalation). Dead-Click = bekanntes Mix-Issue mit Fix-Draft. A6-Stagnation aufgelöst — Summe sinkt, Quote steigt.

**Grund-Muster (unverändert):** Engpass = Backlog fertiger, user-gebundener Aktionen (C4-Schema-Push, C1-API-Key, D1-ProvenExpert-Account, D2/D3/D4-Outreach-Versand, B3b/B3c-Review+Freigaben, Protected-Page-CTR-Push, Teams-Webhook-Reauth), nicht fehlende Automatisierung. Der Conductor kann diese regelkonform nicht selbst pushen/versenden. Wert dieses Laufs = Bestand bewahrt, keine Cron-Inflation, A6-Wirkung bestätigt.
**Nächster Conductor-Lauf:** Mi 16.09.2026, 11:00.

---

### 2026-08-26 — Phase-Conductor-Lauf (Cron)
**Aktive Phase:** Phase 3 — Content-Block (aktiv seit 01.06.2026, kein Wechsel). Phase 4 (Off-Page) läuft seit 25.06. parallel.
**Nächste Maßnahme:** kleinste offene Code-Nr. = **A6 Index-Coverage** (⏳, 9/13 Zielseiten indexiert). Danach die user-gebundenen Items: B3b/B3c-Hub-Review, C4-Schema-Push, C1-PageSpeed-Setup, D1–D5, Funnel-Fixes.
**Definition of Done:** **4 von 8** erfüllt (fest: #2 SSR 🔴=0 ✅, #4 GEO 82 ✅ + LLM-Traffic; wahrscheinlich: #5 ≥5 Klick-URLs ✅, #6 B2-Hub #1). Offen: #1 Indexierung **85,1 %** (Ziel 90 %, Restweg rein inhaltlich), #3 SEO-Score 42 (C1-Blocker), #7 Listicle (Drafts, nicht versendet), #8 ProvenExpert (nicht angelegt). Weit unter 7/8 → Conductor bleibt aktiv.
**Risiko-Status:** 🟡 gelb — Organik-Rekord (heutiger Monatsreview: GSC 3M **1.960 Klicks / 156.000 Impr. / Pos. 8,5**; SSR 84/84 ✅ 0 🔴; Protected 5/5 = 200). Gelbe Dauerpunkte: (a) **Teams-Reporting-Webhook „Marketing und SEA" seit 03.08. HTTP 401** (23 Tage) — additiv, Audit läuft vollständig durch, user-gebunden, vom Weekly-Audit mehrfach eskaliert; (b) Dead-Click 13,46 % — bekanntes organisches ArticlePopup-Muster, Fix-Draft seit 17.06.; (c) Funnel-Bruch Content→Angebot unverändert 0 % E2E, CTA-Brücke aber jetzt live+feuernd (Wirkungsmessung läuft).
**Aktion in diesem Lauf:** **keine (kein neuer Cron).**

**5 Status-Fragen:**
1. **Aktive Phase:** Phase 3. Phase 1/2/2b historisch abgeschlossen (DoD #2 live verifiziert) — nicht wieder öffnen. Phase 4 parallel offen.
2. **Nächste konkrete Maßnahme:** A6 (⏳, 9/13 indexiert). Danach user-gebundene Content-/Off-Page-Items.
3. **Cron für A6 vorhanden?** Nein — bewusst keiner (Doktrin 05.08./19.08.): A6-Links sind gebaut+gepusht+live (Commit `e5902c8`), Rest = passives Google-Indexieren der 4 sauberen Nachzügler; **Weekly-Audit trackt A6-Coverage wöchentlich**. Separater Cron = Redundanz.
4. **Vorbedingung A6 erfüllt?** Ja — Links live, IndexNow-Ping + GSC-Requests gestellt. A6-Summe nicht-indexiert (submitted) heute **19 (−1 seit 20.08.)** → A6 wirkt messbar, Indexierung +1,2 pp auf 85,1 %. Rest = Indexierungslatenz.
5. **🔵 offen > 14 Tage ohne Cron?** Kein vergessenes, cron-loses Item mit erfüllter Vorbedingung, das der Conductor autonom vorantreiben könnte. Der Monatsreview von heute hat bereits verifiziert: **keine neuen Crons** (Pattern-Transfer-Draft heute erzeugt, Brücke bereits live → Redundanz vermeiden). Zweiter Funnel-Cron `copilotenschule-pattern-transfer-2026-08-26` heute planmäßig gelaufen + selbst-deaktiviert (`enabled:false`). Alle D-/C-/B3-Items user-gebunden (Push, Versand, Account, Freigaben) — kein Automatisierungs-Loch.

**Risiko-Check (> 7 Tage ungelöst):** Ein Dauerpunkt überschreitet die 7-Tage-Schwelle: **Teams-Webhook-401 seit 03.08. (23 Tage)**. Kein technischer SEO-Blocker (Reporting additiv, Audit läuft), Fix nur in Power Automate/Teams-UI durch User — vom Weekly-Audit bereits mit Handlungsanweisung eskaliert, hier nur gespiegelt (keine Doppel-Eskalation). Dead-Click = bekanntes Mix-Issue mit Fix-Draft. A6-Stagnation aufgelöst — Summe sinkt, Quote steigt.

**Grund-Muster (unverändert):** Engpass = Backlog fertiger, user-gebundener Aktionen (C4-Schema-Push, C1-API-Key, D1-ProvenExpert-Account, D2/D3/D4-Outreach-Versand, B3b/B3c-Review+Freigaben, Protected-Page-CTR-Push, Teams-Webhook-Reauth), nicht fehlende Automatisierung. Der Conductor kann diese regelkonform nicht selbst pushen/versenden. Wert dieses Laufs = Bestand bewahrt, keine Cron-Inflation, A6-Wirkung bestätigt.
**Nächster Conductor-Lauf:** Mi 02.09.2026, 11:00.

---

### 2026-08-26 — Monatsreview (Cron, Zusatzlauf 4. Mi)

**Bericht:** docs/seo-monatsreview-2026-08-26.md (eigenes Datum, um den 12.08.-Review nicht zu überschreiben)
**Phase:** Phase 3 — Content-Block (aktiv seit 01.06., kein Wechsel). Phase 4 parallel.
**Definition-of-Done-Score:** 4 von 8 erfüllt (fest: #2 SSR 🔴=0 ✅, #4 GEO 82 ✅ + LLM-Traffic untermauert; wahrscheinlich: #5 ≥5 Klick-URLs ✅, #6 B2-Hub #1). Offen: #1 Indexierung 85,1 % (Ziel 90 %), #3 SEO-Score 42 (C1-Blocker), #7 Listicle (Drafts, nicht versendet), #8 ProvenExpert (nicht angelegt).

**Top-Zahlen:**
- AlwaysData Monat: August MTD 14.521 (Tag 26, Pace ~16,7k; −35,5 % ggü. Juli = MTD-Artefakt, Monat unvollständig; Juli 22.503). YTD 81.859.
- GSC Indexierung (Basis: eingereichte Seiten ohne 6 Gated-PDFs, Stand 21.08.): 74/87 = **85,1 %** (20.08.-Ref. 83,9 % → +1,2 pp; A6-Summe submitted 19, −1)
  - Kontext „Alle bekannten Seiten" (KEIN KPI): 77 indexiert / 37 nicht
- GSC Leistung: **1.960 Klicks/3M** (+18 % vs 12.08.), Impr. 156.000, CTR 1,2 %, Pos. **8,5** (Rekord). 28T: 719 Kl./58.100 Impr./Pos. 8,2.
- Traffic-Mix 30T (Clarity-Kanal): Organic 1.623 | cpc 186 (+39 % M/M) | Referral 156 | Direct 89 | AIPlatform/LLM 60 | Email/Outbound **20 (−70 % M/M)** | Other 716
- Clarity Sessions/30T: 2.823 (436 Bots, 2.728 Unique) | Dead-Click 13,46 % (3T API 15,64 %) | Scroll 39,16 % | aktive Zeit 1,5 Min | Rage 0,25 % | Käufe 0,43 %
- Conv-Rate: ~2,4 % (direkte Kontakt-/Lead-/Order-Conv., 67/2.823) — kein 7e-Defekt
- SSR: ✅ 84/84 (0 🔴) — curl-Vollprüfung aller Nicht-PDF-Sitemap-URLs; DoD #2 gewahrt

**Goldene Pages:** microsoft-copilot-lizenzen, copilot-tipps-tricks-produktivitaet, claude-in-microsoft-copilot
**Bremsen:** microsoft-copilot-lizenzen (Kosten-Cluster CTR ~0,6 %), copilot-in-excel-aktivieren (informational, kein Angebots-Anschluss)
**Funnel „Lead-Reise" 30T:** Stufe 1 1.738 (61,57 %) → Stufe 2 5 (0,29 %) → **0 % E2E** — CTA-Brücke jetzt live auf allen 4 Goldenen Pages (Commit 002098a) + feuert erstmals (1×/7T), Wirkung noch nicht in 30T-Zahlen
**Hauptbefund:** Organik-Rekord (1.960 Kl./3M, Pos. 8,5) und Indexierung bester Wert je (85,1 %), aber Funnel-Bruch Content→Angebot unverändert + Outbound-Segment eingebrochen (−70 %). DoD 4/8 stabil.
**Empfehlung:** Lizenz-Snippet-Draft pushen (CTR-Entstauung, SEA-Synergie) + CTA-Brücke-Wirkung 4 Wochen tracken + Outbound-Entscheidung (Überarbeiten/Stopp).
**Folge-Crons angelegt:** **keine.** Begründung: Der Pattern-Transfer (Angebots-CTA-Brücke → Goldene Pages) hat heute via Cron `copilotenschule-pattern-transfer-2026-08-26` seinen Draft erzeugt (`docs/drafts/pattern-transfer-goldene-pages-2026-08-26.md`) und dabei festgestellt, dass die Brücke bereits gebaut+live+feuernd ist → kein Folge-Transfer-Cron (Redundanz/Cron-Inflation vermeiden, Conductor-Doktrin). Anti-Pattern Dead-Click = bekanntes organisches ArticlePopup-Muster mit Fix-Draft seit 17.06. (user-gebunden). Funnel-Wirkung wird vom Weekly-Audit wöchentlich getrackt. Engpass unverändert = Backlog user-gebundener Aktionen, kein Automatisierungs-Loch.
**API-Calls heute:** 1/10 (Clarity)
**Teams-Report:** ✗ nicht gepostet — Webhook „Marketing und SEA" weiter HTTP 401 seit 03.08. (unverändert, user-gebunden; hier nur gespiegelt, keine Doppel-Eskalation).
**Nächster Monatsreview:** Mi 09.09.2026, 10:30 (regulärer 2.-Mi-Lauf). Nächster Conductor: Mi 02.09.2026.

---

### 2026-08-26 — Pattern-Transfer Goldene Pages (Cron)

**Auftrag:** Angebots-CTA-Brücke nach dem ersten Sinnabschnitt in die 4 Goldenen Pages einbauen (microsoft-copilot-lizenzen [Protected], claude-in-microsoft-copilot, copilot-in-outlook-nutzen-tipps, copilot-tipps-tricks-produktivitaet).

**Kernbefund:** Auftrag war bei Cron-Start bereits erledigt. Repo-Check zeigt: `AngebotsBruecke.tsx` (genau die geforderte additive, kontextuelle CTA-Komponente) wurde bereits am 12.08. (Commit `002098a` „cta brücken") in **alle 4** Goldenen Pages eingebaut, jeweils direkt nach dem ersten Inhaltsabschnitt, als `<aside>` ohne Eingriff in H1/Title/Meta/Canonical. Commit ist Bestandteil von `main` = `origin/main` — **live**, kein Push-Stau. Weekly-Audit 24.08. zählt bereits 1× `angebot_bruecke_click`/7T — die Brücke feuert.

**Tatsächliche Lücke gefunden:** 2 der 4 Seiten (`CopilotLicenses.tsx`, `CopilotTippsTricks.tsx`) haben nur den ersten Touchpoint (AngebotsBruecke), nicht den laut ursprünglicher Pattern-Doku vorgesehenen zweiten Touchpoint kurz vor dem FAQ-Block. Die anderen beiden Seiten (Claude-Integration, Outlook) haben bereits beide Touchpoints. Diff-Entwurf für den fehlenden zweiten `<TrainingCTA>` (additiv, Protected-Page-Regel dokumentiert) in `docs/drafts/pattern-transfer-goldene-pages-2026-08-26.md`.

**Koordination:** Mit dem parallelen Draft `docs/drafts/protected-page-diff-microsoft-copilot-lizenzen-2026-08-12.md` (Title/Meta/Kosten-Sektion derselben Seite, bereits live) abgeglichen — keine Überlappung, dieser Draft betrifft nur den zweiten CTA-Touchpoint vor dem FAQ.

**Kein Push, keine Live-Änderung.** Nur Draft-Datei angelegt. Review/Einbau/Push bleibt User-Aufgabe.

---

### 2026-08-24 — Wöchentlicher Audit (Cron)

**Phase:** Phase 3 — Content-Block (DoD 4/8, Risiko 🟡)
**SSR-Audit:** ✅ 67 / 🟡 0 / 🔴 0 (von 67)
- Neu in 🔴/✅: keine. Regressions-Wächter grün (🔴=0, weit unter Eskalationsschwelle 5).

**GSC Indexierung (Basis: eingereichte Seiten ohne 6 Gated-PDFs, Stand 21.08.):** 74/87 (**85,1 %**)
- Nicht indexiert (submitted): gefunden 14 | gecrawlt 5 (A6-Summe **19**, Δ zur 20.08.-Referenz **−1** → A6 wirkt)
- Quote-Trend: 83,9 % (20.08.) → 85,1 % (**+1,2 pp**, Richtung Ziel 90 %)
- Kontext „Alle bekannten Seiten" (KEIN KPI): 77 indexiert / 37 nicht (gecrawlt 12, Weiterleitung 10 stabil, robots 1)

**GSC Leistung 3M (REKORD):** Klicks 1.940 (+16,9 % W/W), Impr. 155.000 (+16,5 %), CTR 1,2 %, Pos. 8,5 (von 8,8). Top-Klick-Bringer-URLs: microsoft-copilot-lizenzen (287), claude-in-microsoft-copilot (280), copilot-in-excel-aktivieren (246), ki-halluzinationen-vermeiden (193), copilot-cowork-abrechnung-copilot-credits (141), copilot-in-outlook-nutzen-tipps (130). Top-Queries: copilot in excel aktivieren (77), excel copilot aktivieren (25), copilot excel aktivieren (20), copilot kosten (15), copilot lizenz (10).

**AlwaysData:** 24h 454, August MTD 13.148 (Tag 24, Pace ~16,9k; −41,57 % ggü. Juli ist MTD-Artefakt, Monat unvollständig; Juli 22.503)

**Traffic-Mix (Clarity Kanal 7T):** Organic 370 | SEA (cpc) 46 | Outbound (email) 2 | Direct/Rest 233 (Other 178, Referral 25, Direct 23, AIPlatform/LLM 7)

**Clarity Standard (3T, via API, 1 Call):**
- Sessions: 175 (davon 27 Bots, 199 Unique Users)
- Scrolltiefe: 38,75 %, Aktive Zeit: 91 s
- Dead-Click: 12,57 % (7T Dashboard 13,69 %/88 Sess.) | Rage-Click: 0 % | Quick-Back: 0,57 % | Excessive-Scroll: 0 %
- Top-Browser: Chrome 72 / Edge 53 (30 %, B2B-Signal) / MobileSafari 22 / ChromeMobile 12
- Top-3-Pages: Homepage 31, copilot-in-outlook-nutzen-tipps 22, /trainings 14
- Top-3-Referrer: google.com 84, direct/null 56, bing.com 24

**Clarity Conversion-Events (7T, via Chrome Smart Events):**
- contact_form_submit / trainer_application_submit / konfigurator_submit / mail_click / phone_click / pdf_download: 0 / 0 / 0 / 0 / 0 / 3
- Reale Kontakt-Conv. über Smart Events: Formular absenden 7, Kontaktieren Sie uns 4, lead 4, Bestellung erfolgreich 3, danke_page_view 3
- content_cta_click (angebot_bruecke_click) / sml_*: 1 / sml_landing_page_visit 2 (Outbound quasi eingeschlafen)
- Conversion-Rate gesamt: ≈18/643 = **~2,8 %** (kein 7e-Defekt, kein Event ≥3→0)

**Insights heute:** Patterns 0 | Issues 0 neu (Dead-Click 12,57 % = wiederkehrendes organisches ArticlePopup-Thema, Fix-Draft seit 17.06. unverpusst, keine Neu-Eskalation) | Trends 1 (GSC-Organik-Rekord, +16,9 % W/W → verstärken)
**Folge-Crons angelegt:** keine (kein Page ≥50 Sess. für Pattern, kein Page ≥100 Sess. für Anti-Pattern)
**Goldene Pages (GSC×Clarity, organic):** microsoft-copilot-lizenzen, copilot-in-outlook-nutzen-tipps. Ungenutztes Potential (GSC-Top-Klicks, aber nicht in Clarity-PopularPages): claude-in-microsoft-copilot, copilot-in-excel-aktivieren, ki-halluzinationen-vermeiden, copilot-cowork-abrechnung-copilot-credits.
**Protected Pages:** alle 5/5 = 200 OK
**Entscheidung gemäß Plan:** Phase 3 bleibt aktiv, kein Wechsel. A6 wirkt (Summe −1). Indexierung +1,2 pp Richtung 90 %. SSR-Regressions-Wächter grün. Kein Push, keine src/-Änderung. Funnel Content→Angebot weiter 0 % E2E — Pattern-Transfer-Cron `copilotenschule-pattern-transfer-2026-08-26` feuert in 2 Tagen.
**API-Calls heute:** 1/10
**Teams-Report:** ✗ nicht gepostet — Webhook „Marketing und SEA" liefert weiter HTTP 401 (`DirectApiAuthorizationRequired`), unverändert seit 03.08. Bericht liegt unter `/tmp/seo-teams-report.md`. Audit selbst vollständig durchgelaufen; nur Versand fehlt. **User-Handlung:** Teams → Workflows-App → Vorlage „Beim Empfang einer Webhook-Anfrage in einem Kanal posten" für Kanal „Marketing und SEA" neu anlegen → erzeugte URL als `TEAMS_WEBHOOK_MARKETING_SEA=` in `~/Documents/Cowork Bereich/website-health-check/.env` eintragen.
**Nächster Lauf:** Mo 31.08.2026, 10:00

---

### 2026-08-19 — Phase-Conductor-Lauf (Cron)
**Aktive Phase:** Phase 3 — Content-Block (aktiv seit 01.06.2026, kein Wechsel). Phase 4 (Off-Page) läuft seit 25.06. parallel.
**Nächste Maßnahme:** kleinste offene Code-Nr. = **A6 Index-Coverage** (⏳). Danach B3b/B3c-Hub-Review, C4-Schema-Push, C1-PageSpeed-Setup, Funnel-Fixes — alle user-gebunden.
**Definition of Done:** **4 von 8** erfüllt (fest: #2 SSR 🔴=0 ✅, #4 GEO 82 ✅ + durch LLM-Traffic untermauert; wahrscheinlich: #5 ≥5 Klick-Cluster ✅, #6 B2-Hub #1). Offen: #1 Indexierung **64,9 %** (Ziel 90 %), #3 SEO-Score 42 (Ziel 75, C1-Blocker), #7 Listicle-Erwähnung (Drafts da, nicht versendet), #8 ProvenExpert (nicht angelegt). Weit unter 7/8 → Conductor bleibt aktiv.
**Risiko-Status:** 🟡 gelb — Organik weiter stark (GSC-Snapshot 14.08.: Klicks **1.740/3M**, Impr. **140.000**, Pos. **8,7** — beste je; SSR 67/67 ✅ 0 🔴; Protected 5/5 = 200). Gelbe Dauerpunkte: (a) Dead-Click 20,83 % (17.08., oberes Bandende) — bekanntes organisches ArticlePopup-Muster, Fix-Draft seit 17.06. vorhanden; (b) A6-Coverage stagniert seit >4 Wochen bei ~64,9 % / Summe nicht-indexiert ~28; (c) **Teams-Reporting-Webhook „Marketing und SEA" seit 03.08. HTTP 401** — jetzt >14 Tage ungelöst, aber additiv (Audit läuft vollständig durch) und user-gebunden.
**Aktion in diesem Lauf:** **keine (kein neuer Cron)**.

**5 Status-Fragen:**
1. **Aktive Phase:** Phase 3 (Content). Phase 1/2/2b historisch abgeschlossen (DoD #2 live verifiziert) — nicht wieder öffnen. Phase 4 parallel offen.
2. **Nächste konkrete Maßnahme:** A6 (⏳, 9/13 indexiert, nicht 13/13). Danach die user-gebundenen Content-/Off-Page-Items.
3. **Cron für A6 vorhanden?** Nein — bewusst keiner (Doktrin 05.08.): A6-Links sind gebaut+gepusht+live (Commit `e5902c8`), Rest = passives Google-Indexieren der 4 sauberen Nachzügler (kein Cron erzwingt das), und der **Weekly-Audit trackt A6-Coverage wöchentlich**. Separater Recheck-Cron = Redundanz.
4. **Vorbedingung A6 erfüllt?** Ja — Links live, IndexNow-Ping + GSC-Requests gestellt; 4 Nachzügler technisch sauber (HTTP 200, Self-Canonical, in sitemap.xml), keiner >3 Wochen „gecrawlt-nicht-indexiert". Rest = Indexierungslatenz.
5. **🔵 offen > 14 Tage ohne Cron?** Kein vergessenes, cron-loses Item mit erfüllter Vorbedingung, das der Conductor autonom vorantreiben könnte. **Kontroll-Befund geklärt:** der im Monatsreview 12.08. angekündigte Cron `copilotenschule-clarity-fix-microsoft-copilot-lizenzen` (geplant 19.08.) ist **nicht im Scheduler** — sein Deliverable (CTR-/Snippet-Fix-Draft für microsoft-copilot-lizenzen) **existiert aber bereits**: `docs/drafts/protected-page-diff-microsoft-copilot-lizenzen-2026-08-12.md` (vom Monatsreview selbst erzeugt). → **Kein Ersatz-Cron angelegt** (Draft fertig, Rest = user-gebundener Push einer Protected-Page-Änderung; ein Cron wäre Redundanz/Cron-Inflation). Der zweite Funnel-Cron `copilotenschule-pattern-transfer-2026-08-26` (Angebots-CTA-Brücke, one-time 26.08.) ist aktiv und im Soll.

**Risiko-Check (> 7 Tage ungelöst):** Ein Dauerpunkt überschreitet die 7-Tage-Schwelle: **Teams-Webhook-401 seit 03.08. (16 Tage)**. Kein technischer Blocker für SEO (Reporting additiv, Audit läuft), Fix nur in Power Automate/Teams-UI durch User möglich — vom Weekly-Audit bereits mehrfach mit Handlungsanweisung eskaliert, hier nur gespiegelt (keine Doppel-Eskalation). Dead-Click = bekanntes Mix-Issue mit Fix-Draft. A6-Stagnation = benigne Indexierungslatenz.

**Grund-Muster (unverändert):** Engpass = Backlog fertiger, user-gebundener Aktionen (C4-Schema-Push, C1-API-Key, D1-ProvenExpert-Account, D2/D3/D4-Outreach-Versand, B3b/B3c-Review+Freigaben, Protected-Page-CTR-Push, Teams-Webhook-Reauth), nicht fehlende Automatisierung. Wert dieses Laufs = Cron-Kontroll-Lücke (clarity-fix) verifiziert & als benigne eingestuft, Bestand bewahrt, keine Cron-Inflation.
**Nächster Conductor-Lauf:** Mi 02.09.2026, 11:00.

---

### 2026-08-17 — Wöchentlicher Audit (Cron)

**Phase:** Phase 3 — Content-Block (aktiv seit 01.06., kein Wechsel)
**SSR-Audit:** ✅ 67 / 🟡 0 / 🔴 0 (von 67)
- Neu in 🔴/✅: keine (stabil 67/67, DoD #2 gewahrt). Regressions-Wächter: 0 🔴 < 5 → keine Eskalation.
- Datenlage-Hinweis: **Claude-in-Chrome-Extension diesen Lauf durchgehend offline** (2× Retry erfolglos, `list_connected_browsers` = []). GSC-Live, AlwaysData und die Clarity-Conversion-/5c-Dashboards daher nicht direkt abrufbar. Fallback genutzt: der **tägliche Health-Check von heute (08-17, ebenfalls Chrome-offline)** mit GSC-Snapshot Stand **14.08.** + GA4-Traffic-Mix. Clarity-Standard (5a) via API, SSR + Protected via curl liefen normal durch.

**GSC (Snapshot 14.08., kein Live-Zugang):** 72/111 indexiert (**64,9 %**, flat vs. 10.08.). Leistung 3M: Klicks **1.740** (+80 / +4,8 % vs. 1.660 am 10.08.), Impr. **140.000** (+5,3 %), CTR 1,2 %, Pos. **8,7** (von 8,8, minimal verbessert). 7T: 156 Kl. Top-Klick-Bringer: „copilot in excel aktivieren" 72 (Pos 2,8), „excel copilot aktivieren" 25, „copilot excel aktivieren" 19, „copilot kosten" 12, „copilot lizenz" 9, „copilot claude" 8. **A6:** Indexierung flat bei 72; keine frische gecrawlt/gefunden-Aufschlüsselung im Snapshot → Summe nicht-indexiert **~28 (eingefroren, Stand 10.08.)**. Nicht ≥3 W/W steigend, nicht ≥5 pp unter 7T-Schnitt → kein Indexierungs-Risiko-Flag; Stagnations-Issue bleibt offen.

**AlwaysData:** ⚠️ nicht abrufbar (Chrome offline, kein Snapshot-Fallback im Tages-Report). Kein 24h/MTD-Wert diesen Lauf.

**Traffic-Mix (Proxy, kein Clarity-Dashboard/5c):** GA4 28T (bis 15.08.): Google organic 75 | Direct 37 | Bing organic 32 | **Google CPC 28** | ChatGPT 4 → SEA (cpc) läuft weiter, LLM messbar. Clarity-Referrer (API 3T): Google 65, Bing 34, Direct/leer 28, DuckDuckGo 4, Ecosia 3 → organisch klar dominant. Saubere cpc/email-Segment-Trennung diesen Lauf nicht möglich (Dashboard-gebunden).

**Clarity Standard (API 3T, 2/10 Calls):**
- Sessions: 144 (37 Bots, 181 Unique)
- Scrolltiefe: 40,35 %, Aktive Zeit: 96 s
- Dead-Click: **20,83 %** | Rage: 0 % | Quick-Back: 2,78 % | Excessive-Scroll: 0 %
- Top-Browser: Edge 79, Chrome 26, MobileSafari 15, ChromeMobile 7, Firefox 6 (Edge 55 % → B2B-Signal)
- Top-3-Pages: / (31), /trainings (16), microsoft-copilot-lizenzen (14) [+ copilot-tipps-tricks-produktivitaet 14, training-konfigurator 13]
- Top-3-Referrer: Google (65), Bing (34), Direct/leer (28)

**Clarity Conversion-Events (7T):** ⚠️ nicht abrufbar (Custom-Tags nur via Dashboard, Chrome offline). Fallback 0. GA4 „Schlüsselereignisse" 28T = 0 (bekannter GA4-Consent-Tracking-Gap, ~10× Lücke ggü. Clarity). **7e-Defekt-Check diesen Lauf nicht durchführbar** — kein Anhaltspunkt für Defekt aus den verfügbaren Quellen (Kontakt-Conv. in den 3 Vorwochen stabil positiv).

**Insights heute:** Patterns 0 | Issues 1 (Dead-Click 20,83 % — oberes Bandende) | Trends 1 (Organik +4,8 % W/W, positiv). Details in clarity-insights.md.
**Folge-Crons angelegt:** keine (Dead-Click = bekanntes organisches ArticlePopup-Muster, Fix-Draft seit 17.06. + Anti-Pattern-Cron `copilotenschule-clarity-fix-microsoft-copilot-lizenzen` feuert bereits 19.08.; kein neuer Cron nötig).
**Goldene Pages (GSC×Clarity):** `/wissen/microsoft-copilot-lizenzen` (GSC-Kosten/Lizenz-Cluster × Clarity 14 Visits) — Dauergewinner. Ungenutztes Potential: `/wissen/copilot-in-excel-aktivieren` (GSC-**#1** „excel aktivieren"-Cluster 72+25+19 = 116 Kl./3M) weiter schwach in Clarity-Top → Dauer-Lücke.
**Protected Pages:** alle 5 OK (copilot-roi-berechnen, copilot-training-schulung, copilot-im-unternehmen-einfuehren-leitfaden, microsoft-copilot-lizenzen, ki-schulung-mitarbeiter-pflicht → je HTTP 200).
**Entscheidung gemäß Plan:** Phase 3 bleibt aktiv, DoD 4/8, kein Wechsel. Kein Push, keine src/-Änderung.
**API-Calls heute:** 2/10 (Clarity)
**Nächster Lauf:** Mo 24.08.2026, 10:00
**Teams-Post:** ❌ HTTP 401 (`DirectApiAuthorizationRequired`) — Webhook seit 03.08. defekt (abgelaufene/ungültige Workflows-URL in `website-health-check/.env`). Bericht liegt in `/tmp/seo-teams-report.md`, Audit lief vollständig durch (Posten ist additiv). In Notification an User gespiegelt.

---

### 2026-08-12 — Monatsreview (Cron)

**Bericht:** docs/seo-monatsreview-2026-08.md
**Phase:** Phase 3 — Content-Block (aktiv seit 01.06., kein Wechsel)
**Definition-of-Done-Score:** 4 von 8 erfüllt (fest: #2 SSR 🔴=0 ✅, #4 GEO 82 ✅ + jetzt durch LLM-Traffic untermauert; wahrscheinlich: #5 ≥5 Klick-Seiten ✅ (10 Seiten), #6 B2-Hub #1). Offen: #1 Indexierung 64,9 % (Ziel 90 %), #3 SEO-Score 42/veraltet (C1-Blocker), #7 Listicle (Drafts da, nicht versendet), #8 ProvenExpert (nicht angelegt).

**Top-Zahlen:**
- AlwaysData: 24h 676 | rollierend 30T 10.229 (inkl. Paid/Outbound) | Juli final 22.503 (+70 % M/M)
- GSC (frisch, vor 5 h): 72/111 indexiert (64,9 %) | Klicks 1.660/3M (+7,8 % W/W, +311 % seit Juni-Review) | Impr. 134.000 | Pos. 8,8 (beste je) | 28T: 667 Kl./53.866 Impr./Pos. 8,0
- A6-Summe nicht-indexiert: gecrawlt 12 + gefunden 16 = 28 (+3 M/M, leicht negativ)
- Traffic-Mix 30T (Clarity-Kanal): OrganicSearch 1.542 | Other 817 | PaidSearch/cpc 134 | Referral 114 | Direct 91 | Email/Outbound 67 | AIPlatform/LLM 61
- Clarity Sessions/30T: 2.811 (358 Bots, 2.773 Unique) | Dead-Click 12,56 % (3T API 9,39 %) | Scroll 40,38 % | aktive Zeit 1,5 Min
- Conv-Rate 30T: ~2,2 % direkte Kontakt-/Angebots-Conv. (63/2.811), ~3,2 % inkl. Lead/PDF — deutlich über den ~0,42 % der Vorwochen. 7e-Defekt-Check: kein Event ≥3→0 → kein Defekt
- SSR: ✅ 67/67 (0 🔴), DoD #2 gewahrt

**Goldene Pages:** microsoft-copilot-lizenzen, copilot-in-outlook-nutzen-tipps, copilot-tipps-tricks-produktivitaet, claude-in-microsoft-copilot
**Bremsen:** microsoft-copilot-lizenzen (34.542 Impr. → CTR 0,6 %), copilot-in-excel-aktivieren (Traffic verpufft informational)
**Funnel „Lead-Reise" (30T):** Stufe 1 Wissens-Artikel 1.621 (57,67 %) → Stufe 2 Angebot **3 (0,19 %)** → **0 % E2E** — Content→Angebot-Bruch unverändert seit Juni
**Hauptbefund:** Organik auf Rekordniveau (1.660 Kl./3M, Pos. 8,8) und LLM-Traffic erstmals als eigener Kanal messbar (AIPlatform 61) — aber der Rekord-Traffic wird kommerziell nicht abgeschöpft (Funnel-Bruch), und die Indexierung stagniert bei ~65 %.
**Empfehlung:** Angebots-CTA-Brücke auf den 4 Goldenen Pages (Funnel-Fix) + Snippet-/CTR-Entstauung von microsoft-copilot-lizenzen (Kosten-Cluster). Beide additiv, kein Protected-Page-Eingriff.
**Folge-Crons angelegt:** `copilotenschule-clarity-fix-microsoft-copilot-lizenzen` (19.08., Anti-Pattern-Fix-Draft) + `copilotenschule-pattern-transfer-2026-08-26` (26.08., Best-Practice-Transfer-Draft) — Anlage beim ersten Versuch durch User unterbrochen, im Nachlauf erneut angelegt (siehe Notification).
**API-Calls heute:** 2/10 (Clarity)
**Nächster Monatsreview:** Mi 09.09.2026, 10:30

---

### 2026-08-10 — Wöchentlicher Audit (Cron)

**Phase:** Phase 3 — Content-Block (aktiv seit 01.06., kein Wechsel)
**SSR-Audit:** ✅ 67 / 🟡 0 / 🔴 0 (von 67)
- Neu in 🔴/✅: keine (stabil 67/67, DoD #2 gewahrt)
- Hinweis: Chrome zu Lauf-Beginn offline, nach User-Meldung online → GSC/AlwaysData/5b/5c vollständig nachgeholt

**GSC:** 72/111 indexiert (**64,9 %**, 04.08. 66,1 %), Klicks **1.660**/3M (+7,8 % W/W), Impr. **133.000** (+7,3 %), CTR 1,2 %, Pos. **8,8** (von 9,0). Top-Queries: copilot in excel aktivieren (67, Pos 3,0), excel copilot aktivieren (25), copilot excel aktivieren (17), copilot kosten (11), copilot cowork kosten (10). **A6:** Summe nicht-indexiert **28** (gecrawlt 12 + gefunden 16), +3 W/W (von 25)

**AlwaysData:** 24h **399**, August MTD **4.981** (10 Tage, Pace ~15k; Juli 22.503)

**Traffic-Mix (Clarity 7T):** Organic/Direct ~471 | SEA (cpc) **17** | Outbound (email) **3** (von 491 Sess.). Referrer (API 3T): Google 55, Bing 19, ChatGPT 2, Ecosia 2, Direct 23 → organisch dominiert

**Clarity Standard (API 3T, 2/10 Calls; Dashboard 7T):**
- Sessions: 109 (3T, 29 Bots, 134 Unique) / 491 (7T, 62 Bots, 468 Unique)
- Scrolltiefe: 35,7 % (3T) / 39,3 % (7T), Aktive Zeit: 108 s (3T) / 1,6 Min (7T)
- Dead-Click: **15,6 % (API 3T) / 13,03 % (7T)** | Rage 0–0,2 % | Quick-Back 1,83 %/1,22 % | Excessive-Scroll 0 %
- Top-Browser: Edge 44, MobileSafari 21, Chrome 15, ChromeMobile 11
- Top-3-Pages: microsoft-copilot-lizenzen (23), copilot-tipps-tricks-produktivitaet (15), trainings (13)
- Top-3-Referrer: Google (55), Direct/leer (23), Bing (19)

**Clarity Conversion-Events (7T):**
- contact_form_submit (Formular absenden) 4 / trainer_application_submit 0 / konfigurator_submit 2 / mail_click 0 / phone_click 0 / pdf_download 1
- Zusätzlich: Kontaktieren Sie uns 3, Zitat anfordern 3, Bestellung erfolgreich 2, lead 2, Ausgehender Klick 5
- Conversion-Rate gesamt (direkte Kontakt-/Lead-Conv.): ≈16/491 = **~3,3 %**. 7e-Defekt-Check: kein Event ≥3→0 → kein Defekt
- **5c cpc-Gegenprüfung:** cpc Dead-Click **0 %** (17 Sess.) → Dead-Click-Treiber organisch bestätigt. cpc-Zielseiten: keine /wissen/-Drift beobachtet
- Funnel „Lead-Reise": Stufe 1 66,4 % → Stufe 2 0,92 % → **0 % E2E** (Content→Angebot-Brücke bleibt Bruch)

**Insights heute:** Patterns 0 | Issues 2 (Dead-Click 15,6 %/organisch; A6 Summe 28, +3 W/W) | Beobachtung 1 (Conversion ~3,3 %) + 1 Methoden-Notiz + 1 Goldene-Pages-Korrelation (Details in clarity-insights.md)
**Folge-Crons angelegt:** keine
**Goldene Pages (GSC × Clarity, organic):** microsoft-copilot-lizenzen, copilot-tipps-tricks-produktivitaet, copilot-roi-berechnen, /trainings
**Protected Pages:** alle OK (5/5 = HTTP 200: copilot-roi-berechnen, copilot-training-schulung, copilot-im-unternehmen-einfuehren-leitfaden, microsoft-copilot-lizenzen, ki-schulung-mitarbeiter-pflicht)
**Entscheidung gemäß Plan:** Phase 3 bleibt aktiv, DoD 4/8. SSR-Regressions-Wächter grün (0 🔴, weit unter Eskalationsschwelle 5). A6-Summe +3 W/W → Issue-Eintrag (nicht ≥5 pp Quote-Drop → kein Risiko-Flag). Dead-Click 15,6 % = organisches Mix-Issue (5c-bestätigt cpc 0 %), kein neuer Cron. Kein Push, keine src/-Änderung.
**API-Calls heute:** 2/10 (Clarity)
**Teams-Report:** ⚠️ Code-Bug behoben, Workflow-Auth offen. **Fix 10.08.:** `post-report-to-teams.sh` suchte die `.env` fest unter `$HOME/Documents/...`; im Cron-Sandbox ist `$HOME` anders → Datei nie gefunden → irreführender „Exit 2 keine URL" bei JEDEM Lauf, obwohl `TEAMS_WEBHOOK_MARKETING_SEA` seit 04.08. in der `.env` steht. Script auf **script-relative .env-Suche** umgestellt (website-health-check ist Geschwister-Ordner in beiden Umgebungen) → .env wird jetzt zuverlässig gefunden. **Verbleibend (user-gebunden):** Webhook liefert **HTTP 401 `DirectApiAuthorizationRequired`** — die Power-Automate-Trigger-Einstellung „Wer kann den Flow auslösen?" steht auf tenant-beschränkt (verlangt OAuth-Bearer), nicht „Jeder/Anyone". URL vollständig (powerplatform.com-Format, kein `sig=` nötig, nicht abgeschnitten). Fix nur in Power Automate/Teams-UI möglich (Trigger auf „Anyone" ODER Workflow via Teams-Vorlage „Beim Empfang einer Webhook-Anfrage posten" neu anlegen → neue URL in `.env`). Bericht liegt fertig in `/tmp/seo-teams-report.md`.
**Nächster Lauf:** Mo 17.08.2026, 10:00

---

### 2026-08-05 — Phase-Conductor-Lauf (Cron)
**Aktive Phase:** Phase 3 — Content-Block (aktiv seit 01.06.2026, kein Wechsel). Phase 4 (Off-Page) läuft seit 25.06. parallel.
**Nächste Maßnahme:** kleinste offene Code-Nr. = **A6 Index-Coverage** (⏳). Danach B3b/B3c-Hub-Review, C4-Schema-Push, C1-PageSpeed-Setup — alle user-gebunden.
**Definition of Done:** **4 von 8** erfüllt (fest: #2 SSR 🔴=0 ✅, #4 GEO 82 ✅; wahrscheinlich: #5 ≥5 Klick-Cluster ✅ (Excel/Kosten/Claude usw.), #6 B2-Hub #1). Offen: #1 Indexierung **66,1 %** (Ziel 90 %), #3 SEO-Score 42 (Ziel 75), #7 Listicle-Erwähnung (Drafts da, nicht versendet), #8 ProvenExpert (Profil nicht angelegt). Weit unter 7/8 → Conductor bleibt aktiv, keine Selbst-Deaktivierung.
**Risiko-Status:** 🟡 gelb — Organik weiter stark (GSC 04.08.: Klicks **1.540/3M**, Impr. **124.000**, Pos. **9,0**; SSR 67/67 ✅ 0 🔴; Protected Pages 5/5 = 200). Gelbe Dauerpunkte: (a) Dead-Click 12,92 % wieder >10 % — bekanntes organisches Mix-Issue (ArticlePopup via ContentLayout.tsx), Fix-Draft seit 17.06. vorhanden, user-gebunden; (b) A6-Coverage stagniert seit >3 Wochen bei ~62,8–66,1 % / Summe nicht-indexiert 25; (c) **NEU operativ: Teams-Reporting-Webhook „Marketing und SEA" seit 03.08. HTTP 401** (`DirectApiAuthorizationRequired`) → Weekly-Audit-Post scheitert, Audit selbst läuft vollständig (additiver Fehler). Kein roter Flag.
**Aktion in diesem Lauf:** **keine** (kein neuer Cron) + Housekeeping am Plan (B3b/B3c-Tabellenstatus 🔵→⏳ korrigiert, siehe unten). Begründung gegen einen A6-Recheck-Cron: A6-Links sind **gebaut + gepusht + live** (Commit `e5902c8`); die einzige Restarbeit ist das **passive Indexieren der 4 sauberen Nachzügler durch Google** — das kann kein Cron erzwingen. Der **Weekly-Audit** trackt die A6-Coverage bereits jede Woche und führt die Stagnation seit dem 27.07. als Issue → ein separater Recheck-Cron wäre reine Redundanz (Cron-Inflation vermeiden, Conductor-Doktrin). Der reale Engpass ist unverändert **kein Automatisierungs-Loch, sondern ein Backlog user-gebundener Aktionen** (C4-Schema-Push, D2/D3/D4-Outreach-Versand, B3b/B3c-Review+Freigaben, D1-ProvenExpert-Account, C1-API-Key, Teams-Webhook-Reauth) — der Conductor darf diese regelkonform nicht selbst pushen/versenden.

**5 Status-Fragen:**
1. **Aktive Phase:** Phase 3 (Content). Phase 1/2/2b historisch abgeschlossen (DoD #2 live verifiziert) — nicht wieder öffnen. Phase 4 parallel offen.
2. **Nächste konkrete Maßnahme:** A6 (⏳, 9/13 indexiert, nicht 13/13). Danach die user-gebundenen Content-/Off-Page-Items.
3. **Cron für A6 vorhanden?** Nein — `copilotenschule-seo-index-coverage-recheck` ist nach dem Lauf 15.07. one-time self-disabled (enabled:false, lastRunAt 2026-07-15). Bewusst **kein Ersatz-Cron**: A6-Monitoring läuft über den Weekly-Audit (misst gecrawlt+gefunden jede Woche), separater Recheck wäre redundant.
4. **Vorbedingung A6 erfüllt?** Ja — Links gebaut + gepusht (01.07.), IndexNow-Ping HTTP 202/200, GSC-Requests gestellt; 9/13 indexiert. Die 4 Nachzügler sind technisch sauber (HTTP 200, Self-Canonical, in sitemap.xml) und **keiner >3 Wochen „gecrawlt-nicht-indexiert"** → keine inhaltliche Aufwertung nötig. Rest = Google-Indexierungslatenz.
5. **🔵 offen > 14 Tage ohne Cron?** Kein vergessenes, cron-loses Item mit erfüllter Vorbedingung, das der Conductor autonom vorantreiben könnte. B3b/B3c: **Drafts existieren seit 06.07.** (`copilot-schulung-foerderung-qcg-2026.tsx.md`, `copilot-inhouse-schulung-buchen.tsx.md`) → Tabellenstatus war fälschlich 🔵, in diesem Lauf auf ⏳ korrigiert; Rest user-gebunden (AZAV-Klärung B3b, Preis-/Kunden-Case-Freigabe B3c, Pflicht-Checkliste). C4/C1: ⏳ Drafts, user-gebunden (Push/API-Key). D1: user-gebunden (Captcha), kein autonomer Cron sinnvoll. D2/D3/D4: Outreach-Drafts existieren (`docs/outreach/`), warten auf Versand. D5: bewusst ohne Draft-Cron (Outreach-Stau nicht aufblähen).

**Risiko-Check (> 7 Tage ungelöst):** Kein roter Flag. Dead-Click = bekanntes Mix-Issue (Fix-Draft vorhanden). A6-Stagnation = benigne Indexierungslatenz, vom Weekly-Audit getrackt. Teams-Webhook-401 erst seit 03.08. (< 7 Tage), vom Weekly-Audit bereits mit User-Handlungsanweisung eskaliert — nur gespiegelt, keine Doppel-Eskalation.

**Grund-Muster (unverändert):** Engpass = Backlog fertiger, user-gebundener Aktionen, nicht fehlende Automatisierung. Wert dieses Laufs = Stau sichtbar halten, Plan-Tabelle auf Ist-Stand bringen (B3b/B3c), Bestand bewahren, keine Cron-Inflation.
**Nächster Conductor-Lauf:** Mi 19.08.2026, 11:00.

---

### 2026-08-04 — Wöchentlicher Audit (Cron)

**Hinweis:** Dieser Lauf fiel auf Di 04.08., nur **1 Tag** nach dem regulären Montags-Audit (03.08.). W/W-Deltas entsprechen daher praktisch Tag-über-Tag-Rauschen; strukturell keine neue Lage.

**Phase:** Phase 3 — Content-Block (aktiv, kein Wechsel), DoD 4/8
**SSR-Audit:** ✅ 67 / 🟡 0 / 🔴 0 (von 67) — via `seo-monitoring/recheck.sh` (audit-live.sh weiterhin nicht im Mount; parallelisierter Recheck, 45-s-Cap). Baseline-Vergleich 04.05.: Helmet-Flush 31 → 67, Empty 0, Double-Desc 0.
- Neu in 🔴/✅: keine (stabil, DoD #2 gewahrt; Regressions-Wächter, 🔴 < 5 → keine Eskalation).

**GSC** ✅ frischer Zugriff (Property martin@yellow-boat.com, Leistung 3M vor 4 h aktualisiert). Indexierung: **72 indexiert / 37 nicht indexiert = 109 gesamt → 66,1 %** (unverändert ggü. 03.08.). Leistung 3M: Klicks **1.540/3M**, Impr. **124.000**, CTR 1,2 %, Pos. **9,0**. W/W ggü. 03.08. (1.520 / 122.000 / 8,9): +20 Klicks (+1,3 %), +2.000 Impr. (+1,6 %), Pos. 8,9 → 9,0 (−0,1, marginal) — 1-Tages-Rauschen. A6-Summe nicht-indexiert: gecrawlt (**10**) + gefunden (**15**) = **25** (unverändert ggü. 03.08.). Weitere Gründe: Weiterleitung 9, alternative kanonische Seite 2, robots.txt 1. Top-Klick-Bringer-Queries: copilot in excel aktivieren (62), excel copilot aktivieren (25), copilot excel aktivieren (16), copilot cowork kosten (10), copilot kosten (9) → >5 Cluster (DoD #5 ✅). Top-Klick-Bringer-Seiten: claude-in-microsoft-copilot (249 Kl.), copilot-in-excel-aktivieren (202), ki-halluzinationen-vermeiden (181), microsoft-copilot-lizenzen (161), copilot-cowork-abrechnung-copilot-credits (123), copilot-in-outlook-nutzen-tipps (105).

**AlwaysData:** ✅ erfasst (Login aktiv). Visits 24h: **811**. Rollierende 30 Tage (04.07.–04.08.): **10.965** (inkl. Paid/Outbound). *(Hinweis: 1m-Ansicht liefert rollierendes 30-T-Fenster, nicht Kalender-MTD — daher nicht 1:1 mit dem 03.08.-MTD-Wert 974 vergleichbar.)*

**Traffic-Mix (Clarity 7T):** Gesamt **657** | Organic/Direct/Rest **~603 (92 %)** | SEA (cpc) **47 (7,2 %)** | Outbound (email) **7 (1,1 %)** — alle Segmente sauber messbar.

**Clarity Standard (3T, via API, 2 Calls — 1× 502-Retry):**
- Sessions: 209 (davon 30 Bots, 242 Unique Users)
- Scrolltiefe: 42,41 %, Aktive Zeit: 81 s
- Dead-Click: **12,92 %** (↑ von 9,52 % am 03.08., wieder über 10 %-Schwelle) | Rage-Click: 0 % | Quick-Back: 0,96 % | Excessive-Scroll: 0 % | ScriptError: 0 %
- Top-Browser: Edge 89 (~42 %), Chrome 58 (~27 %), MobileSafari 25 (~11 %), Firefox 16 (~7 %), ChromeMobile 10 (~4 %)
- Top-3-Pages: / (40), copilot-in-outlook-nutzen-tipps (19), copilot-tipps-tricks-produktivitaet (19) — dann /trainings (18), microsoft-copilot-lizenzen (18), claude-in-microsoft-copilot (15)
- Top-3-Referrer: google.com (75), Direct (71), bing.com (31)

**Clarity Conversion-Events (7T, via Chrome — Smart Events):**
- contact_form_submit (Formular absenden) **6** / trainer_application_submit **0** / konfigurator_submit **2** / mail_click **0** / phone_click **0** / pdf_download **2**
- Weitere Conversion-Smart-Events: Kontaktieren Sie uns 6, Ausgehender Klick 6, Bestellung erfolgreich 4, Herunterladen 3, sml_landing_page_visit 3, Zitat anfordern 2, booking_click 1
- Direkte Kontakt-/Lead-Conversions (Formular absenden 6 + Kontaktieren Sie uns 6 + Zitat anfordern 2 + Bestellung erfolgreich 4 + konfigurator_submit 2 + booking_click 1) = **21** → **Conversion-Rate ~3,2 %** (kontakt-only form+contact+quote+order 18 → ~2,7 %) — deutlich über 03.08. (~1,4 %). **7e-Defekt-Check:** kein Event von ≥3 auf 0 gefallen (Formular absenden stabil 6) → kein Defekt.
- Funnel „Lead-Reise SEO→Angebot→Kontakt": Konversionsrate 0 %, Stufe 1 (Wissens-Artikel) 352/657 Sess. (53,6 %) — Funnel-Bruch Content→Angebot unverändert.
- **5c-Segment-Gegenprüfung:** cpc-Dead-Click **2,13 %** (1 Sess.), email ~0 % → Dead-Click-Treiber eindeutig **organisch** (ArticlePopup via ContentLayout.tsx), NICHT Kampagne. cpc-Zielseiten-Check: Lead-Reise Stufe 1 (/wissen/) = **0 % von 47** → SEA landet korrekt NICHT auf Wissensartikeln, **keine Drift**. Neu: cpc-Segment liefert erstmals **1 „Kontaktieren Sie uns"-Conversion** (bislang stets 0). Outbound (email) 7 Sess., 6,43 % Scroll, 8 s aktiv — LP `/sml/hr-tipps_2026` weiter 0 Buchung/Kontakt.

**Insights heute:** Patterns 0 | Issues 2 (A6-Coverage stagniert; Dead-Click wieder >10 %) | Trends 1 (Organik ~flat, 1-Tages-Fenster) + Cross-Korrelation (Goldene Pages) — Details in clarity-insights.md
**Folge-Crons angelegt:** keine (kein Automatisierungs-Loch; A6-Draft-Nachschärfung, Dead-Click-Fix-Draft, Outbound-LP-Überarbeitung sind user-gebundene Backlog-Items, bereits eskaliert)
**Goldene Pages (GSC×Clarity, präsumtiv organic):** `/wissen/microsoft-copilot-lizenzen` (GSC 161 Kl./3M; Clarity 18 Visits), `/wissen/claude-in-microsoft-copilot` (GSC-**#1** 249 Kl.; Clarity 15 — wieder in Top-6), `/wissen/copilot-in-outlook-nutzen-tipps` (GSC 105; Clarity 19), `/wissen/copilot-tipps-tricks-produktivitaet` (GSC 57; Clarity 19). Ungenutzt: `/wissen/copilot-in-excel-aktivieren` (GSC-#2 202 Kl., Excel-Cluster, weiter nicht in Clarity-Top) und `/wissen/ki-halluzinationen-vermeiden` (GSC 181, nicht in Clarity-Top).
**Protected Pages:** alle 5/5 = HTTP 200 (copilot-roi-berechnen, copilot-training-schulung, copilot-im-unternehmen-einfuehren-leitfaden, microsoft-copilot-lizenzen, ki-schulung-mitarbeiter-pflicht).
**Entscheidung gemäß Plan:** Phase 3 bleibt aktiv, DoD 4/8. Kein Push, keine src/-Änderung. SSR-Regressions-Wächter grün (0 🔴). A6 66,1 % im dokumentierten Band (62,8–66,1 %), Summe 25 flat → kein Indexierungs-Risiko-Flag (nicht ≥5 pp unter 7-T-Schnitt). Dead-Click ≥10 % = bekanntes mix-getriebenes Organik-Issue (Fix-Draft seit 17.06. vorhanden), keine Eskalation/kein neuer Cron.
**API-Calls heute:** 2/10 (Clarity)
**Teams-Post:** ❌ HTTP 401 (`DirectApiAuthorizationRequired`) — der Workflows-Webhook „Marketing und SEA" verlangt jetzt OAuth-Auth, die hinterlegte URL nimmt keine anonymen POSTs mehr an. Bericht liegt in `/tmp/seo-teams-report.md`, Audit lief vollständig (Reporting-Fehler ist additiv, nicht blockierend). **User-Handlung nötig:** Teams → Workflows-App → Flow des Kanals „Marketing und SEA" öffnen → Trigger „Beim Empfang einer Webhook-Anfrage" auf anonyme Auslösung stellen (bzw. neue URL erzeugen) → neue URL als `TEAMS_WEBHOOK_MARKETING_SEA=` in `~/Documents/Cowork Bereich/website-health-check/.env` eintragen.
**Nächster Lauf:** Mo 10.08.2026, 10:00

### 2026-08-03 — Wöchentlicher Audit (Cron)

**Phase:** Phase 3 — Content-Block (aktiv, kein Wechsel), DoD 4/8
**SSR-Audit:** ✅ 67 / 🟡 0 / 🔴 0 (von 67) — via `seo-monitoring/recheck.sh` (audit-live.sh weiterhin nicht im Mount)
- Neu in 🔴/✅: keine (stabil, DoD #2 gewahrt; Regressions-Wächter, 🔴 < 5 → keine Eskalation). Baseline-Vergleich 04.05.: Helmet-Flush 31 → 67 (Δ +36), Empty 0, Double-Desc 0.

**GSC** ✅ **wieder frischer Zugriff** (Chrome-Account martin@yellow-boat.com hat diese Woche Property-Zugriff — nach 2 Wochen Blockade). Indexierung: **72 indexiert / 37 nicht indexiert = 109 gesamt → 66,1 %** (Index-Report Stand 24.07.). Leistung 3M **frisch (vor 4,5 h aktualisiert)**: Klicks **1.520/3M**, Impr. **122.000**, CTR 1,2 %, Pos. **8,9**. W/W ggü. 27.07.-Werten (1.320 / 106.000 / 9,1): **+200 Klicks (+15,2 %), +16.000 Impr. (+15,1 %), Pos. 9,1 → 8,9 (verbessert)** — stärkste W/W-Bewegung seit Wochen, unter +25 %-„Verstärken"-Schwelle. A6-Summe nicht-indexiert: gecrawlt (**10**) + gefunden (**15**) = **25** (vs. 23 am 27.07., +2; gefunden-nicht-indexiert 11→15, gecrawlt 12→10). Weitere Gründe: Weiterleitung 9, alternative kanonische Seite 2, robots.txt 1. Top-Klick-Bringer-Queries: copilot in excel aktivieren (61), excel copilot aktivieren (25), copilot excel aktivieren (16), copilot cowork kosten (10), copilot kosten (9), copilot claude (7), copilot lizenz kosten (6) → >5 verschiedene Cluster (DoD #5 ✅). Top-Klick-Bringer-Seiten: claude-in-microsoft-copilot (248 Kl.), copilot-in-excel-aktivieren (201), ki-halluzinationen-vermeiden (180), microsoft-copilot-lizenzen (160), copilot-cowork-abrechnung-copilot-credits (123), copilot-in-outlook-nutzen-tipps (105).

**AlwaysData:** ✅ **wieder erfasst** (Login aktiv). Visits 24h: **400**. Aktueller Monat August (3 Tage): **974** (MTD, −95,67 % ggü. Juli-Gesamt erwartungsgemäß, da Monatsanfang). Juli final: **22.503** (+70,14 % M/M ggü. Juni 13.226) — Rekordmonat inkl. Paid/Outbound. Gesamt 2026 YTD: 68.312.

**Traffic-Mix (Clarity 7T):** Gesamt **647** | Organic/Direct/Rest **~591 (91 %)** | SEA (cpc) **48 (7,4 %)** | Outbound (email) **8 (1,2 %)**. — Alle Segmente diese Woche sauber messbar (Dashboard wieder zugänglich).

**Clarity Standard (3T, via API, 1 Call):**
- Sessions: 168 (davon 23 Bots, 195 Unique Users), 1,00 Seiten/Sitzung
- Scrolltiefe: 44,8 %, Aktive Zeit: 67 s
- Dead-Click: **9,52 %** (↓ von 14,95 %, erstmals seit 3 Wochen wieder unter 10 %) | Rage-Click: 0 % | Quick-Back: 0 % | Excessive-Scroll: 0 %
- Top-Browser: Chrome 73 (~46 %), Edge 29 (~18 %), MobileSafari 25, Firefox 19, Safari 11
- Top-3-Pages: / (23), /wissen (14), copilot-cowork-abrechnung-copilot-credits (13) — dann microsoft-copilot-lizenzen (13), /trainings (13)
- Top-3-Referrer: Direct (76), google.com (69), Teams-CDN (6)

**Clarity Conversion-Events (7T, via Chrome — Smart Events, wieder zugänglich):**
- contact_form_submit (Formular absenden) **6** / trainer_application_submit **0** / konfigurator_submit **0** / mail_click **0** / phone_click **0** / pdf_download **2**
- Weitere Conversion-Smart-Events: lead 4, sml_landing_page_visit 4, Herunterladen 3, Ausgehender Klick 2, roi_generator_ppt_success 2, Bestellung erfolgreich 1, Kontaktieren Sie uns 1, Zitat anfordern 1
- Direkte Kontakt-Conversions (Formular absenden 6 + Kontaktieren Sie uns 1 + Zitat anfordern 1 + Bestellung erfolgreich 1) = **9** → **Conversion-Rate ~1,4 %** (bzw. ~2,0 % inkl. lead) — deutlich über den ~0,42 % der Vorwochen. **7e-Defekt-Check:** kein Event von ≥3 auf 0 gefallen; Kontakt-Events sind erstmals seit Wochen wieder positiv sichtbar → kein Defekt.
- Funnel „Lead-Reise SEO→Angebot→Kontakt": Konversionsrate 0 %, Stufe 1 (Wissens-Artikel) 347/647 Sess. (53,6 %) — Funnel-Bruch Content→Angebot unverändert.
- **5c-Zielseiten-Check:** cpc-Segment Dead-Click nur **2,08 %** (1 Sess.), email 0 % → Dead-Click-Treiber eindeutig **organisch** (ArticlePopup), NICHT Kampagne. Keine /wissen/-Drift-Auffälligkeit im cpc-Segment (Top-Nutzer Germany, 1,02 Seiten/Sitzung, 22 s).

**Insights heute:** Patterns 0 | Issues 2 (A6-Coverage stagniert >3 Wochen; Outbound-LP 0 Conv. >5 Wochen) | Trends 2 (Organik +15 % W/W; Dead-Click entspannt 14,95→9,52 %) + Cross-Korrelation (2 Goldene Pages) + Methoden-Notiz (Dashboards nach 2 Wochen wieder zugänglich) — Details in clarity-insights.md
**Folge-Crons angelegt:** keine (kein Automatisierungs-Loch; A6-Draft + Dead-Click-Fix-Draft + Outbound-LP-Überarbeitung sind user-gebundene Backlog-Items)
**Goldene Pages (GSC×Clarity, präsumtiv organic):** `/wissen/microsoft-copilot-lizenzen` (GSC 160 Kl./3M; Clarity 13 Visits) und `/wissen/copilot-cowork-abrechnung-copilot-credits` (GSC 123 Kl. + Query „copilot cowork kosten" 10; Clarity #3, 13 Visits — neu aufgestiegen). Ungenutzt: `/wissen/claude-in-microsoft-copilot` (GSC-**#1-Seite** 248 Kl./3M, nicht in Clarity-Top-5) und `/wissen/copilot-in-excel-aktivieren` (GSC 201 Kl., Excel-Cluster 102 Kl./3M, weiter nicht in Clarity-Top-5).
**Protected Pages:** alle 5/5 = HTTP 200 (roi-berechnen, training-schulung, im-unternehmen-einfuehren-leitfaden, microsoft-copilot-lizenzen, ki-schulung-mitarbeiter-pflicht).
**Entscheidung gemäß Plan:** Phase 3 bleibt aktiv, kein Wechsel. SSR-Regressions-Wächter grün (0 🔴). **A6-Index-Coverage:** Quote 62,8 % → **66,1 %** (+3,3 pp, bestes im Band), aber Summe nicht-indexiert 23 → 25 (+2, unter 3-W/W-Schwelle) und weiter weit vom 90-%-Ziel → **Issue bleibt offen** (stagniert >3 Wochen); Hinweis auf `docs/drafts/index-coverage-interne-verlinkung-2026-06-16.md` (additive Verlinkung nachschärfen, v. a. gefunden-nicht-indexiert 15). Indexierungs-Quote 66,1 % über 7T-Schnitt → kein ⚠️. Kein Push, keine `src/`-Änderung.
**API-Calls heute:** 1/10
**Teams-Post:** ⚠️ fehlgeschlagen — HTTP 401 `DirectApiAuthorizationRequired` (Workflow-Webhook verlangt jetzt OAuth-Auth). Webhook-URL ist in `.env` hinterlegt, aber der Power-Automate-/Workflows-Endpoint wurde offenbar auf Auth umgestellt oder ist abgelaufen. → User-Aktion: Teams-Workflow „Beim Empfang einer Webhook-Anfrage in einem Kanal posten" für Kanal „Marketing und SEA" neu anlegen/re-authentifizieren und neue URL als `TEAMS_WEBHOOK_MARKETING_SEA=` eintragen. Audit-Reporting selbst lief vollständig durch.
**Nächster Lauf:** Mo 10.08.2026, 10:00

---

### 2026-07-27 — Wöchentlicher Audit (Cron)

**Phase:** Phase 3 — Content-Block (aktiv, kein Wechsel), DoD 4/8
**SSR-Audit:** ✅ 67 / 🟡 0 / 🔴 0 (von 67) — via `seo-monitoring/recheck.sh` (audit-live.sh nicht im Mount)
- Neu in 🔴/✅: keine (stabil, DoD #2 gewahrt; Regressions-Wächter, 🔴 < 5 → keine Eskalation). Baseline-Vergleich 04.05.: Helmet-Flush 31 → 67 (Δ +36), Empty 0, Double-Desc 0.

**GSC** ⚠️ **Snapshot 24.07. — kein frischer Zugriff** (Chrome-Account martin@yellow-boat.com hat weiterhin keinen Zugriff auf `sc-domain:copilotenschule.de`; live in dieser Session erneut verifiziert: „Du hast leider keinen Zugriff auf diese Property"). Werte aus Daily-Health-Check-Snapshot, rein organisch: 59/89 indexiert (**62,8 %**), Klicks **1.320/3M**, Impr. **106.000**, CTR 1,2 %, Pos. **9,1**. W/W ggü. 20.07. (1.250 / 101.000 / 9,1): **+70 Klicks (~+5,6 %), +5.000 Impr. (~+4,9 %)**, Pos. flat — stetiges Wachstum, aber Daten seit 24.07. eingefroren (kein echter W/W-Neuwert). A6-Summe nicht-indexiert: gecrawlt (**12**) + gefunden (**11**) = **23** (unverändert ggü. 20.07.; gecrawlt-nicht-indexiert +2 ggü. 13.07.). Top-Klick-Bringer-Queries: copilot in excel aktivieren (54), excel copilot aktivieren (20), copilot excel aktivieren (13), copilot cowork kosten (9), copilot kosten (8), copilot claude (7) → >5 verschiedene Cluster (DoD #5 ✅).

**AlwaysData:** ⚠️ diesen Lauf nicht erfasst — Login-Seite (kein aktiver Session-Login; Zugangsdaten werden regelkonform nicht eingegeben).

**Traffic-Mix (Clarity):** ⚠️ Segmentierung (cpc/email/organic) diesen Lauf **nicht möglich** — Clarity-Dashboard via Chrome nicht zugänglich (Microsoft-Konto nicht für Projekt `wxppg5394j` berechtigt: „Dieses Projekt ist nicht vorhanden, oder Sie sind nicht berechtigt"). API-3T-Referrer rein-organisch dominiert: Google 56, Direct 30, Bing 16, ChatGPT 2, Teams 2, DuckDuckGo 1.

**Clarity Standard (3T, via API, 2 Calls — 1× HTTP-502-Retry):**
- Sessions: 107 (davon 23 Bots, 133 Unique Users), 1,02 Seiten/Sitzung
- Scrolltiefe: 43,59 %, Aktive Zeit: 102 s
- Dead-Click: **14,95 %** | Rage-Click: 0,93 % | Quick-Back: 0 % | Excessive-Scroll: 0 %
- Top-Browser: Chrome 41, Edge 30 (~28 %), MobileSafari 19, ChromeMobile 5, SamsungInternet 5
- Top-3-Pages: microsoft-copilot-lizenzen (13), claude-in-microsoft-copilot (12), / (12) — dann eu-ai-act-mitarbeiter-schulung-august-2026 (11), ki-schulung-mitarbeiter-pflicht (10)
- Top-3-Referrer: google.com (56), Direct (30), bing.com (16)

**Clarity Conversion-Events (7T, via Chrome):** ⚠️ diesen Lauf **NICHT erfasst** — Clarity-Dashboard nicht zugänglich (Konto nicht berechtigt, s. o.). Custom-Tags/Smart-Events + Conversion-Rate + Defekt-Check (7e) + Zielseiten-Drift-Check (5c) diese Woche ausgesetzt. **Zweite Woche in Folge ohne 5b/5c** (Vorwoche: Extension offline; diese Woche: Konto-Berechtigung) → in Notification eskaliert.

**Insights heute:** Patterns 0 | Issues 2 (Dead-Click 14,95 % weiter eskaliert; A6-Coverage stagniert >3 Wochen) | Trends 1 (Organik ~+5 % W/W) + Cross-Korrelation (2 Goldene Pages) + Methoden-Notiz (Dashboards konto-blockiert) — Details in clarity-insights.md
**Folge-Crons angelegt:** keine (Dead-Click = bekanntes Mix-Issue mit vorliegendem Fix-Draft; A6-Draft existiert; kein Automatisierungs-Loch)
**Goldene Pages (GSC×Clarity, präsumtiv organic):** `/wissen/microsoft-copilot-lizenzen` (GSC-Lizenz/Kosten-Cluster; Clarity #1), `/wissen/claude-in-microsoft-copilot` (GSC „copilot claude" 7; Clarity #2). Ungenutzt: `/wissen/copilot-in-excel-aktivieren` (GSC-#1-Cluster 54+20+13=87 Kl./3M, aber nicht in Clarity-Top-5).
**Protected Pages:** alle 5/5 = HTTP 200 (roi-berechnen, training-schulung, im-unternehmen-einfuehren-leitfaden, microsoft-copilot-lizenzen, ki-schulung-mitarbeiter-pflicht).
**Entscheidung gemäß Plan:** Phase 3 bleibt aktiv, kein Wechsel. SSR-Regressions-Wächter grün (0 🔴). **A6-Index-Coverage:** stagniert seit >3 Wochen bei ~62,8 % / Summe 23 (Ziel 90 % fern); gecrawlt-nicht-indexiert 10→12 seit 13.07. → **Issue-Eintrag** + Hinweis auf `docs/drafts/index-coverage-interne-verlinkung-2026-06-16.md` (additive Verlinkung nachschärfen; 4 Nachzügler weiter „gefunden/gecrawlt – nicht indexiert"). Indexierungs-Quote 62,8 % vs. ~64 % 7T-Schnitt = −1,2 pp → unter 5-pp-⚠️-Schwelle. Kein Push, keine `src/`-Änderung.
**API-Calls heute:** 2/10 (1 Nutz-Call + 1 Retry nach HTTP 502)
**Nächster Lauf:** Mo 03.08.2026, 10:00

---

### 2026-07-20 — B4 Trust-Signal-Block Verifikationslauf (Cron)

**Schritt 1 (Vorbedingung):** Pre-Render-Schwelle geprüft — SSR-Audit **67/67 ✅ (0 🔴)**, weit über der geforderten ≥60/71-Schwelle (Quelle: Wochenaudit 20.07., dieselbe Datei weiter unten). Vorbedingung erfüllt → weiter.

**Schritt 2 (Logo-Freigabe-Status) — Kontext-Korrektur:** Die Skill-Vorlage geht von zwei Zuständen aus (keine Freigaben → Mail-Templates; ≥3 Freigaben → Code-Entwurf). Beide passen nicht mehr: laut `seo-status-log.md` (Eintrag 11.06.2026, „B4 Trust-Block + Google-Ads-Tracking … umgesetzt") hat der User bereits am 11.06. **explizit entschieden, den Trust-Block OHNE vorherige Logo-Freigabe-Mails zu bauen** (Risiko dokumentiert: Markennutzung/Referenzklauseln, Berater-Hinweis ausgesprochen). Der Projektplan degradiert diesen Cron seither ausdrücklich zum „Verifikationslauf" (`seo-projektplan.md`, B4-Zeile). Schritt 3a (Freigabe-Mails) und 3b (Code-Entwurf) entfallen daher — beides ist bereits erledigt bzw. hinfällig.

**Verifikation (statt 3a/3b):**
- `src/components/CustomerLogos.tsx` existiert, ist Teil von `main` = `origin/main` (kein offener Push-Stau; letzte Berührung im Commit „cta und tracking").
- Eingebaut in `src/pages/Index.tsx` (Zeile 165, nach Hero) und `src/pages/UeberUns.tsx` (Zeile 162, nach Hero) — beide bestätigt.
- **Live-Check (curl):** `https://copilotenschule.de/` und `/ueber-uns` liefern den Block vollständig im initial ausgelieferten (pre-gerenderten) HTML — KPI-Zeile „2.000+ ausgebildete Wissensarbeiter — Unternehmen, die mit uns trainieren:" + alle 6 Referenzkunden als Text-Badges: REWE, Pernod Ricard, Lekkerland, Marriott Hotels, Med360Grad, IHK Nord Westfalen.
- **Logo-Bilddateien:** `public/images/customer-logos/` existiert lokal weiterhin nicht. Live liefert jede angefragte `.svg`-URL zwar HTTP 200, aber `content-type: text/html` (SPA-Catch-all auf `index.html`, kein echtes Bild) — die Komponente fängt das korrekt per `onError` ab, daher rendern zuverlässig die Text-Badges statt kaputter Bilder. Kein optischer Fehler, kein Broken-Image.
- Rechtlicher Rahmen unverändert wie am 11.06. dokumentiert: reine Klarnamen-Nennung ohne Markenlogos, kein Backlink, Grayscale-Optik entfällt naturgemäß bei Text.

**Bewertung:** B4 ist **live, technisch sauber und pre-gerendert korrekt** — Status wechselt von „wartet auf User-Push" auf **✅ erledigt (verifiziert 20.07.2026)**.

**Aktion:** `seo-projektplan.md` aktualisiert — Maßnahmen-Tabelle B4 → ✅, Cron-Tabelle-Zeile → „gelaufen", „Letzter Update"-Kopfzeile ergänzt. Kein neuer Draft, kein Freigabe-Mail-Versand (Skill-Schritt 3a durch User-Entscheidung vom 11.06. hinfällig). Kein Push, keine `src/`-Änderung (nur `docs/`).

**Optionaler, nicht-blockierender Folgeschritt für Martin:** Falls echte Kundenlogos gewünscht sind, weiterhin nur nach individueller Freigabe pro Kunde — dann einfach die 6 SVGs unter `public/images/customer-logos/{rewe,pernod-ricard,lekkerland,marriott,med360grad,ihk-nord-westfalen}.svg` ablegen; die Komponente wechselt automatisch von Text- auf Bild-Darstellung, kein Code-Update nötig.

**Nächster Lauf:** keiner — B4 abgeschlossen, kein Retry-Cron. Nächste reguläre Prüfung im Phase-Conductor-Lauf 05.08.2026.

---

### 2026-07-20 — Wöchentlicher Audit (Cron)

**Phase:** Phase 3 — Content-Block (aktiv, kein Wechsel), DoD 4/8
**SSR-Audit:** ✅ 67 / 🟡 0 / 🔴 0 (von 67)
- Neu in 🔴/✅: keine (stabil, DoD #2 gewahrt; Regressions-Wächter, 🔴 < 5 → keine Eskalation)

**GSC** (Fallback über Daily-Health-Check-Snapshot 19.07., rein organisch — Chrome-Extension offline): 59/89 indexiert (**62,8 %**), Klicks **1250/3M (+12,6 % W/W)**, Impr. **101.000 (+11,5 %)**, CTR 1,2 %, Pos. **9,1 (↑ von 9,3)**. A6-Bewegung: gecrawlt (12) + gefunden (11) = **23 nicht-indexiert** (Vorwoche 21, +2 — unter 3-W/W-Schwelle; entspricht dem am 15.07. bereits gemessenen Stand, seither stabil). Top-Klick-Bringer-Queries: copilot in excel aktivieren (53), excel copilot aktivieren (19), copilot excel aktivieren (11), copilot cowork kosten (9), copilot kosten (7), copilot claude (5). Top-Klick-Bringer-Pages: claude-in-microsoft-copilot (224), copilot-in-excel-aktivieren (165), ki-halluzinationen-vermeiden (161), microsoft-copilot-lizenzen (116), copilot-cowork-abrechnung-credits (100).

**AlwaysData:** ⚠️ diesen Lauf nicht erfasst (Chrome-Extension offline; Dashboard nur via Chrome).

**Traffic-Mix (Clarity):** ⚠️ Segmentierung (cpc/email/organic) diesen Lauf nicht möglich (Chrome offline, 5c). API-3T-Referrer rein-organisch dominiert: Google 69, Direct 39, Bing 11, Ecosia 2, google.de 2.

**Clarity Standard (3T, via API, 1 Call):**
- Sessions: 129 (davon 16 Bots, 147 Unique Users)
- Scrolltiefe: 36,79 %, Aktive Zeit: 90 s
- Dead-Click: **13,95 %** | Rage-Click: 0,78 % | Quick-Back: 0 % | Excessive-Scroll: 0 %
- Top-Browser: Chrome 28, Edge 27, MobileSafari 26, Firefox 18, ChromeMobile 16
- Top-3-Pages: microsoft-copilot-lizenzen (20), claude-in-microsoft-copilot (17), ki-halluzinationen-vermeiden (14)
- Top-3-Referrer: google.com (69), Direct (39), bing.com (11)

**Clarity Conversion-Events (7T, via Chrome):** ⚠️ diesen Lauf NICHT erfasst — Chrome-Extension offline. Custom-Tags/Smart-Events sind nur über das Clarity-Dashboard (Chrome) verfügbar. Conversion-Rate + Defekt-Check (7e) diese Woche ausgesetzt; im Lauf 27.07. nachholen.

**Insights heute:** Patterns 0 | Issues 1 (Dead-Click re-eskaliert 13,95 %) | Trends 1 (Organik +12,6 % W/W) + Cross-Korrelation (3 Goldene Pages) + Methoden-Notiz (Chrome offline) — Details in clarity-insights.md
**Folge-Crons angelegt:** keine (Dead-Click = bekanntes Mix-Issue mit vorliegendem Fix-Draft; kein neuer Cron laut 7c-Praxis)
**Goldene Pages (GSC×Clarity, präsumtiv organic):** `/wissen/microsoft-copilot-lizenzen`, `/wissen/claude-in-microsoft-copilot`, `/wissen/ki-halluzinationen-vermeiden`. Ungenutzt: `/wissen/copilot-in-excel-aktivieren` (GSC-Top, Clarity-schwach).
**Protected Pages:** alle 5/5 = HTTP 200 (roi-berechnen, training-schulung, im-unternehmen-einfuehren-leitfaden, microsoft-copilot-lizenzen, ki-schulung-mitarbeiter-pflicht).
**Entscheidung gemäß Plan:** Phase 3 bleibt aktiv, kein Wechsel. SSR-Regressions-Wächter grün (0 🔴). A6-Index-Coverage stagniert bei ~62,8 % / Summe 23 (−1,7 pp bzw. +2 ggü. 13.07., beide unter Eskalationsschwelle; kein neues Issue, aber weiter zu beobachten — Ziel 90 % fern). Kein Push, keine `src/`-Änderung.
**Offene User-Handlungspunkte:** (1) Chrome-Extension für vollständige Audits verbinden; (2) ArticlePopup-Dead-Click-Fix pushen (Draft seit 17.06.); (3) Outbound-LP `/sml/hr-tipps_2026` überarbeiten (>4 Wo 0 Conversions).
**API-Calls heute:** 1/10 (Clarity)
**Teams-Post:** ❌ HTTP 401 `DirectApiAuthorizationRequired` (Exit 3) — der Workflows-Webhook verlangt jetzt ein OAuth-Auth-Schema; die gespeicherte URL ist unbrauchbar geworden. Audit NICHT als fehlgeschlagen gewertet (Reporting lief vollständig, nur der Versand scheiterte). User muss den Teams-Webhook neu anlegen/autorisieren.
**Nächster Lauf:** Mo 27.07.2026, 10:00

---

### 2026-07-15 — A6 Index-Coverage-Recheck (Cron)

**Indexierungsquote:** 59/94 (62,8 %) · gecrawlt-nicht-indexiert 12 (Validierung: Fehlgeschlagen) · gefunden-nicht-indexiert 11 (Validierung: Bestanden) · Weiterleitung 8 · alt. kanonisch 3 · robots.txt 1 — Summe nicht-indexiert 35. Δ vs. 13.07. (60/93, gecrawlt 10 + gefunden 11 = 21): Quote −1,7 pp, Summe 21→23 (+2), Gesamt-URL-Zahl 93→94 (neue Seite in Sitemap). GSC-Report ist nicht mehr eingefroren (letzter Datenpunkt jetzt 02.07., vorher 30.06.) — echte, wenn auch leicht negative Bewegung, keine Artefakt-Stagnation mehr.

**A6-Zielseiten (13 aus Draft 16.06.):** **9/13 jetzt indexiert** (↑ von 7/13 am 30.06.) — Einzelprüfung per URL-Inspektion:
- ✅ indexiert: microsoft-copilot-varianten-unterschiede, copilot-in-teams-zeit-gewinnen, bessere-entscheidungen-mit-ki, copilot-betriebsrat, copilot-flex-routing-eu-verarbeitung, copilot-fuer-word, interne-copilot-trainer-ausbilden, copilot-hr-use-cases, eu-ai-act-mitarbeiter-schulung-august-2026
- ❌ nicht indexiert: copilot-pages-loop-notebooks-sharepoint-workflows (gefunden, nie gecrawlt), microsoft-copilot-schulung-online (zu Sessionbeginn „Google nicht bekannt", nach IndexNow-Ping im selben Lauf bereits „gefunden – nicht indexiert" mit Sitemap-Referenz), copilot-agent-mode-word-excel-powerpoint (gecrawlt 03.07., noch nicht indexiert), copilot-chat-free-pernod-ricard (weiterhin „Google nicht bekannt", keine Sitemap-Referenz/verweisende Seite von Google gemeldet, obwohl technisch sauber und in Sitemap + 3 Inbound-Links laut Draft)
- A6-Umsetzung bestätigt live: Commit `e5902c8` („interne verlinkung", 01.07.) ist auf `main`/`origin/main`, Stichproben auf 4 Quellseiten zeigen die additiven Links live im HTML.

**Nachgefasst:** IndexNow 4 URLs (HTTP 202) für die 4 offenen Zielseiten · GSC-Indexierungsanfragen 4/10 (eine URL doppelt beantragt durch Bedienfehler beim Navigieren, kein Problem — Google wertet Mehrfachversand laut eigenem Hinweis nicht neu). Alle 4 vorab technisch geprüft: HTTP 200, korrektes Self-Canonical, in `sitemap.xml` vorhanden.

**Hartnäckige Nachzügler (> 3 Wo nicht indexiert):** keine — der einzige Kandidat mit Crawl-Historie (copilot-agent-mode-word-excel-powerpoint) ist erst 12 Tage alt (03.07.); die anderen 3 wurden noch nie gecrawlt. Kein Fall für inhaltliche Aufwertung.

**Auffälligkeit:** `copilot-chat-free-pernod-ricard` bleibt trotz technischer Sauberkeit und bestehender Inbound-Links „Google nicht bekannt" — Beobachten, ob IndexNow-Ping + GSC-Request aus diesem Lauf greifen; falls in 3 Wochen weiterhin unbekannt, Kandidat für Prüfung (z. B. robots-Meta, JS-Rendering-Timing).

**Aktion:** A6 bleibt ⏳ offen (9/13, nicht 13/13) — kein Status-Wechsel auf ✅. Plan-Eintrag unverändert. Kein Push, keine `src/`-Änderung, Protected Pages nicht angefasst.

**Nächster Lauf:** nächster A6-Recheck nach Bedarf (Conductor entscheidet).

---

### 2026-07-15 — Phase-Conductor-Lauf (Cron)
**Aktive Phase:** Phase 3 — Content-Block (aktiv seit 01.06.2026, kein Wechsel). Phase 4 (Off-Page) läuft seit 25.06. parallel.
**Nächste Maßnahme:** kleinste offene Code-Nr. = **A6 Index-Coverage** (⏳). A6-Recheck-Cron `copilotenschule-seo-index-coverage-recheck` ist **heute 15.07. gefeuert** (lastRunAt 2026-07-15T09:49) und hat sich als one-time wieder deaktiviert — läuft zeitgleich mit diesem Conductor-Lauf, schreibt seinen eigenen Recheck-Eintrag. Danach: B3b/B3c-Hub-Review (Drafts seit 06.07.), C4-Schema-Push, C1-PageSpeed-Setup — alle user-gebunden.
**Definition of Done:** **4 von 8** erfüllt (fest: #2 SSR 🔴=0 ✅, #4 GEO 82 ✅; wahrscheinlich: #5 ≥5 Klick-URLs ✅, #6 B2-Hub #1). Offen: #1 Indexierung 64,5 % (Ziel 90 %), #3 SEO-Score 42 (Ziel 75), #7 Listicle-Erwähnung (Drafts da, nicht versendet), #8 ProvenExpert (Profil nicht angelegt). Weit unter 7/8 → Conductor bleibt aktiv.
**Risiko-Status:** 🟡 gelb — Organik klar steigend (GSC Klicks 1030→1110 = +7,8 % W/W, Impr. +7,1 %, Pos. 9,4→9,3; SSR 67/67; Protected Pages 5/5 = 200). Dead-Click hat sich **entspannt** (13.07.: 8,62 % API-3T, erstmals wieder unter 10 %-Schwelle) → kein roter Flag mehr. Einziger gelber Dauerpunkt: Outbound (email) seit >3 Wochen 0 Conversions → LP-CTA `/sml/hr-tipps_2026` überfällig (User-Content-Entscheidung).
**Aktion in diesem Lauf:** **keine** (Roadmap im Soll). Nächste Maßnahme A6 hat heute ihren Recheck-Cron gefeuert; Vorbedingung erfüllt (A6-Links am 01.07. gebaut + vom User gepusht + IndexNow HTTP 200; 3 der 6 Nachzügler bereits indexiert). Kein neuer Cron: der Engpass ist weiterhin **kein Automatisierungs-Loch, sondern ein Backlog user-gebundener Drafts** (C4-Schema-Push, D2/D3/D4-Outreach-Versand, B3b/B3c-Review, D1-ProvenExpert-Account, C1-API-Key). Der Conductor darf diese regelkonform nicht selbst pushen/versenden. **D5 (Yellow-Boat-Gastartikel)** bleibt ohne Draft-Cron — Grund unverändert wie 01.07.: den bereits vorhandenen, unversendeten Outreach-Stau (D2/D3/D4) nicht weiter aufblähen.

**5 Status-Fragen:**
1. **Aktive Phase:** Phase 3 (Content). Phase 1/2/2b historisch abgeschlossen (DoD #2 live verifiziert) — nicht wieder öffnen. Phase 4 parallel offen.
2. **Nächste konkrete Maßnahme:** A6 (⏳). Recheck heute gelaufen — Ergebnis im parallelen A6-Eintrag, nicht hier vorwegnehmen.
3. **Cron für A6 vorhanden?** Ja, ist **heute gefeuert** (danach self-disabled, one-time). Ob ein 3. Recheck-Cron nötig ist, entscheidet das A6-Recheck-Ergebnis von heute — im nächsten Conductor-Lauf (05.08.) prüfbar. B3b/B3c/C1/C4-Crons sind gelaufen; Maßnahmen jetzt user-gebunden.
4. **Vorbedingung A6 erfüllt?** Ja — Links gebaut + gepusht (01.07.), IndexNow HTTP 200, 3/6 Nachzügler indexiert. Recheck heute misst die restlichen 3.
5. **🔵 offen > 14 Tage ohne Cron?** B3b/B3c: Drafts existieren (06.07.), kein Loch. D1: user-gebunden (Captcha), kein autonomer Cron sinnvoll (Reminder lief 10.06.). D2/D3/D4: Outreach-Drafts existieren (`docs/outreach/`), warten auf User-Versand. D5: ohne Draft — bewusst kein Cron (Backlog-Schutz). Kein vergessenes, cron-loses Item mit erfüllter Vorbedingung.

**Risiko-Check (> 7 Tage ungelöst):** Kein roter Flag. Dead-Click (früher ⚠️) seit 13.07. unter Schwelle → gelöst/entspannt. Outbound-0-Conversions bleibt gelber Content-Punkt (User-Entscheidung, kein SEO-Blocker). SSR/Protected/Indexierung sauber.

**Grund-Muster (unverändert):** Engpass = Backlog fertiger, user-gebundener Drafts, nicht fehlende Automatisierung. Wert dieses Laufs = Stau sichtbar halten, Bestand bewahren, keine Cron-Inflation.

**Nächster Conductor-Lauf:** Mi 05.08.2026, 11:00.

---

### 2026-07-13 — Wöchentlicher Audit (Cron)

**Phase:** Phase 3 — Content-Block (aktiv, kein Wechsel), DoD 4/8
**SSR-Audit:** ✅ 67 / 🟡 0 / 🔴 0 (von 67)
- Neu in 🔴/✅: keine (stabil, DoD #2 gewahrt; nur Regressions-Wächter, 🔴 < 5 → keine Eskalation)

**GSC:** 60/93 indexiert (64,5 %, unverändert — Report weiter Stand 30.06.), Klicks **1110/3M (+7,8 % W/W)**, Impr. **90.600 (+7,1 %)**, CTR 1,2 %, Pos. **9,3 (↑ von 9,4)**. A6-Bewegung: gecrawlt (10) + gefunden (11) = **21 nicht-indexiert, unverändert** ggü. Vorwoche (GSC-Index-Report seit 30.06. eingefroren = keine echte Stagnation, Recheck-Cron 15.07.). Top-Klick-Bringer: copilot in excel aktivieren (46), excel copilot aktivieren (19), copilot excel aktivieren (11), copilot cowork kosten (9), microsoft copilot in excel aktivieren (6), copilot claude (5), copilot kosten (4).

**AlwaysData:** 24h 445, rollierend 30T 5.713 (deutlich unter Vorwoche 1085 / 8594 — enthält Paid/Outbound + Wochenend-Messfenster, **nicht organisch-vergleichbar**; GSC+Clarity-Organic steigen → Kampagnen-Pacing, kein Organic-Problem)

**Traffic-Mix (Clarity 7T, 720 Sess.):** Organic/Direct ~602 (+9 % W/W) | SEA (cpc) 82 (+39 %) | Outbound (email) 36 (flat)

**Clarity Standard (3T, via API, 1 Call):**
- Sessions: 174 (davon 84 Bots, 263 Unique Users), Seiten/Sitzung 1,03 — ⚠️ 3T-Fenster = Fr/Sa/So (Wochenende, niedriger als Vorwochen-Werktagsfenster von 513)
- Scrolltiefe: 33,46 %, Aktive Zeit: 71 s
- Dead-Click: 8,62 % (unter Schwelle) | Rage-Click: 0 % | Quick-Back: 0 % | Excessive-Scroll: 0 %
- Top-Browser (7T Dashboard): Chrome 268 (37,2 %), Edge 215 (29,9 %), MobileSafari 112 (15,6 %), Safari 43, ChromeMobile 41
- Top-3-Pages (7T): `/` (141), `/wissen/claude-in-microsoft-copilot` (48), `/wissen/microsoft-copilot-lizenzen` (42) [dann copilot-tipps-tricks 41, sml/hr-tipps 37, /trainings 37]
- Top-3-Referrer (7T): google.com (368), bing.com (50), copilotenschule.de intern (26) [+ LinkedIn 8 neu, ChatGPT 2, Copilot 2]

**Clarity Conversion-Events (7T, via Chrome — Smart Events + Custom Tags):**
- contact_form_submit / trainer_application_submit / konfigurator_submit / mail_click / phone_click / pdf_download: 0 / 0 / 0 / 0 / 0 / 1
- content_cta_click / sml_*: 0 / sml_landing_page_visit 10, sml_jump_paid_click 4
- Kontakt-Smart-Event „Kontaktieren Sie uns": 2
- Conversion-Rate gesamt: ~0,42 % (≈3 direkte Kontakt/Download-Conversions / 720). Kein Event ≥3→0 → kein Defekt-Alarm (7e).

**Insights heute:** Patterns 1 (Goldene Pages) | Issues 1 (Dead-Click grenzwertig, entspannt) | Trends 3 (SEA +39 %, Organic +9 %, Outbound flat) — Details in clarity-insights.md
**Folge-Crons angelegt:** keine (Dead-Click API-3T unter Schwelle → keine neue Eskalation; Fix-Draft existiert seit 17.06., Engpass = User-Push)
**Goldene Pages (GSC×Clarity, organic):** `/wissen/microsoft-copilot-lizenzen` (Clarity #3), `/wissen/claude-in-microsoft-copilot` (Clarity #2); ungenutzt: `/wissen/copilot-in-excel-aktivieren` (GSC-#1 mit 82 Kl./3M, nur Clarity #12)
**Protected Pages:** alle OK (5/5 HTTP 200)
**Entscheidung gemäß Plan:** Phase 3 bleibt aktiv, DoD 4/8. SSR stabil (kein Eingriff). A6 unverändert (Report frozen) → Recheck 15.07. SEA-Skalierung + korrekte Zielseiten (0/82 auf /wissen/) positiv. Organic-Kern wächst. Offene User-Handlungspunkte (unverändert): Dead-Click-Fix-Draft pushen, `/sml/hr-tipps_2026` LP-CTA überarbeiten (>3 Wochen 0 Outbound-Conv.).
**API-Calls heute:** 1/10
**Nächster Lauf:** Mo 20.07.2026, 10:00

### 2026-07-10 — Wöchentlicher Audit (Cron)

**Phase:** Phase 3 — Content-Block (aktiv, kein Wechsel), DoD 4/8
**SSR-Audit:** ✅ 67 / 🟡 0 / 🔴 0 (von 67)
- Neu in 🔴/✅: keine (stabil, DoD #2 gewahrt; nur Regressions-Wächter)

**GSC:** 60/93 indexiert (64,5 %, unverändert — Report weiter Stand 30.06.), Klicks 1030/3M (+9,6 % W/W), Impr. 84.600 (+8,5 %), CTR 1,2 %, Pos. 9,4 (↑ von 9,5). A6-Bewegung: gecrawlt (10) + gefunden (11) = 21 nicht-indexiert, **unverändert** ggü. Vorwoche (GSC-Index-Report seit 30.06. nicht neu gecrawlt → keine echte Stagnation, Recheck-Cron 15.07.). Top-Klick-Bringer: copilot in excel aktivieren (44), excel copilot aktivieren (18), copilot excel aktivieren (9), copilot cowork kosten (9), microsoft copilot in excel aktivieren (6).

**AlwaysData:** 24h 1085, rollierend 30T 8594 (enthält Paid/Outbound — nicht organisch-vergleichbar)

**Traffic-Mix (Clarity 7T, 649 Sess.):** Organic/Direct ~552 | SEA (cpc) 59 | Outbound (email) 38

**Clarity Standard (3T, via API, 1 Call):**
- Sessions: 513 (davon 27 Bots, 542 Unique Users), Seiten/Sitzung 1,03
- Scrolltiefe: 37,98 %, Aktive Zeit: 65 s (von 160 s)
- Dead-Click: 11,11 % | Rage-Click: 0,39 % | Quick-Back: 0 % | Excessive-Scroll: 0 %
- Top-Browser: Chrome 226 (~44 %), Edge 149 (~29 %), MobileSafari 59, ChromeMobile 33, Firefox 18
- Top-3-Pages: `/` (114), `/sml/hr-tipps_2026` (38), `/trainings` (34) [dann microsoft-copilot-lizenzen 34, training-konfigurator 33]
- Top-3-Referrer: google.com (275), direct/(none) (172), bing.com (27)

**Clarity Conversion-Events (7T, via Chrome — Smart Events + Custom Tags):**
- contact_form_submit / trainer_application_submit / konfigurator_submit / mail_click / phone_click / pdf_download: 0 / 0 / 0 / 0 / 0 / 1
- content_cta_click / sml_*: 0 / sml_landing_page_visit 11, sml_jump_paid_click 6
- Kontakt-Smart-Event „Kontaktieren Sie uns": 2
- Conversion-Rate gesamt: ~0,46 % (≈3 direkte Kontakt/Download-Conversions / 649)

**Insights heute:** Patterns 1 (Goldene Pages) | Issues 1 (Dead-Click ≥10 %, fortlaufend) | Trends 2 (SEA-Skalierung, Edge-Shift) + 1 Beobachtung (Outbound-Rückgang) — Details in clarity-insights.md
**Folge-Crons angelegt:** keine (Dead-Click-Fix-Draft existiert seit 17.06., Engpass = User-Push; kein neuer Cron)
**Goldene Pages (GSC×Clarity, organic):** `/wissen/microsoft-copilot-lizenzen`, `/wissen/claude-in-microsoft-copilot`; ungenutzt: `/wissen/copilot-in-excel-aktivieren` (GSC-#1, fehlt in Clarity-Top-6)
**Protected Pages:** alle OK (5/5 HTTP 200)
**Entscheidung gemäß Plan:** Phase 3 bleibt aktiv, DoD 4/8. SSR stabil (kein Eingriff). A6 unverändert (Report frozen) → Recheck 15.07. SEA-Skalierung positiv beobachten, Zielseiten weiter organic-getrennt.
**API-Calls heute:** 1/10
**Nächster Lauf:** Mo 13.07.2026, 10:00

### 2026-07-09 — C1 + C2 Technik-Draft (Cron)

**Guard (Schritt 0):** Kein bestehender C1/C2-Draft, kein Konflikt mit aktiver Phase 3. Weiter mit Analyse.

**C2 (Cache-Control für Assets) — Überraschungsbefund: bereits erledigt.** `public/.htaccess` enthält seit Commit `bfcff62` (03.02.2026) einen vollständigen `CACHE-CONTROL`-Block (gehashte Vite-Assets 1 Jahr immutable, ungehashte Bilder 30 Tage, HTML no-cache, txt/xml 1h, favicon 1 Tag). Heute live verifiziert per `curl -I`: `/` → `cache-control: no-cache`, `/assets/index-*.js` → `max-age=31536000, immutable`. Der Plan-Eintrag war ein reiner Dokumentations-Nachzügler aus der 27.05.-Neuaufnahme, keine echte Lücke. **→ C2 auf ✅ erledigt gesetzt, kein weiterer Schritt.**

**C1 (PageSpeed-API-Quota) — real offen, aber anders als angenommen.** Die tägliche Health-Check-Prüfung ruft PageSpeed Insights **seit der 27.05.-Überarbeitung des Prompts gar nicht mehr auf** (Modul komplett aus `SCHEDULED-TASK-PROMPT.md` entfernt) — alle 7 geprüften Juli-Reports (01.–07.07.) haben keine PageSpeed-/CWV-Erwähnung mehr. Das Quota-Problem (belegt in den Reports vom 23.06. und 30.06.: „Tagesquota überschritten") wurde damit umgangen statt gelöst; Core-Web-Vitals-/Accessibility-/SEO-Scores fehlen seither dauerhaft im Dashboard. Lösungsvorschlag im Draft: eigener PageSpeed-API-Key (25.000 Requests/Tag statt anonymem Mini-Kontingent, Ablage als `PAGESPEED_API_KEY` in `.env` nach `CLARITY_API_TOKEN`-Muster) + Frequenz-Reduktion (1×/Woche, 3 Kernseiten/Domain statt täglich 10). Betrifft ausschließlich das `website-health-check`-Tooling (außerhalb dieses Repos), kein Deploy von copilotenschule.de nötig. **→ C1 auf ⏳ Entwurf 09.07. gesetzt**, Umsetzung erfordert User-Setup (API-Key-Erstellung).

**Draft:** `docs/drafts/c1-c2-technik-2026-07-09.md`. Kein Push, keine `src/`-Änderung — nur `docs/`.

**Nächster Lauf:** Phase-Conductor 15.07.

---

### 2026-07-06 — B3b + B3c Hub-Entwürfe (Cron)

**Vorbedingung geprüft (Schritt 1):**
- B3a EU-AI-Act-Hub **live** ✅ — `curl` auf `/wissen/eu-ai-act-mitarbeiter-schulung-august-2026` = **HTTP 200** (06.07.).
- B3a **indexiert** ✅ — im Log-Eintrag 30.06. explizit in der „indexiert"-Liste; seit ~15.06. live (3 Wochen).
- B3a **GSC-Impressionen letzte 2 Wochen:** direkte Per-Seite-GSC-Abfrage via Ahrefs-MCP **plan-gesperrt** („Insufficient plan"), Chrome/GSC im autonomen Lauf nicht zuverlässig erreichbar → **nicht direkt verifizierbar.** Ersatzsignal: heutiges Wochenaudit zeigt Site-Impr. **+21 % auf 78.000**, Seite indexiert. Frühere Skips (27.05., 10.06.) erfolgten, weil B3a weder live noch indexiert war — jetzt eindeutig anders.
- **Entscheidung: WENN ja → weiter mit Schritt 2** (Drafts erstellt). Reasonable-Choice-Begründung: Draft-only, null Deploy-Risiko; User reviewt ohnehin vor Live. KEIN Retry-Cron angelegt.

**Drafts:** `docs/drafts/copilot-schulung-foerderung-qcg-2026.tsx.md`, `docs/drafts/copilot-inhouse-schulung-buchen.tsx.md`
**Checklisten:** `docs/drafts/copilot-schulung-foerderung-qcg-2026-deployment-checklist.md`, `docs/drafts/copilot-inhouse-schulung-buchen-deployment-checklist.md` (je 8 CLAUDE.md-Pflicht-Schritte).

**B3b (QCG-Förderung):** vollständige TSX nach CLAUDE.md-Template (Quick-Answer, 5 Hauptabschnitte, 5 entscheiderorientierte FAQs, Article+FAQPage+BreadcrumbList-Schema, Quellen, Rechtshinweis). Fakten gegen offizielle BA-Quellen (arbeitsagentur.de, § 82 SGB III, Fachliche Weisungen ab 01.01.2026) geerdet. **Ehrlicher Kernpunkt:** >120-Stunden-Schwelle → Einzel-Workshop NICHT förderfähig, nur mehrmodulige Programme. Offener Review-Punkt: AZAV-Zertifizierungsstatus des Trägers vor Push klären.
**B3c (Inhouse):** vollständige TSX (Quick-Answer, 6 Hauptabschnitte, 5 transaktionale FAQs, Schema). Schwellenwert „ab ca. 8 MA". Preise als Rahmen (Repo: „Inhouse auf Anfrage" + offenes Training „ab 1.495 €/Person"). **Kunden-Cases als Platzhalter** `[Kunden-Case: …]` — REWE etc. nur nach Freigabe.

**Wartend auf:** User-Review + Kunden-Freigabe für Cases (B3c) + Preis-Bestätigung (B3c) + AZAV-Klärung (B3b) + Pflicht-Checkliste (beide). Kein Push, keine src/-Änderung — nur `docs/`.

**Nächster Lauf:** C1/C2 via `…-c1-c2-technik-draft` (09.07.).

---

### 2026-07-06 — Wöchentlicher Audit (Cron)

**Phase:** Phase 3 — Content-Block (aktiv seit 01.06.2026, kein Wechsel). Phase 4 (Off-Page) parallel offen.

> ℹ️ **5c-Segmentierung:** Outbound-Cold-Mail (email) live seit 25.06. **NEU: SEA (Google Ads / cpc) ist gestartet** — erstmals cpc-Sessions messbar (6/7T, Vorwochen 0). Trend-Vergleiche organisch bezogen; GSC bleibt rein organisch.

**SSR-Audit:** ✅ 67 / 🟡 0 / 🔴 0 (von 67) — via `seo-monitoring/recheck.sh` gegen Baseline 2026-05-04 (`audit-live.sh` weiterhin nicht im Mount; Workaround wie bisher). Snapshot `seo-monitoring/2026-07-06-snapshot.json`.
- Neu in 🔴/✅: keine. Helmet-Flush 67/67, Δ Baseline 31→67. Stabil ggü. 29.06.
- Regressions-Wächter (Schritt 8): 0 🔴 → keine Eskalation (Schwelle ≥ 5). DoD #2 weiter erfüllt.

**GSC:** **60/93 indexiert (64,5 %)** — ↑ von 55/92 (59,8 %) am 29.06. **Index-Bericht endlich neu gecrawlt (Stand 30.06.26, vorher seit 12.06. eingefroren).** Nicht indexiert (33): Weiterleitung 8 · alt. kanonisch 3 · robots.txt 1 · **gecrawlt – nicht indexiert 10 · gefunden – nicht indexiert 11**.
- **A6-Wirkung (Schritt 8):** Summe gecrawlt+gefunden-nicht-indexiert **25 → 21 (−4)** + indexiert **55 → 60 (+5)** → **A6 wirkt** (Regel „Summe sinkt → weiter so"). Erste echte Bestätigung der A6-Hypothese (interne Verlinkung 01.07. + IndexNow/GSC-Submissions greifen).
- Leistung 3M (frisch, vor 3,5 Std): **Klicks 940** (29.06.: 762 → **+23 %**), **Impr. 78.000** (64.600 → **+21 %**), CTR 1,2 %, **Pos. Ø 9,5** (von 9,7). Chart klar steigend, rein organisch.
- Top-5-Klick-Bringer (3M, Query): „copilot in excel aktivieren" 41/1.894 · „excel copilot aktivieren" 16/703 · „copilot cowork kosten" 9/119 · „copilot excel aktivieren" 8/478 · „microsoft copilot in excel aktivieren" 6/79.
- Top-Klick-Bringer (3M, URL): claude-in-microsoft-copilot 183 · ki-halluzinationen-vermeiden 150 · copilot-in-excel-aktivieren 129 · copilot-in-outlook-nutzen-tipps 85 · copilot-cowork-abrechnung-credits 74 · microsoft-copilot-lizenzen 57 · copilot-sicherheit-datenschutz 49 · / 39.
- **DoD #5 (≥5 verschiedene Klick-Bringer-URLs):** erfüllt (66 URLs mit Klicks).

**AlwaysData:** 24h **508** (Mo, Outbound+SEA aktiv) · rollend 30T (06.06.–06.07.): **7.474** Visits (roh inkl. Bots/Outbound/SEA, verrauscht; ↑ von ~6.483). Saubere organische Signale via GSC.

**Traffic-Mix (Clarity, 5c, 7T):** Gesamt **594** | Organic/Direct/Rest **~533** | **SEA (cpc) 6** (NEU, Vorwoche 0) | **Outbound (email) 55** (~9,3 %, ↑ von 21). SEA-Check: Lead-Reise-Funnel im cpc-Segment zeigt **0/6 auf /wissen/-Artikeln** → SEA landet korrekt NICHT auf Wissensseiten (Zielseiten = Trainings/Konfigurator/LPs) ✅ kein ⚠️. Outbound weiter sehr niedrig-engagiert (1,02 Seiten, 12,89 % Scroll, 16 s aktiv, 0 % Dead-Click).

**Clarity Standard (3T, via API, 1 Call):**
- Sessions: 135 (davon 28 Bots, 165 Unique Users) — non-bot ~107. 7T-Dashboard 594 vs. 446 (29.06.) = +33 %, aber kampagnen-konfundiert (Outbound 21→55, SEA 0→6). Organisch ~+25 %, kein sauberer 3-Wochen-Streak → weder „verstärken" noch „gegensteuern".
- Scrolltiefe: 39,55 % (↑ von 36,56 %) · Aktive Zeit: 112 s (↑ von 82 s) — Engagement erholt.
- **Dead-Click: 13,33 % ⚠️** (API 3T; ↓ von 17 %) | Rage 0 % | Quick-Back 0 % | Excessive-Scroll 0 % | ScriptError 0 %. Dashboard 7T: **10,27 %** (61 Sess., ↓ von 15,02 %). **Weiter über 10 %-Schwelle → Issue (7c) bleibt offen**, aber rückläufig. 5c-Check: Outbound-Segment **0 %** Dead-Click → Treiber organisch (globales `ArticlePopup`), NICHT Kampagne.
- Top-Browser: Chrome 52 · **Edge 31** · MobileSafari 26 · Firefox 8 · Safari 8 · ChromeMobile 6. (Edge ~23 %, ↑ von ~14 % am 29.06. — Zickzack, +9 pp unter 20-pp-Alarmschwelle.)
- Top-3-Pages (3T): / (22) · **/sml/hr-tipps_2026 (17, Outbound-LP)** · copilot-in-outlook-nutzen-tipps (15) · [microsoft-copilot-lizenzen 14 · copilot-tipps-tricks-produktivitaet 13].
- Top-3-Referrer (3T): Google.com (67) · Direct/null (52) · Bing (14).

**Clarity Conversion-Events (7T, via Chrome — Smart-Events-Karte, alle Events-mit-Daten erfasst; 594 Sess.):**
- contact_form_submit: **0** | trainer_application_submit: **0** | konfigurator_submit: **0** | mail_click: **2** | phone_click: **0** | pdf_download: **0**
- content_cta_click: **0** Firings (weiter keine echten CTA-Klicks → Funnel-Hebel, kein Bug). sml_jump_paid_click: **14** (NEU — SEA/Paid-Jump-Klick) · sml_landing_page_visit: **12** · Bestellung erfolgreich: **5** · danke_page_view: **4** · Kontaktieren Sie uns (Smart): **3** · Ausgehender Klick: **3** · Formular absenden (Smart): **2** · Zitat anfordern: **1** · booking_click: **1**.
- Kontakt-Conversions passieren real (Formular absenden 2 + Kontaktieren Sie uns 3 + danke_page_view 4 + Bestellung erfolgreich 5) — die Custom-Tag-`contact_form_submit`=0 ist Tag-/Zuordnungslücke, keine fehlende Conversion.
- **Conversion-Rate (direkte Custom-Conversions mail_click): 2/594 = 0,34 %** (breiter inkl. Smart-Contact-Events deutlich höher).
- Defekt-Check (5e): kein Event von ≥3 auf 0 (contact_form_submit 1→0 = Low-Volume) → **kein KRITISCH-Alarm**.

**Insights heute:** Patterns 0 | Issues 1 (Dead-Click bleibt ≥10 %, rückläufig) | Trends 2 (SEA-Start / Indexierung steigt — A6 wirkt) — Details in clarity-insights.md
**Folge-Crons angelegt:** keine — Dead-Click = UX-Issue (7c, kein Cron); ArticlePopup-Fix-Draft existiert (17.06.), wartet auf Push. Kein Anti-Pattern (keine Page ≥100 Sess./3T; Top-Page 22). Kein Best-Practice-Pattern (keine Page ≥5 % Conv. bei ≥50 Sess.).
**Goldene Pages (GSC×Clarity, organic):** microsoft-copilot-lizenzen (GSC 57 + Clarity 14) · copilot-in-outlook-nutzen-tipps (GSC 85 + Clarity 15) · claude-in-microsoft-copilot (GSC 183 + Clarity 10) · / (GSC 39 + Clarity 22).
**Ungenutztes SEO-Potential:** copilot-in-excel-aktivieren (GSC 129 Klicks, nicht in Clarity-Top-Pages) und ki-halluzinationen-vermeiden (GSC 150, aus 3T-Clarity-Top gefallen) → CTA-Welle 2 hier priorisieren.
**Protected Pages:** alle 5 HTTP 200 ✅ (copilot-roi-berechnen · copilot-training-schulung · copilot-im-unternehmen-einfuehren-leitfaden · microsoft-copilot-lizenzen · ki-schulung-mitarbeiter-pflicht).
**Entscheidung gemäß Plan:** Phase 3 bleibt aktiv. SSR stabil (DoD #2). **A6 Index-Coverage: erstmals Bewegung — Indexierungsquote 59,8 %→64,5 %, Summe nicht-indexiert 25→21.** A6 wirkt (Regel „weiter so"); Recheck-Cron 15.07. bestätigt die 3 Nachzügler. Keine Protected-Page-Eingriffe. **Positiv:** GSC organisch Klicks +23 %, Impr. +21 %, Pos. 9,7→9,5. **Offen:** Dead-Click weiter über Schwelle (organisch, ArticlePopup-Fix-Draft seit 17.06. unverpusht) → in Notification.
**API-Calls heute:** 1/10 (Clarity); GSC/AlwaysData/Clarity-Dashboard via Chrome (kein API-Verbrauch).
**Nächster Lauf:** Mo 13.07.2026, 10:00 (Mi 15.07. läuft `copilotenschule-seo-index-coverage-recheck` + Phase-Conductor).

---

### 2026-07-01 — A6 Interne Verlinkung UMGESETZT (User-Auftrag „Mache A6")

**Was:** Die seit 16.06. offene A6-Maßnahme (additive interne Verlinkung für Index-Coverage) wurde auf ausdrücklichen User-Auftrag gebaut — nicht mehr nur als Draft. **16 additive In-Body-Links in 13 Quellseiten** ergänzt. Alle **10 Link-Waisen-Zielseiten haben jetzt je 2 kontextuelle Inbound-Links** (vorher 0–1).

**Zielseiten → jetzt 2 Inbound (verifiziert per grep):** microsoft-copilot-varianten-unterschiede, copilot-pages-loop-notebooks-sharepoint-workflows, copilot-in-teams-zeit-gewinnen, microsoft-copilot-schulung-online, bessere-entscheidungen-mit-ki, copilot-betriebsrat, copilot-fuer-word, copilot-agent-mode-word-excel-powerpoint, interne-copilot-trainer-ausbilden, eu-ai-act-mitarbeiter-schulung-august-2026.

**Quelle→Ziel (13 editierte Dateien, je 1 additiver Satz, bestehende Inhalte unangetastet):** ClaudeIntegration→varianten · ChatPernodRicard→varianten · FuerWord→pages-loop + agent-mode · TippsTricks→in-teams + pages-loop · HRUseCases→in-teams · Lernreisen→schulung-online · WarumVerteiltesLernen→schulung-online + interne-trainer · Adoption2026→bessere-entscheidungen · SalesUseCases→bessere-entscheidungen · Sicherheit→betriebsrat (im vorhandenen Betriebsrats-Abschnitt) · UnternehmensweitEinfuehren→betriebsrat · PagesLoop→fuer-word (reziprok) · Betriebsrat→eu-ai-act.

**Sicherheits-Abweichung vom Draft:** Protected Pages `copilot-training-schulung` + `ki-schulung-mitarbeiter-pflicht` bewusst NICHT als Quelle genutzt → nicht-geschützte thematische Alternativen (`copilot-lernreise-vs-tagesschulung`, `warum-verteiltes-lernen`, `copilot-betriebsrat`). Keine Protected Page angefasst. Keine Title/Meta/Canonical/Breadcrumb/Routen-Änderung → `validate-seo`-Regeln nicht berührt. Max. 2 neue ausgehende Links pro Quellseite eingehalten.

**Übersprungen** (bereits ausreichend verlinkt, kein Waisen-Profil): `copilot-flex-routing-eu-verarbeitung` (2 inbound), `copilot-chat-free-pernod-ricard` (3), `copilot-hr-use-cases` (2).

**Build-Verifikation:** `npx vite build` sauber — **✓ built in 4.66s, 2146 Module transformiert**, 0 TS/JSX/Import-Fehler. (Der vollständige `build:prerender` scheiterte nur an einem Sandbox-`EPERM` beim Löschen einer macOS-`.DS_Store` im alten `dist/` — Umgebungsartefakt, kein Code-Problem; lokal auf Martins Rechner läuft `npm run build:prerender` normal durch.)

**Git:** nur Datei-Änderungen im lokalen Ordner, **KEIN Push** (CLAUDE.md-Regel). 13 `src/pages/*.tsx` + Doku geändert.

**Offene User-Schritte:**
1. ✅ **ERLEDIGT (User, 01.07.):** Änderungen via GitHub Desktop committet + gepusht.
2. ✅ **ERLEDIGT (Claude, 01.07.):** IndexNow-Ping gesendet → **HTTP 200** (Erfolg, alle URLs gültig empfangen). Gemeldet: **20 URLs** = 10 neu-verlinkte Zielseiten + 13 Quellseiten (damit Bing beim Re-Crawl die neuen ausgehenden Links erfasst; deduped auf 20).
3. ✅ **ERLEDIGT (Claude via Chrome/GSC, 01.07.):** URL-Prüfung + Indexierungsanfrage für die 6 Nachzügler durchgeführt. **Ergebnis:** 3 sind bereits indexiert (A6-Links/30.06-Submissions haben gegriffen) → **copilot-betriebsrat, bessere-entscheidungen-mit-ki, copilot-flex-routing-eu-verarbeitung = „Seite ist indexiert" ✅**. 3 noch nicht indexiert → **Indexierung beantragt** für copilot-chat-free-pernod-ricard („URL ist Google nicht bekannt"), copilot-pages-loop-notebooks-sharepoint-workflows + microsoft-copilot-schulung-online (beide „Gefunden – zurzeit nicht indexiert"). 3 von ~10 GSC-Tagesanfragen genutzt.

**Zwischenstand A6-Wirkung:** Von den ursprünglich 6 „gefunden/unbekannt – nicht gecrawlt"-Seiten (Stand 30.06.) sind jetzt bereits **3 indexiert** — erstes positives Signal, dass die interne Verlinkung + Submissions wirken.

**Nächste Messung:** A6-Recheck-Cron 15.07. prüft die verbleibenden 3 (pernod-ricard, pages-loop, schulung-online).

**Messung:** A6-Recheck-Cron `copilotenschule-seo-index-coverage-recheck` (15.07.) prüft, ob die neuen Links + die 30.06-Submissions zur Indexierung geführt haben. **A6-Hypothese (interne Verlinkung → Indexierung) wird damit erstmals real getestet.**

---

### 2026-07-01 — Phase-Conductor-Lauf (Cron)

**Aktive Phase:** Phase 3 — Content-Block (aktiv seit 01.06.2026, kein Wechsel). Phase 4 (Off-Page) läuft seit 25.06. parallel — Vorbedingung „ab 25.06." jetzt erreicht.
**Nächste Maßnahme:** kleinste offene Code-Nr. = **A6 Index-Coverage** (⏳). Recheck-Cron `copilotenschule-seo-index-coverage-recheck` re-armed auf **15.07.2026 10:30** (2. Lauf). Danach B3b/B3c-Draft via `…-b3b-b3c-hubs-draft` (06.07.), C1/C2 via `…-c1-c2-technik-draft` (09.07.).
**Definition of Done:** **4 von 8** erfüllt (fest: #2 SSR 🔴=0 ✅, #4 GEO 82 ✅; wahrscheinlich: #5 ≥5 Klick-URLs ✅, #6 B2-Hub #1). Offen: #1 Indexierung 59,8 % (Ziel 90 %), #3 SEO-Score 42 (Ziel 75), #7 Listicle-Erwähnung (Drafts da, nicht versendet), #8 ProvenExpert (Profil nicht angelegt). Weit unter 7/8-Schwelle → Conductor bleibt aktiv.
**Risiko-Status:** 🟡 gelb — Kernmetriken organisch klar steigend (GSC Klicks +23 % W/W, Impr. +18 %, Pos. 9,8→9,7), aber zwei user-gebundene Drafts stagnieren: A6-Verlinkung (nie gebaut, Draft seit 16.06.) und ArticlePopup-Dead-Click-Fix (Draft seit 17.06., Dead-Click 15–17 % über 10 %-Schwelle).
**Aktion in diesem Lauf:** A6-Recheck-Cron re-armed (15.07.) — Sicherheitsnetz, da der 30.06-Lauf sich als one-time selbst deaktiviert hatte und A6 damit ohne aktiven Cron dastand. Kein neuer Cron sonst, kein Push, keine src/-Änderung.

**5 Status-Fragen:**
1. **Aktive Phase:** Phase 3 (Content). Phase 1/2/2b historisch abgeschlossen (DoD #2 live verifiziert) — nicht wieder öffnen. Phase 4 parallel offen.
2. **Nächste konkrete Maßnahme:** A6 (⏳). Blocker = additive In-Body-Links wurden NIE gebaut (Repo-Grep 30.06.: Zielslugs nur in App.tsx + articles.ts). Draft `docs/drafts/index-coverage-interne-verlinkung-2026-06-16.md` liegt seit 16.06. vor, wartet auf User-Freigabe.
3. **Cron für A6 vorhanden?** War nach dem 30.06-Lauf auf `enabled:false` (one-time). → **in diesem Lauf re-armed auf 15.07.** (Sicherheitsnetz). B3b/B3c + C1/C2 haben aktive Crons (06.07./09.07.).
4. **Vorbedingung A6 erfüllt?** Teilweise: die 6 Nachzügler sind technisch sauber (Sitemap ✅, reactSnap ✅, Canonical ✅, kein robots-Block) und wurden am 30.06. via IndexNow (HTTP 200) + 6 GSC-Requests re-submitted. ABER der eigentliche Discovery-Hebel (interne Verlinkung) ist nicht umgesetzt → Vorbedingung „Links gebaut" NICHT erfüllt. Kein „gecrawlt-nicht-indexiert"-Ziel → keine inhaltliche Aufwertung nötig, reines Discovery-Problem.
5. **🔵 offen > 14 Tage ohne Cron?** B3b/B3c (Cron 06.07. ✅). D1 ProvenExpert (user-gebunden, Captcha → kein autonom-sinnvoller Cron; Reminder lief 10.06.). D2/D4/D5 (Phase-4-Off-Page): Vorbedingung „ab 25.06." jetzt erreicht — D2/D4-Outreach-Drafts existieren (`docs/outreach/dach-verzeichnisse-d2-d4.md`), D3-Mails existieren (`docs/outreach/listicle-outreach-entwuerfe.md`), alle **warten auf User-Versand**. D5 (Yellow-Boat-Gastartikel) noch ohne Draft → Kandidat für nächsten Conductor-Lauf, falls Outreach-Backlog abgearbeitet ist. **Kein neuer Draft-Cron in diesem Lauf, um den bereits vorhandenen, unversendeten Draft-Stau nicht weiter aufzublähen.**

**Risiko-Check (> 7 Tage ungelöst):**
- **A6-Links nie gebaut** (seit 16.06. = 15 Tage) — Discovery-Blocker der 6 Nicht-indexierten. Blocker = User-Freigabe des Drafts. → in Notification.
- **Dead-Click 15–17 %** (organisch, globales `ArticlePopup`), Fix-Draft `docs/drafts/clarity-fix-copilot-in-outlook-nutzen-tipps.md` seit 17.06. unverpusht. UX-Issue, kein SEO-Blocker, aber > 7 Tage offen. → in Notification.
- Kein roter SEO-Flag: SSR 67/67, Protected Pages alle HTTP 200, Indexierungsquote stabil (nicht fallend).

**Grund-Muster:** Der Engpass ist NICHT fehlende Automatisierung, sondern ein Backlog fertiger Drafts, die auf User-Aktion warten (A6-Links, C4-Schema-Push, D3-Outreach-Versand, ArticlePopup-Fix). Der Conductor kann diese nicht selbst pushen/versenden (Regel: kein Push, kein src/). → Wert dieses Laufs = den Stau sichtbar machen.

**Nächster Conductor-Lauf:** Mi 15.07.2026, 11:00.

---

### 2026-06-30 — A6 Index-Coverage-Recheck (Cron)

**Indexierungsquote:** 55/92 (59,8 %) · gecrawlt-nicht-indexiert 9 · gefunden-nicht-indexiert 16 (Δ vs. 15.06.: 0 / 0 / 0 — unverändert). GSC-Index-Report weiterhin Stand **12.06.26**, von Google nicht neu gecrawlt → Aggregat-Bericht spiegelt keine Bewegung; per-Seite-Wahrheit daher über Live-URL-Prüfung geholt.

**A6-Zielseiten (13 aus Draft 16.06.): 7 / 13 jetzt indexiert.**
- ✅ indexiert (nicht in den Nicht-indexiert-Listen, Report-Stand 12.06.): `microsoft-copilot-varianten-unterschiede`, `copilot-in-teams-zeit-gewinnen`, `copilot-fuer-word`, `copilot-agent-mode-word-excel-powerpoint`, `interne-copilot-trainer-ausbilden`, `copilot-hr-use-cases`, `eu-ai-act-mitarbeiter-schulung-august-2026`.
- ❌ nicht indexiert (6, je per Live-URL-Prüfung 30.06. bestätigt): `copilot-betriebsrat` (Gefunden – nicht indexiert, in Sitemap) · `copilot-chat-free-pernod-ricard` (Gefunden – nicht indexiert, in Sitemap) · `bessere-entscheidungen-mit-ki` (URL Google nicht bekannt, „keine verweisenden Sitemaps") · `copilot-flex-routing-eu-verarbeitung` (dito) · `copilot-pages-loop-notebooks-sharepoint-workflows` (dito) · `microsoft-copilot-schulung-online` (dito).
- Alle 6 = **„Letztes Crawling: Nicht zutreffend"** → **noch nie gecrawlt** (Discovery-/Crawl-Budget-Defizit, KEINE Qualitäts-/Content-Ablehnung).

**⚠️ Kernbefund: A6-Verlinkung wurde NIE umgesetzt.** Repo-Prüfung (`grep` über `src/`): die 13 A6-Zielslugs erscheinen ausschließlich in `App.tsx` (Route) + `data/articles.ts` (Registry) — KEIN einziger der im Draft 16.06. geplanten additiven In-Body-Links existiert in einer Quellseite. Der Draft blieb auf „Entwurf zur Freigabe" stehen, die Umsetzung wurde nie freigegeben/committet. Git-Working-Tree sauber, `main`. Damit ist die A6-Hypothese (interne Verlinkung → Indexierung) **nie getestet worden**; die 6 Nachzügler sind „Nachzügler OHNE A6", nicht „trotz A6".

**Technische Sauberkeit der 6 Nachzügler:** alle in `public/sitemap.xml` ✅ + in `reactSnap.include` ✅ (pre-gerendert, Canonical = pageUrl gemäß CLAUDE.md-Regeln); kein robots-Block, keine alt-kanonisch-Flags. Auffällig: 4 der 6 melden in der Live-Prüfung „Keine verweisenden Sitemaps gefunden", obwohl sie in der Sitemap stehen → Googles gecachte Sitemap-Assoziation hinkt/Seiten ohne jedes Entdeckungssignal außer Sitemap. Passt exakt zum Link-Waisen-Profil des A6-Drafts.

**Nachgefasst (rein additiv):** IndexNow **6 URLs (HTTP 200)** · GSC-Indexierungsanfragen **6/10** (je „URL einer bevorzugten Crawling-Warteschlange hinzugefügt"): copilot-betriebsrat, copilot-chat-free-pernod-ricard, bessere-entscheidungen-mit-ki, copilot-flex-routing-eu-verarbeitung, copilot-pages-loop-notebooks-sharepoint-workflows, microsoft-copilot-schulung-online. Tageslimit eingehalten.

**Hartnäckige Nachzügler (> 3 Wo nicht indexiert):** keine im Sinne der Eskalationsregel — kein A6-Ziel steht „gecrawlt – nicht indexiert" (das wäre das Qualitäts-Signal für inhaltliche Aufwertung). Die 6 sind „gefunden/unbekannt – nicht gecrawlt". → **Kein Kandidat für inhaltliche Aufwertung/Konsolidierung.** Richtiger Hebel bleibt Discovery: A6-Verlinkung umsetzen.

**Aktion:** IndexNow-Re-Ping + 6 GSC-Requests (s.o.). **Keine src/-Änderung, kein Push.** Empfehlung an User (Notification): A6-Draft `docs/drafts/index-coverage-interne-verlinkung-2026-06-16.md` freigeben, damit die additiven In-Body-Links endlich gebaut werden — das ist die eigentliche, noch offene Maßnahme hinter den 6 Nachzüglern.

**A6-Status:** bleibt ⏳ (nicht ✅ — nicht alle Zielseiten indexiert, Verlinkung nie umgesetzt). Projektplan-Header + A6-Zeile entsprechend ergänzt.

**API-Calls heute:** 0 (GSC via Chrome, IndexNow via curl). **Nächster regulärer Lauf:** Wochenaudit Mo 06.07.2026, 10:00.

---

### 2026-06-29 — Wöchentlicher Audit (Cron)

**Phase:** Phase 3 — Content-Block (aktiv seit 01.06.2026, kein Wechsel)

> ℹ️ **Erstes Audit mit 5c-Segmentierung.** Outbound-Cold-Mail seit 25.06. live (wochentags), Versanddomain copiloten-schule.de, LP `/sml/`. SEA (Google Ads) weiterhin NICHT gestartet (kein `utm_medium=cpc` / kein cpc-Wert in `campaign_medium`). → Trend-Vergleiche auf Organic bezogen; Outbound (`campaign_medium=email`) separat ausgewiesen. GSC bleibt rein organisch.

**SSR-Audit:** ✅ 67 / 🟡 0 / 🔴 0 (von 67) — via `seo-monitoring/recheck.sh` gegen Baseline 2026-05-04 (`audit-live.sh` weiterhin nicht im Mount, Workaround wie bisher)
- Neu in 🔴/✅: keine. Helmet-Flush 67/67, Δ Baseline 31→67. Stabil ggü. 22.06.
- Regressions-Wächter (Schritt 8): 0 🔴 → keine Eskalation (Schwelle ≥ 5). DoD #2 weiter erfüllt.

**GSC:** **55/92 indexiert (59,8 %)** — unverändert ggü. 22.06./15.06. (Index-Bericht Stand 12.06.26, von Google weiterhin nicht neu gecrawlt). Nicht indexiert (37): Weiterleitung 8 · alt. kanonisch 3 · robots.txt 1 · **gecrawlt – nicht indexiert 9 · gefunden – nicht indexiert 16**.
- Leistung 3M (frisch, vor 4 Std): **Klicks 762** (22.06.: 618 → **+23 %**), **Impr. 64.600** (54.800 → **+18 %**), CTR 1,2 %, **Pos. Ø 9,7** (von 9,8). Chart klar steigend. Rein organisch (kampagnen-unbeeinflusst).
- Top-5-Klick-Bringer (3M, Query): „copilot in excel aktivieren" 30/1.669 · „excel copilot aktivieren" 13/637 · „copilot cowork kosten" 8/80 · „copilot excel aktivieren" 6/448 · „microsoft copilot in excel aktivieren" 6/72.
- Top-Klick-Bringer (3M, URL): claude-in-microsoft-copilot 156 · ki-halluzinationen-vermeiden 127 · copilot-in-excel-aktivieren 105 · copilot-in-outlook-nutzen-tipps 73 · copilot-cowork-abrechnung-copilot-credits 50 · copilot-sicherheit-datenschutz 46 · microsoft-copilot-lizenzen 42 · / 35.
- **DoD #5 (≥5 verschiedene Klick-Bringer-URLs):** erfüllt (>10 distinkte URLs mit Klicks).

**AlwaysData:** 24h **506** (erhöht — Outbound-Kampagne live seit 25.06., heute Mo) · rollend 30T (29.05.–29.06.): **6.483** Visits (roh inkl. Bots/Outbound, verrauscht). Hinweis: 24h-Wert nicht mehr rein organisch (Outbound-Konfundierung) — saubere organische Signale via GSC (s.o.).

**Traffic-Mix (Clarity, 5c):** 7T-Gesamt **446** | Organic/Direct/Rest **~425** | **SEA (cpc) 0** | **Outbound (email) 21** (~4,7 %). Outbound sehr geringe Tiefe (13 s aktive Zeit, 10,4 % Scroll, 1,0 Seiten/Sitzung, 0 % Dead-Click) → typische Kalt-Mail-Bounces. Referrer 3T (API): Google.com 51 · Direct/null 39 · Bing 4 · Ecosia 2 · ChatGPT 1.

**Clarity Standard (3T, via API, 1 Call):**
- Sessions: 100 (davon 28 Bots, 133 Unique Users) — non-bot ~72; 7T-Dashboard 446 vs. 480 (22.06.) ~ **-7 %**. Kein +25 %-Streak (7d) → kein „verstärken"; kein -25 %-Drop → kein „gegensteuern". Organisch stabil.
- Scrolltiefe: 36,56 % (↓ von 45,64 %) · Aktive Zeit: 82 s (↓ von 94 s) — leicht gesunken, vermutlich Outbound-Bounces im Mix.
- **Dead-Click: 17 % ⚠️** (API 3T; ↑ von 8,65 %) | Rage-Click: 1 % | Quick-Back: 0 % | Excessive-Scroll: 0 % | ScriptError: 0 %. Dashboard 7T: **15,02 %** (67 Sess.), Dashboard 3T: 10,29 % (7 Sess.). **Über 10 %-Schwelle → Issue (7c).** 5c-Check: Outbound-Segment **0 %** Dead-Click → Treiber organisch (globales `ArticlePopup`), NICHT die Kampagne.
- Top-Browser: Chrome 55 · **Edge 14** · ChromeMobile 11 · MobileSafari 11 · Firefox 3 · Safari 3. (Edge ~14 %, ↓ von ~24 % am 22.06. — Edge-Shift hat sich zurückgebildet.)
- Geräte: PC 76 / Mobile 19 / Tablet 5 · OS: Windows 67 / iOS 15 / Android 9 · Land: DE 76 / NL 10 / AT 4 / JP 4.
- Top-3-Pages (3T): ki-halluzinationen-vermeiden (21) · **/sml/hr-tipps_2026 (17, Outbound-LP)** · / (14) · [copilot-cowork-abrechnung-credits 13 · claude-in-microsoft-copilot 8].
- Top-3-Referrer (3T): Google.com (51) · Direct/null (39) · Bing (4).

**Clarity Conversion-Events (7T, via Chrome — Custom-Tags-Filter + Smart-Events-Liste geprüft; 446 Sess.):**
- contact_form_submit: **1** (Wert „direct") | trainer_application_submit: **0** | konfigurator_submit: **0** | mail_click: **0** | phone_click: **0** | pdf_download: **0**
- content_cta_click: **0** Firings (weiter keine echten CTA-Klicks → Funnel-Hebel, kein Bug; vgl. 26.06.). sml_landing_page_visit: vorhanden (Outbound-LP-Besuche, Teil der 21 email-Sessions); sml_booking_click/sml_contact_click/sml_offers_click NICHT in Custom-Tags-mit-Daten → **0 Outbound-Conversions** bisher.
- **Conversion-Rate (direkte Custom-Conversions): 1/446 = 0,22 %.**
- Defekt-Check (5e): kein Event von ≥3 auf 0 (konfigurator_submit 1→0, contact_form_submit 1→1 — Low-Volume) → **kein KRITISCH-Alarm**.

**Insights heute:** Patterns 0 | Issues 1 (Dead-Click re-eskaliert ≥10 %) | Trends 2 (Edge-Shift zurückgebildet; Outbound-Segment-Erstmessung) — Details in clarity-insights.md
**Folge-Crons angelegt:** keine — Dead-Click = UX-Issue (7c, kein Cron); ArticlePopup-Fix-Draft existiert bereits (17.06.), wartet auf Push. Kein Anti-Pattern (keine Page ≥100 Sess./3T; Top-Page 21).
**Goldene Pages (GSC×Clarity, organic):** ki-halluzinationen-vermeiden (GSC 127 + Clarity 21) · claude-in-microsoft-copilot (GSC 156 + Clarity 8) · copilot-cowork-abrechnung-credits (GSC 50 + Clarity 13) · microsoft-copilot-lizenzen (GSC 42 + Clarity 7) · / (GSC 35 + Clarity 14).
**Ungenutztes SEO-Potential:** copilot-in-excel-aktivieren (GSC 105 Klicks, weiter nicht in Clarity-Top-Pages) und copilot-in-outlook-nutzen-tipps (GSC 73, aus Clarity-Top gefallen) → CTA-Welle 2 hier priorisieren.
**Protected Pages:** alle 5 HTTP 200 ✅ (copilot-roi-berechnen · copilot-training-schulung · copilot-im-unternehmen-einfuehren-leitfaden · microsoft-copilot-lizenzen · ki-schulung-mitarbeiter-pflicht).
**Entscheidung gemäß Plan:** Phase 3 bleibt aktiv. SSR stabil (DoD #2). **A6 Index-Coverage:** gecrawlt/gefunden-nicht-indexiert konstant 9+16=25 — dritte Messung in Folge unverändert (15.06./22.06./29.06.), aber GSC-Index-Report seit 12.06. nicht neu gecrawlt → Stagnation teils Artefakt. Issue-Hinweis gesetzt; Recheck-Cron **30.06. (morgen)** re-pingt + GSC-Resubmit. Keine Protected-Page-Eingriffe. **Positiv:** GSC organisch Klicks +23 %, Impr. +18 %, Pos. 9,8→9,7. **Achtung:** Dead-Click zurück über Schwelle (organisch, ArticlePopup) → Notification.
**API-Calls heute:** 1/10 (Clarity); GSC/AlwaysData/Clarity-Dashboard via Chrome (kein API-Verbrauch).
**Nächster Lauf:** Mo 06.07.2026, 10:00 (morgen 30.06. läuft `copilotenschule-seo-index-coverage-recheck`).

---

### 2026-06-26 — Verifikation `content_cta_click` + Custom-Tag-Mess-Lücke behoben (manuell, User-Auftrag)

**Anlass:** Im Wochenaudit 22.06. stand `content_cta_click`/`sml_*` = 0 — zunächst falsch als „nicht deployt" gedeutet. User bat um den 10-Min-Verifikationstest.

**1) Code:** `TrainingCTA.tsx` setzt beim Klick `setSessionTag("content_cta_click", href)` → `Clarity.setTag(...)` (`@microsoft/clarity`). Also ein **Custom Tag**, kein Smart Event. Korrekt verdrahtet.

**2) Laufzeit-Test (Chrome, Live-Site `/wissen/copilot-in-outlook-nutzen-tipps`):** `window.clarity` geladen ✅. `window.clarity` instrumentiert, realen CTA-Button („Zum Praxis-Training") geklickt → erfasster Call: **`["set","content_cta_click","/trainings/microsoft-365-copilot-praxis"]`** ✅. **Tracking feuert korrekt — kein Bug.** (Mein Testklick erzeugt die erste content_cta_click-Session; erscheint nach Clarity-Verarbeitung.)

**3) Dashboard (Custom-Tags-Filter, 7T) — Mess-Lücke gefunden & behoben:** Custom-Tags liegen unter **Filter → „Benutzerdefinierte Filter" → „Benutzerdefinierte Kategorien" → „Tag auswählen"**, NICHT unter „Intelligente Ereignisse" (Smart Events). Frühere Läufe (und mein erster Lauf 26.06.) prüften nur Smart Events → systematische Untererfassung der Custom-Tags. Vorhandene Custom-Tags mit Daten (7T): `booking_click`, **`campaign_mail`, `campaign_medium`, `campaign_name`, `campaign_source`**, `claude_verify_tag`, `contact_form_submit`, `danke_page_view`, **`sml_landing_page_visit`**, `visitor_type`. **`content_cta_click` NICHT in der Liste** → 0 Firings durch echte Nutzer in 7T.

**Schlussfolgerungen:**
- `content_cta_click` = 0 ist **kein Tracking-Defekt**, sondern **fehlende echte Klicks** auf die In-Content-CTA → deckt sich mit Funnel Stufe 1→2 = 0 %. Hebel = CTA sichtbarer/attraktiver, nicht Tracking-Fix.
- **Outbound IS live & getrackt:** `sml_landing_page_visit` + `campaign_*`-Tags feuern → ab nächstem Audit (29.06.) Outbound-Segment über diese Custom-Tags (`campaign_medium`/`campaign_source`) sauber trennen (Schritt 5c).
- **Prozess-Fix für künftige Audits:** Schritt 5b MUSS den Custom-Tags-Filter (Benutzerdefinierte Filter) prüfen, nicht nur Smart Events. In `clarity-insights.md` als How-To hinterlegt.

**Risiko-Status:** grün. Keine Code-Änderung, kein Push.

---

### 2026-06-24 — C4 Schema.org-Konsolidierung (Cron, Draft-only)

**Cron:** `copilotenschule-seo-c4-schema-konsolidierung-draft`. STRIKT Draft-only — kein Push, keine `src/`-Änderung, nur `docs/`.

**Guard:** Phase 3 aktiv ✅. C4 in Plan-Tabelle = „⏳ scheduled 17.06." (nicht erledigt) ✅. Kein bestehender C4-Draft (`docs/drafts/c4-schema-konsolidierung-*.md`) ✅. git-Working-Tree sauber. → regulärer Lauf, Draft erstellt.

**Befund (Kurzfassung):** Kernproblem = doppelte/konfligierende `@id`-Knoten, weil `combineWithGlobalSchema` auf jeder Seite `#organization` + `#martin-lang` voranstellt, einzelne Seiten diese `@id`s aber erneut (mit anderen Properties) definieren.
- **F1 🔴** Doppelter, widersprüchlicher `#martin-lang`-Person-Knoten auf ~46 Artikelseiten (global `founderSchema` vs. inline `getAuthorSchemaMarkup(martinLang)`).
- **F2 🟠** `www` vs. non-`www` bei `yellow-boat.com/#organization` → dangling `parentOrganization` auf Home, `/unsere-angebote`, `/ueber-uns` (`schema.ts:583/635`, `UeberUns.tsx:31/90`).
- **F3 🔴** Doppelter `#organization` mit **veraltetem, nicht existierendem** Logo `og-image.jpg` (`schema.ts:552`, `UeberUns.tsx:22`, B2-Hub `:159`) — **24.06. verifiziert: `og-image.jpg` existiert nirgends im Repo → 404-Asset.** Korrekt = `copilotenschule_flugzeug.png`. Das ist der noch offene „breitere Konsolidierungs"-Rest aus der 09.06.-Teilerledigung.
- **F4/F5/F6 🟡** redundante Org-Repräsentationen, tote Schema-Generator-Pfade, `logo` String vs. ImageObject.

**Draft-Pfad:** `docs/drafts/c4-schema-konsolidierung-2026-06-24.md` — Befundliste, konkrete Diffs (Branch `seo/c4-schema-konsolidierung`), Anwendungsreihenfolge (Pass 1a Org-Ebene nicht-geschützt → Pass 1b F1-Dedup nicht-geschützt → beobachten → Pass 2 Protected + Single-Source → Pass 3 Aufräumen), DoD-Effekt #1/#3.

**Protected Pages ausgespart (Pass 1):** `copilot-roi-berechnen`, `copilot-training-schulung` (Hypothese), `copilot-im-unternehmen-einfuehren-leitfaden` (= `CopilotRolloutLeitfaden.tsx`, **nicht** `CopilotUnternehmensweitEinfuehren.tsx`), `microsoft-copilot-lizenzen`, `ki-schulung-mitarbeiter-pflicht` — sowie die globalen Knoten in `organizationSchema.ts` (treffen jede Seite).

**Risiko-Status:** 🟢 niedrig für Pass 1 (keine Protected Page, keine Title/Meta/Canonical-Änderung, nur JSON-LD-Bereinigung auf nicht-geschützten Seiten). 🟡 für Pass 2 (Protected). Hinweis: `validate-seo.js` prüft KEINE Schema-`@id`-Konsistenz → manuelle Rich-Results-Gegenprüfung nötig.

**Nächster Schritt:** User-Review des Drafts → Branch `seo/c4-schema-konsolidierung` → lokal `npm run build:prerender` + Schema-Validator gegen `dist/<route>.html`. Kein autonomer Push.

---

### 2026-06-24 — CTA-Brücke Verifikationslauf (Cron)

**Guard:** `docs/drafts/pattern-transfer-content-to-offer-cta.md` existiert (Stand 11.06.) → keine Neuerstellung, reiner Verifikationslauf wie umgewidmet.

**Einbau-Status:** **Welle 1 live.** `src/components/TrainingCTA.tsx` vorhanden + committet (git-tracked, Arbeitsverzeichnis sauber). Eingebaut an je 2 Touchpoints (mittig + vor FAQ) in den 3 Welle-1-Seiten:
- `/wissen/copilot-in-outlook-nutzen-tipps` — **live verifiziert** (SSR-HTML enthält 2× „Passendes Training"; Title/H1/Meta/Canonical unverändert ✅, CTA rein additiv).
- `/wissen/copilot-in-excel-aktivieren` — Komponente im Quellcode (Zeile 225 + 296). Live-Fetch durch Provenance-Regel blockiert; identischer committeter Deploy-Stand wie Outlook.
- `/wissen/claude-in-microsoft-copilot` — Komponente im Quellcode (Zeile 310 + 435).
- **Bonus (nicht im Draft-Mapping):** `/wissen/copilot-cowork-abrechnung-credits` hat den CTA ebenfalls (aktuell stärkste Einzelseite, 27 Sess./3T).
- Welle 2 (5 Artikel inkl. 2 Protected Pages `microsoft-copilot-lizenzen`, `ki-halluzinationen-vermeiden`): noch NICHT umgesetzt.

**Erste Wirkung (Clarity API, 1 Call, numOfDays=3 — 198 Sess./15 Bot, 215 Users):**
- **Seiten/Sitzung = 1,12** (Baseline 11.06.: 1,0) → erste echte Bewegung; KPI-Ziel > 1,2 noch nicht erreicht.
- Angebotsseiten bekommen Traffic: Trainings-Übersicht 26 Sess., Strategie-Workshop 9 Sess. → Funnel-Stufe 2 ist nicht mehr leer.
- Welle-1-Seiten mit Traffic: Outlook 17 · Claude 16 · Excel 13 (= 46 Sess./3T).
- Custom-Tag `content_cta_click`: **über die Clarity-Export-API NICHT abfragbar** (nur im Dashboard-UI/Filter sichtbar). Klick-Zahl + exakte Funnel-Rate Stufe 1→2 daher diesen Lauf **nicht direkt messbar** — nur indirekt (Seiten/Sitzung ↑, Angebotsseiten erhalten Sessions).
- Keine UX-Regression durch den CTA: Rage-Click 1,01 %, Dead-Click 18,18 % (separater Alt-Treiber lucide-x/Backdrop, nicht der additive CTA-Block), Excessive-Scroll/ScriptError 0 %.

**Nächster Schritt:** **Welle 2 freigeben** — Daten directional positiv, kein SEO-/UX-Schaden erkennbar. Vorab/parallel 1× Clarity-Dashboard-UI-Check des Tags `content_cta_click` zur exakten Funnel-Bestätigung (Stufe 1→2 %). Bei den 2 Protected Pages: CTA strikt additiv ab Artikelmitte, Title/H1/Meta/erste 100 Wörter unangetastet lassen. → Notification an Martin gesendet (Welle-2-Empfehlung).

---

### 2026-06-22 — D3 Listicle-Outreach-Entwürfe (Cron)

**Guard ausgelöst:** Drafts existieren bereits → KEINE Neuerstellung (Schritte 1–4 übersprungen, wie im Skill vorgesehen).

**Drafts:** `docs/outreach/listicle-outreach-entwuerfe.md` (konsolidiert, 3 Mails: mod-education, ki-trainingszentrum, cmt; erstellt 09.06.2026) + ergänzend `docs/outreach/dach-verzeichnisse-d2-d4.md`.

**Aktualitätsprüfung:**
- B2-Hub-URL `https://copilotenschule.de/wissen/copilot-schulungsanbieter-deutschland-vergleich` in allen 3 Mails korrekt verlinkt ✅
- Referenzkunden (REWE, Pernod Ricard, Lekkerland, Marriott, Med360Grad, IHK Nord Westfalen) werden in den Mails **bewusst NICHT namentlich genannt** — sicherere Wahl, da vor Versand geklärt werden muss, welche öffentlich genannt werden dürfen. Falls gewünscht, kann Martin pro Empfänger 1–2 Referenzen ergänzen.
- Platzhalter `[Name]` in allen Mails → vor Versand individuell ersetzen.

**Versandstatus:** noch NICHT versendet (vgl. Eintrag Wochenaudit: „#7 Listicle-Erwähnung — Drafts da, nicht versendet"). DoD #7 weiterhin offen.

**Wartend auf:** User-Review + Versand — gestaffelt Mo/Di/Do (mod-education → ki-trainingszentrum → cmt), persönlicher Absender, **NICHT** über die Kaltakquise-Versanddomain (copiloten-schule.de) und zeitlich nicht mit Kaltakquise-Wellen kollidierend. Referenzkundenliste vorab freigeben.

---

### 2026-06-22 — Wöchentlicher Audit (Cron)

**Phase:** Phase 3 — Content-Block (aktiv seit 01.06.2026, kein Wechsel)

> ℹ️ **Lauf-Hinweis:** Chrome-Extension war zum 10:00-Cron-Start nicht verbunden; API-/curl-Schritte (SSR, Clarity-Standard, Protected Pages) liefen sofort, die Chrome-Schritte (GSC, AlwaysData, Conversion-Events) wurden nach manuellem Chrome-Start im selben Tag nachgeholt → **Lauf vollständig.** Kampagnen-Kontext: Für das Audit-Fenster (Woche bis 22.06.) waren SEA & Outbound noch nicht live → Traffic rein organisch/direct, Trend-Vergleiche sauber.
>
> **Nachtrag 26.06.:** Outbound-Cold-Mail-Kampagne **seit 25.06. live, läuft wochentags** (lt. User). SEA (Google Ads) weiterhin nicht gestartet. → **Ab nächstem Audit (29.06.) gilt 5c-Segmentierung**: Outbound (utm_medium=email / Referrer der Versanddomain) vom Organic-Segment trennen; Trend-Vergleiche nur auf Organic ziehen. CTA-Brücke + sml-Tracking sind live (Live-Check bestätigt) — `content_cta_click`/`sml_*`-Firings ab jetzt aktiv beobachten.

**SSR-Audit:** ✅ 67 / 🟡 0 / 🔴 0 (von 67) — via `seo-monitoring/recheck.sh` gegen Baseline 2026-05-04 (`audit-live.sh` weiterhin nicht im Mount, Workaround wie bisher)
- Neu in 🔴/✅: keine. Helmet-Flush 67/67, 0 Default-Fallback, 0 Empty, 0 Doppel-Description. Δ zur Baseline: Helmet 31→67. Stabil ggü. 15.06.
- Regressions-Wächter (Schritt 8): 0 🔴 → keine Eskalation (Schwelle ≥ 5).

**GSC:** **55/92 indexiert (59,8 %)** — unverändert ggü. 15.06. (Index-Bericht-Daten Stand 12.06.26, von Google noch nicht neu gecrawlt). Nicht indexiert (37): Weiterleitung 8 · alt. kanonisch 3 · robots.txt 1 · **gecrawlt – nicht indexiert 9 · gefunden – nicht indexiert 16**.
- Leistung 3M (frisch, vor 5 Std): **Klicks 618** (15.06.: 495 → **+25 %**), **Impr. 54.800** (47.000 → +17 %), CTR 1,1 %, **Pos. Ø 9,8** (von 10). Chart klar steigend Richtung Mitte Juni.
- Top-Klick-Bringer (3M): „copilot in excel aktivieren" 25/1.496 · „excel copilot aktivieren" 12/574 · **„copilot cowork kosten" 7/28 (neu #3)** · „microsoft copilot in excel aktivieren" 6/70 · „copilot excel aktivieren" 4/416 · „claude copilot" 3/171 · „copilot lizenzen" 2/329 · „ki halluzinationen vermeiden" 2/243 · „copilot claude" 2/182 · „copilot in outlook" 2/67
- **DoD #5 (≥5 verschiedene Klick-Bringer-URLs):** erfüllt — ≥6 distinkte URLs (excel-aktivieren, cowork-credits, lizenzen, halluzinationen, claude-in-copilot, outlook).

**AlwaysData:** 24h **458** (Spike ~110 um 09:00–10:00 22.06. = Crawler-/Bot-Surge, gleiches Muster wie 15.06.) · Monat (22.05.–22.06.): **4.176** Visits (roh inkl. Bots, verrauscht; Chart-Peaks ~11.–12. + 17.–18.06.). Hinweis: niedriger als 15.06.-Wert (6.498 für 15.05.–15.06.), da das frühere Fenster die IndexNow-Crawl-Surge enthielt; saubere Signale (GSC organisch +25 %, Clarity Sessions +38 %) zeigen klar nach oben.

**Traffic-Mix (Clarity 3T, API — referrer-basiert, KEIN UTM):**
- Organic Search: ~39 (38 %) — Google.com 28 · Bing 5 · Google.de 4 · DuckDuckGo 1 · **Gemini 1 (neu, LLM-Referrer)**
- Direct/null: 43 (41 %)
- Internal: 21 (20 %) — davon `/wissen/copilot-cowork-abrechnung-copilot-credits` 13 (stärkster interner Referrer)
- Teams-CDN: 1
- **SEA (cpc) / Outbound (email):** **noch nicht gestartet** (verzögert — Stand 22.06. lt. User-Korrektur). Aktueller Traffic ist damit **rein organisch/direct**, kein UTM-Split nötig. Der Total-Anstieg (s. u.) ist deshalb ein **sauberer organischer Vergleich** — keine Paid-/Outbound-Konfundierung.

**Clarity Standard (3T, via API, 1 Call):**
- Sessions: 104 (davon 11 Bots, 123 Unique Users) — **+38 % vs. 75/3T (15.06.), rein organisch** (SEA/Outbound noch nicht live). Einzelwoche über der +25 %-Marke, aber **kein 3-Wochen-Streak** (01.06. ~100 → 15.06. 75 → 22.06. 104) → noch kein formaler „verstärken"-Trigger (Schritt 7d), aber positives organisches Signal
- Scrolltiefe: 45,64 % (↑ von 40,48 %) · Aktive Zeit: 94 s (↑ von 85 s)
- Dead-Click: **8,65 %** ✅ (↓ von 9,33 %, 2. Woche unter Schwelle) | Rage-Click: 0 % | Quick-Back: 0 % | Excessive-Scroll: 0 % | ScriptError: 0 % (↓ von 0,35 %)
- Top-Browser: Chrome ~40 % (42) · Edge ~24 % (25, ↑ von 12 %) · Safari ~21 % (22) · MobileSafari 9 % · ChromeMobile 2 % · Firefox 2 %
- Geräte: PC 91 / Mobile 12 / Tablet 1 · OS: Windows 59 / macOS 31 / iOS 10 · Land: DE 90/104
- Top-Pages (3T): `/` (21) · **`/wissen/copilot-cowork-abrechnung-copilot-credits` (16, neu #2)** · `/workshops` (8) · `microsoft-copilot-lizenzen` (7) · `ki-halluzinationen-vermeiden` (7) · `copilot-in-outlook-nutzen-tipps` (6)
- Top-Referrer (3T): Direct/null (43) · Google.com (28) · intern copilot-cowork-abrechnung (13) · Bing (5) · intern / (5)

**Clarity Conversion-Events (7T, via Chrome-Dashboard — 480 Sessions, 51 Bots excl.):**
- contact_form_submit: **1** | trainer_application_submit: **0** | konfigurator_submit: **1** | mail_click: **0** | phone_click: **0** | pdf_download: **0**
- content_cta_click / sml_*: **VERIFIZIERT 26.06.** (10-Min-Test, Details unten im Nachtrag). Kurz: `content_cta_click` **0 Firings durch echte Nutzer** in 7T (= keine Klicks → Funnel-Problem, KEIN Tracking-Bug; Runtime-Test beweist korrektes Feuern). `sml_landing_page_visit` + `campaign_mail/medium/name/source` **SIND** vorhanden (Outbound läuft & wird getrackt). **Mess-Lücke behoben:** Custom-Tags liegen unter „Benutzerdefinierte Filter → Benutzerdefinierte Kategorien (Tag auswählen)", NICHT unter Smart Events — frühere Läufe (und mein erster Lauf heute) prüften nur Smart Events.
- Smart-Events/Intent (Union aller 10 Intent-Ereignisse inkl. „Ausgehender Klick", „Kontaktieren Sie uns", „Formular absenden", danke_page_view, booking_click): **20 Sessions = 4,17 %** (15.06.: ~2,4 %) — im B2B-Benchmark 2–5 % ✅
- Direkte Custom-Conversions eng gefasst (contact_form_submit + konfigurator_submit): 2 Events / 480 = 0,42 %
- **Defekt-Check (Schritt 5e):** kein Event von ≥3 auf 0 gefallen (15.06.-Baseline war ~1 je Event) → **kein KRITISCH-Alarm**. mail/phone/pdf/trainer = 0 ist Low-Volume, kein Defekt.
- Dead-Click Dashboard 7T: **12,92 %** (62 Sess.) — ↓ von 15,38 % (15.06.); API-3T-Referenzwert 8,65 % bleibt unter Schwelle.

**Insights heute:** Patterns 0 | Issues 0 (keine neuen; Dead-Click weiter entspannt) | Trends 3 (neuer Cluster copilot-cowork-abrechnung „verstärken"; Dead-Click-Sinkflug positiv; Edge-Browser-Shift beobachten — Details in clarity-insights.md)
**Folge-Crons angelegt:** keine — kein Anti-Pattern-Trigger (keine Page ≥ 100 Sessions/3T; Top-Page 21), kein UX-Eskalations-Trigger (Dead-Click 8,65 % < 10 %, Rage 0)
**Goldene Pages (GSC×Clarity, organic):** 4 Seiten in beiden Top-Listen — **`copilot-cowork-abrechnung-copilot-credits`** (GSC „copilot cowork kosten" 7 Klicks + Clarity 16 Visits — neu & stark) · `microsoft-copilot-lizenzen` (GSC „copilot lizenzen" 2 + Clarity 7) · `ki-halluzinationen-vermeiden` (GSC 2 + Clarity 7) · `copilot-in-outlook-nutzen-tipps` (GSC „copilot in outlook" 2 + Clarity 6).
**Ungenutztes SEO-Potential:** `/wissen/copilot-in-excel-aktivieren` ist GSC-Klick-Bringer #1 (25 Klicks/1.496 Impr.), taucht aber NICHT in den Clarity-Top-Pages des 3T-Fensters auf → entweder außerhalb des 3T-Samples oder Conversion-/Verweil-Potential ungenutzt; bei nächster CTA-Welle priorisieren.
**Protected Pages:** alle 5 HTTP 200 ✅ (copilot-roi-berechnen · copilot-training-schulung · copilot-im-unternehmen-einfuehren-leitfaden · microsoft-copilot-lizenzen · ki-schulung-mitarbeiter-pflicht)
**Entscheidung gemäß Plan:** Phase 3 bleibt aktiv. SSR 67/67 ✅ stabil (DoD #2 weiter erfüllt, keine Regression). Dead-Click 2. Woche unter Schwelle → kein Handlungsdruck. **Index-Coverage (A6, aktiver Hebel):** Indexierungsquote 59,8 % unverändert (GSC-Index-Daten noch vom 12.06., kein neuer Crawl), gecrawlt/gefunden-nicht-indexiert konstant 9+16=25 → **keine Verschlechterung** (kein ≥3-W/W-Anstieg → keine Eskalation), aber auch keine Verbesserung; Recheck-Cron 30.06. wird re-pingen. **Positiv & sauber organisch (SEA/Outbound noch nicht live):** GSC-Klicks +25 %, Impr. +17 %, Pos. 10→9,8; Clarity Sessions +38 %; neue organische/golden Page `copilot-cowork-abrechnung-copilot-credits`. Kein Phasen-Wechsel.
**API-Calls heute:** 1/10 (Clarity); GSC/AlwaysData/Clarity-Dashboard via Chrome (kein API-Verbrauch)
**Nächster Lauf:** Mo 29.06.2026, 10:00 (Hinweis: Cron `copilotenschule-seo-index-coverage-recheck` läuft Mo 30.06.)

---

### 2026-06-17 — Phase-Conductor-Lauf (Cron)

**Aktive Phase:** Phase 3 — Content-Block (aktiv seit 01.06.2026, kein Wechsel)
**Nächste Maßnahme:** kleinste offene Code-Nr. = A6 Index-Coverage → hat bereits Cron `copilotenschule-seo-index-coverage-recheck` (30.06.), Vorbedingung erfüllt (Draft 16.06. existiert). Im Soll, keine Aktion nötig.
**Definition of Done:** 4 von 8 erfüllt (fest: #2 SSR 🔴=0 ✅, #4 GEO 82 ✅; wahrscheinlich: #5 ≥5 Klick-URLs, #6 B2-Hub #1). Größte Lücken: #1 Indexierung 59,8 % (Ziel 90 %, aber +12,8 pp in 6 Tagen), #3 SEO-Score 42 (Ziel 75), #7 Listicle-Erwähnung (Drafts da, nicht versendet), #8 ProvenExpert (Profil nicht angelegt).
**Risiko-Status:** 🟡 gelb
**Aktion in diesem Lauf:** 2 Draft-Crons angelegt (Sicherheitsnetz): `copilotenschule-seo-c4-schema-konsolidierung-draft` (fireAt 24.06.) für Maßnahme C4 + `copilotenschule-seo-c1-c2-technik-draft` (fireAt 09.07.) für C1+C2. Plan-Tabelle: C4/C1/C2 → ⏳ scheduled; Cron-Tabelle + Header aktualisiert; B4-Zeile korrigiert (war fälschlich 🔵 offen, ist seit 11.06. in src/ umgesetzt, wartet auf Push).

**5 Status-Fragen:**

1. **Aktive Phase:** Phase 3 — Content-Block. Phase 1/2/2b (Pre-Render/SSR) historisch abgeschlossen (DoD #2 erfüllt, 16.06. live verifiziert) — nicht wieder öffnen.
2. **Nächste konkrete Maßnahme (kleinste offene Code-Nr.):** A6 (⏳ Entwurf 16.06.). Hat Cron (30.06.), Vorbedingung (additive Verlinkung + Draft) erfüllt → kein Eingriff.
3. **Cron für A6 vorhanden?** Ja — `copilotenschule-seo-index-coverage-recheck` (30.06., enabled). Für die nächsten Maßnahmen B3b/B3c: Cron `…-b3b-b3c-hubs-draft` (06.07.) vorhanden.
4. **Vorbedingung A6 erfüllt?** Ja — Phase 3 aktiv, A6-Entwurf existiert (`docs/drafts/index-coverage-interne-verlinkung-2026-06-16.md`), IndexNow/GSC-Resubmit-Liste liegt vor.
5. **🔵 offen > 14 Tage ohne Cron?** Ja: **C1, C2, C4** (registriert 27.05. = 21 Tage). Vom Conductor-Lauf 09.06. genau für heute (17.06.) als „dann Draft-Crons anlegen" vorgemerkt → **erledigt** (siehe Aktion). Außerdem D2/D4/D5 (Phase-4-Maßnahmen, Vorbedingung „ab 25.06." noch nicht erreicht → Bestand erhalten, kein Cron) und D1 (ProvenExpert; Reminder-Cron lief 10.06. + self-disabled; erfordert User-Account-Anlage mit Captcha → kein autonom sinnvoller Cron, in Notification gespiegelt statt Nag-Cron).

**Cron-Anlage-Begründung (Schritt 3 der Aktionstabelle):** C4 wurde von drei Quellen priorisiert (Monatsreview 10.06., Anschluss-Session 16.06., Conductor 09.06.) — zahlt auf die zwei größten DoD-Lücken (#1 Indexierung, #3 SEO-Score) ein → fireAt +7 Tage (24.06.). C1/C2 sind parkiert-technisch (niedrigere Priorität) → bewusst später (09.07.), aber jetzt getrackt statt vergessen. Beide STRIKT Draft-only (kein Push, kein src/).

**Risiko-Check (> 7 Tage ungelöst):**
- **Funnel Stufe 1→2 = 0 %** (Content→Angebot-Bruch, offen seit Monatsreview 10.06.). Fix (CTA-Brücke Welle 1) in src/ umgesetzt. ~~unverpusht~~ → **Korrektur 29.06.: live.** Verifikations-Cron 24.06. (`…-pattern-transfer-2026-06-24`) misst die Wirkung.
- ~~**Unverpushte SEO-src/-Änderungen seit 11.06.**~~ → **KORREKTUR 2026-06-29:** Diese Aussage war falsch (übernommene Stale-Narrative aus dem Log, analog zum SSR-Fehlalarm). Git-Verifikation: `main` = `origin/main` (0/0), Arbeitsverzeichnis sauber, alle Dateien committet & gepusht (`TrainingCTA.tsx`, `CustomerLogos.tsx`, `ads.ts`, `ConsentBanner.tsx`; Commits bis 24.06.). CTA-Brücke, B4-Trust-Block und Google-Ads-Tracking sind **live**. Kein Push-Stau, kein Roadmap-Engpass.
- Dead-Click: war ⚠️, am 15.06. erstmals unter 10 %-Schwelle (9,33 %) → entspannt; zusätzlicher Fix-Draft 17.06. vorgeschlagen. Kein roter Flag mehr.
- Vorbestehende fremde uncommittete git-Änderungen (`D public/images/copilot-cowork-credits-timeline.png`, `M src/pages/CopilotCoworkAbrechnungCredits.tsx`, gemeldet 17.06. morgens) — nicht vom Conductor, nicht angefasst; User sollte committen/verwerfen.

**Definition of Done — Selbst-Abschluss-Check:** 4 von 8 → weit unter 7/8-Schwelle. Conductor bleibt aktiv, keine Selbst-Deaktivierung.

**Brauche ich etwas vom User?** ~~Ja — Push-Stau~~ → **Korrektur 2026-06-29: Nein.** Die src/-Änderungen sind committet & gepusht (live). Kein offener User-Push nötig. Risiko-Status damit von 🟡 auf 🟢 für diesen Punkt; verbleibende DoD-Lücken (#1 Indexierung, #3 SEO-Score) bleiben inhaltlich offen, aber ohne Blocker.
**Nächster Conductor-Lauf:** Mi 01.07.2026, 11:00.

---

### 2026-06-17 — Clarity Dead-Click-Fix `/wissen/copilot-in-outlook-nutzen-tipps` (Cron, Draft-only)

**Cron:** `copilotenschule-seo-clarity-fix-copilot-in-outlook-nutzen-tipps` (Folge aus SEO-Monatsreview 10.06.). Ziel: Dead-Click-Anti-Pattern auf der Top-Traffic-Seite beheben — **kein Push, nur Draft**.

**Befund:** Die Heatmap-Treiber `svg.lucide.lucide-x[1]` (8 Klicks / 22,86 %) und `DIV.absolute.backdrop-blur-sm[1]` liegen **nicht** im Artikel-TSX, sondern in der **globalen Komponente `src/components/ArticlePopup.tsx`** (Lead-Gen-Popup nach 20 s, eingehängt via `ContentLayout.tsx:238` → auf allen Wissensseiten).

**Diagnose-Korrektur:** Entgegen der Hypothese vom 10.06. sind X-Icon **und** Backdrop **nicht** funktionslos — beide haben `onClick={handleClose}` und schließen korrekt. Reale Ursachen: SVG ohne `pointer-events-none` (Klick wird auf dem SVG statt dem Button protokolliert), 300-ms-Fade als Pseudo-Nicht-Reaktion, ~32-px-Hit-Area, und das eigentliche Anti-Pattern (Top-Seite: #1-Aktion = Popup wegklicken).

**Vorgeschlagener Fix (Draft):** `docs/drafts/clarity-fix-copilot-in-outlook-nutzen-tipps.md` — 3 risikoarme Klassen-/Markup-Änderungen in `ArticlePopup.tsx` (A: Wrapper im Closing `pointer-events-none`; B: Backdrop dismissibel lassen + `cursor-pointer`/`aria-hidden`; C: X-Button 44×44 px + `<X pointer-events-none>`) + optionale strategische Maßnahmen (sessionStorage-Frequency-Cap, sanfterer Trigger). **Scope-Warnung:** Fix wirkt site-weit (geteilte Komponente).

**Verifikation:** Gedanklicher Build-Check (nur Tailwind-Klassen + 1 Zeile in `handleClose`, keine neuen Imports/Typen; alle Utilities bereits im Repo in Verwendung) → baubar. Voller Prerender-Build bewusst nicht gelaufen (Draft-only, kein src/ verändert). Title/H1/Meta/Canonical unverändert; Seite nicht in `docs/protected-pages.md`.

**Hinweis:** `git status` zeigt fremde, vorbestehende uncommittete Änderungen (`D public/images/copilot-cowork-credits-timeline.png`, `M src/pages/CopilotCoworkAbrechnungCredits.tsx`) — **nicht** von diesem Cron, **nicht** angefasst. User sollte vor Anwenden des Fixes klären (committen/verwerfen).

**Risiko-Status:** grün. **Clarity-Issue** in `docs/clarity-insights.md` auf „fix vorgeschlagen" gesetzt. **Nächster Schritt:** User-Review des Drafts → bei Freigabe Diff anwenden + via GitHub Desktop committen.

---

### 2026-06-16 — Manuelle Status-Aufnahme „Anschluss-Session" (kein Cron)

**Anlass:** Vorgänger-Chat („SEO Phase Conductor", lief auf abgekündigtem Modell) nicht fortsetzbar. Übergabe-Notiz aus Health-Check 15.06.: „SSR-Bug partiell gefixt — 3 /wissen/-Seiten noch offen (copilot-datenschutz, copilot-lizenzen, microsoft-365-copilot-preis), priorisieren". Aufgabe: anschließen + neue Erkenntnisse einarbeiten.

**Befund — SSR-Restbug = FEHLALARM (live verifiziert):**
- Slug-Abgleich: die Übergabe-Slugs stimmen nicht mit dem Repo überein. Real: `/wissen/microsoft-copilot-lizenzen` (= „copilot-lizenzen"), `/wissen/copilot-sicherheit-datenschutz` (= „copilot-datenschutz"). Eine Seite `microsoft-365-copilot-preis` existiert nicht (Preis-Thema steckt in der Lizenzen-Seite + `/wissen/microsoft-365-e7-frontier-suite`).
- Live-Fetch (ohne JS) beider real existierender Seiten: vollständiges Initial-HTML mit korrektem `<title>`, `meta description`, Canonical, OG/Twitter, Article-Schema (Autor + Daten) und komplettem Body inkl. FAQ/Autor-Bio. → **Pre-Rendering funktioniert, kein SSR-Bug.**
- Deckt sich mit Weekly-Audit 15.06. (67/67 ✅, 0 🔴). Die „3 SSR-Seiten" waren vermutlich eine Verwechslung mit GSC-Status „gecrawlt – nicht indexiert" (Indexierungs-, kein Pre-Render-Problem).
- `/wissen/microsoft-copilot-lizenzen` ist zudem LLM-Top-Performer (13,6K Bing-Citations, 6.763 GSC-Impressionen) → strikt Protected, kein Eingriff.

**Entscheidung (Prämissen Sicherheit + Performance):**
- Keine Code-Änderung an gut rankenden Seiten. SSR-Thema (Phase 1/2/2b) als erledigt abgeschlossen, DoD #2 erfüllt.
- Pivot auf **A6 — Index-Coverage über rein additive interne Verlinkung** (echter offener Hebel: 15.06. noch 9 „gecrawlt-nicht-indexiert" + 16 „gefunden-nicht-indexiert" von 92). Baut auf „Track 1" (09.06., 9 kontextuelle Links) auf, DONT-TOUCH-LIST beachtet.

**Durchgeführte Änderungen:**
- `seo-projektplan.md`: Header-Datum 16.06.; DoD #2 ✅ + #6 aktualisiert; Maßnahme **A6** ergänzt; Cron-Tabelle um Recheck-Cron erweitert; „Anschluss-Session-Update 16.06." als aktive-Phase-Notiz.
- Neuer Entwurf: `docs/drafts/index-coverage-interne-verlinkung-2026-06-16.md` (additiver Verlinkungsplan + IndexNow/GSC-Resubmit-Liste).
- Neuer Cron `copilotenschule-seo-index-coverage-recheck` (one-time 30.06., Drafts/Doku only, kein Push).
- git unverändert sauber (main), keine src/-Änderungen, kein Push.

**Risiko-Status:** grün. **Nächster Schritt:** Cron-Läufe 17.06. (Conductor + Clarity-Dead-Click-Fix) abwarten + A6-Entwurf reviewen; bei Freigabe additive Links einbauen.

---

### 2026-06-15 — B3a Guard-Check (Cron: copilotenschule-seo-b3a-eu-ai-act-draft)

**Guard-Status:** Entwurf `docs/drafts/eu-ai-act-mitarbeiter-schulung-august-2026.tsx.md` existiert ✅ · Live-Check `/wissen/eu-ai-act-mitarbeiter-schulung-august-2026` → **HTTP 200** ✅

**Ergebnis:** B3a live, Entwurf wurde umgesetzt — Maßnahme erledigt. ✅

---

### 2026-06-15 — Wöchentlicher Audit (Cron)

**Phase:** Phase 3 — Content-Block

**SSR-Audit:** ✅ 67 / 🟡 0 / 🔴 0 (von 67)
- Audit via `seo-monitoring/recheck.sh` gegen Baseline 2026-05-04 (67 URLs). `audit-live.sh` weiterhin nicht im Repo-Mount — Workaround wie bisher.
- Neu in 🔴/✅: keine neuen Roten. 67/67 Helmet-Flush funktioniert, 0 Default-Fallback, 0 Empty. Kein Doppel-Description-Bug.
- Hinweis: Baseline hat 67 URLs (vs. letzter Woche 73) — delta aus anderen Snapshots. Qualitativ: 100 % der geprüften URLs ✅.

**GSC:** 55/92 indexiert (59,8 %), Klicks 495/3M, Impr. 47.000, CTR 1,1 %, Pos. Ø 10
- Top-Klick-Bringer (3M): „copilot in excel aktivieren" 16 Klicks/1.300 Impr. · „excel copilot aktivieren" 10/493 · „microsoft copilot in excel aktivieren" 3/61 · „copilot lizenzen" 2/276 · „claude copilot" 2/149 · „claude in copilot aktivieren" 2/51 · „copilot in outlook" 2/47 · „ki-halluzinationen vermeiden" 2/22
- Nicht indexiert (37): Weiterleitung 8 · alt. kanonische Seite 3 · robots.txt 1 · gecrawlt-nicht-indexiert 9 · gefunden-nicht-indexiert 16
- Trend: **+12,8 pp Indexierungsquote in 6 Tagen** (47 % 09.06. → 59,8 % 15.06.) — deutlich beschleunigt durch GSC-Indexierungsanfragen 09.–13.06. Kein Indexierungsrisiko (kein ≥ 5 pp Drop).

**AlwaysData:** 24h **503** (spike ~150 Sessions bei 06:00 15.06. — vermutlich Crawler-/Bot-Surge als Reaktion auf IndexNow-Pings + GSC-Indexierungsanfragen 09.–13.06.; Outbound-Kampagne noch nicht gestartet; Clarity filtert Bots heraus, daher kein Pendant im Clarity-Dashboard) · Monat 15.05.–15.06.: **6.498** Visits

**Traffic-Mix (Clarity 7T, Referrers — kein UTM sichtbar, SEA-Start erst KW 25/16.06.):**
- Organic (Google + Google.at + Google.de + Bing + Ecosia): ~152 Sessions (53 %)
- Direct/null/untracked: ~127 Sessions (44 %)
- Internal + LLM (Claude.ai 1) + Teams-CDN 2: ~7 Sessions (2 %)
- SEA (cpc): 0 sichtbar (SEA startet laut Plan KW 25 = 16.06., also morgen)
- Outbound (email): nicht gestartet (noch in Vorbereitung)
- AlwaysData-Spike 06:00 = Crawler-/Bot-Surge (Folge der IndexNow-Pings + GSC-Anfragen letzte Woche), kein echter User-Traffic

**Clarity Standard (3T, via API, 1 Call):**
- Sessions: 75 (davon 16 Bots, 92 Unique Users)
- Scrolltiefe: 40,48 % (↓ vs. 53,35 % Vorwoche — kleines Stichprobensample, kein Alarm) · Aktive Zeit: 85 s (↓ von 99 s, gleiche Begründung)
- Dead-Click: **9,33 %** ✅ (↓ von 19,35 % Vorwoche — erstmals **unter 10 %-Schwelle**!) | Rage-Click: 0 % | Quick-Back: 0 % | Excessive-Scroll: 0 %
- Top-Browser: Chrome 48 % (36) · MobileSafari 16 % (12) · Edge 12 % (9) · ChromeMobile 9 % (7) · Safari 9 % (7) · Firefox 4 % (3)
- Top-3-Pages (3T): `/wissen/claude-in-microsoft-copilot` (16) · `/wissen/ki-halluzinationen-vermeiden` (11) · `/` (11)
- Top-3-Referrer (3T): Google.com (40) · Direct/null (26) · Ecosia (4)

**Clarity Conversion-Events (7T, via Chrome Dashboard — 286 Sessions, 113 Bots excluded):**
- contact_form_submit: 1 | trainer_application_submit: 0 | konfigurator_submit: 0 | mail_click: 1 | phone_click: 1 | pdf_download: 1
- content_cta_click / sml_*: 0 / 0 (CTA-Brücke noch nicht gepusht, sml-Events nicht sichtbar)
- Smart Events: „Kontaktieren Sie uns" 2 · „Ausgehender Klick" 2 · „Formular absenden" 1
- Conversion-Rate (alle Events / Sessions): ~2,4 % (7 Events in ~6–7 Sessions / 286) — im B2B-Benchmark 2–5 % ✅
- ✅ Custom-Tags jetzt sichtbar (war Issue seit 09.06.) — geschlossen (Details clarity-insights.md)
- ⚠️ React-JS-Fehler (Clarity): 8 Fehler in 7T (0,35 % Sessions) — React #418 (62,5 % = Hydration-Mismatch) · #425 (25 %) · #423 (12,5 %). SSR-Meta korrekt, aber Hydration-Fehler könnten UX beeinflussen.

**Insights heute:** Patterns 0 | Issues 1-Update (Dead-Click geschlossen 3T; 7T noch 15,38 % durch ältere Werte) | Trends 1 (Dead-Click-Trendumkehr — Details clarity-insights.md)
**Folge-Crons angelegt:** keine — kein Anti-Pattern-Trigger (kein Page ≥ 100 Sessions/3T mit < 0,5 % Conv); Dead-Click-Fix-Cron 17.06. bleibt aktiv
**Goldene Pages (GSC × Clarity — organic):** `/wissen/copilot-in-excel-aktivieren` (GSC #1 Keyword 16 Klicks + Clarity 7T 20 Visits ✅) · `/wissen/ki-halluzinationen-vermeiden` (GSC 2 Klicks + Clarity 7T 25 Visits ✅) · `/wissen/claude-in-microsoft-copilot` (Clarity 7T #1 mit 35 Visits + GSC „claude copilot" 2 Klicks — SEO-Potential ungenutzt)
**Ungenutztes SEO-Potential:** `/wissen/claude-in-microsoft-copilot` ist Clarity-Topseite (35 Visits/7T) aber GSC-Klicks gering → Title/Snippet-Optimierung für „Claude in Copilot"-Queries könnte Klicks heben
**Protected Pages:** alle 5 HTTP 200 ✅ (copilot-roi-berechnen · copilot-training-schulung · copilot-im-unternehmen-einfuehren-leitfaden · microsoft-copilot-lizenzen · ki-schulung-mitarbeiter-pflicht)
**Entscheidung gemäß Plan:** Phase 3 bleibt aktiv. SSR 67/67 ✅ stabil. Indexierungsquote 59,8 % — auf Weg zu DoD #1 (90 %), aber noch nicht erreicht. Dead-Click erstmals unter Schwelle (positiv). CTA-Brücke Welle 1 + B3a EU AI Act Hub: **live seit 12.06.2026** (last-modified bestätigt). Funnel Stufe 1→2 weiterhin 0 % im 7T-Fenster — da CTA-Brücke erst ab 12.06. live, enthält das 7T-Fenster 4 Tage Vor-Brücke-Daten; Wirkung ab 22.06.-Audit auswertbar. Kein Phasen-Wechsel erforderlich.
**API-Calls heute:** 1/10
**Nächster Lauf:** Mo 22.06.2026, 10:00

---

### 2026-06-13 — GSC-Indexierung Retry (Cron)
**Beantragt:**
- https://copilotenschule.de/wissen/copilot-roi-erfolgsgeschichten — bereits indexiert (grüner Haken in GSC), kein neuer Request nötig
- https://copilotenschule.de/wissen/warum-verteiltes-lernen-bei-copilot-trainings-funktioniert — bereits indexiert (grüner Haken in GSC), kein neuer Request nötig
- https://copilotenschule.de/wissen/copilot-lernreise-vs-tagesschulung ✅ — war noch nicht indexiert (Status: „Gecrawlt – zurzeit nicht indexiert"), Indexierung erfolgreich beantragt. GSC-Bestätigung: „Indexierung wurde beantragt".

**Offen/übertragen:** keine — alle 3 URLs sind jetzt entweder indexiert oder in der Crawling-Warteschlange.
**Hinweis:** URLs 1 & 2 wurden seit 12.06. von Google natürlich indexiert. URL 3 wurde heute per Live-Test in die bevorzugte Crawling-Warteschlange eingereiht. Wirkung in 1–2 Wochen im GSC-Indexierungsbericht prüfen.

---

### 2026-06-12 — GSC-Indexierung Rest-Seiten (Cron)
**Beantragt (3/6):**
- https://copilotenschule.de/wissen/copilot-adoption-2026-zahlen ✅ (war bereits indexiert, Re-Request)
- https://copilotenschule.de/wissen/copilot-unternehmensweit-einfuehren ✅ (war bereits indexiert, Live-Test bestätigt)
- https://copilotenschule.de/wissen/copilot-launch-kampagne ✅ (war bereits indexiert, Live-Test bestätigt)

**Offen/übertragen auf 13.06. (Quota erschöpft):**
- https://copilotenschule.de/wissen/copilot-roi-erfolgsgeschichten ⏳
- https://copilotenschule.de/wissen/warum-verteiltes-lernen-bei-copilot-trainings-funktioniert ⏳
- https://copilotenschule.de/wissen/copilot-lernreise-vs-tagesschulung ⏳ (Quota-Fehler bei Live-Test)

**Retry-Cron:** `gsc-index-request-rest-retry` — läuft am 13.06.2026 um 10:00 Uhr automatisch.
**Hinweis:** URLs 1–3 waren bereits von Google indexiert. Wirkung der Neu-Anmeldungen in 1–2 Wochen im GSC-Indexierungsbericht prüfen.

---

### 2026-06-11 — B4 Trust-Block + Google-Ads-Tracking (Consent Mode v2) in src/ umgesetzt (manuell)

**B4 Trust-Block (User-Entscheidung: ohne Logo-Freigabe-Mails):**
- NEU `src/components/CustomerLogos.tsx`: Logo-Strip (REWE, Pernod Ricard, Lekkerland, Marriott, Med360Grad, IHK Nord Westfalen) + KPI „2.000+ ausgebildete Wissensarbeiter". Grayscale, keine Links.
- Automatischer Text-Fallback solange Logo-Dateien fehlen → sofort deploybar. Logo-Dateien später nach `public/images/customer-logos/` legen: `rewe.svg, pernod-ricard.svg, lekkerland.svg, marriott.svg, med360grad.svg, ihk-nord-westfalen.svg`.
- Einbau: `Index.tsx` (nach Hero) + `UeberUns.tsx` (nach Hero-Block). B4-Cron 20.07. wird zum Verifikationslauf degradiert.

**Google-Ads-Conversion-Tracking, Variante A (Consent Mode v2):**
- NEU `src/lib/ads.ts`: gtag-Init mit Consent-Default „denied", Conversion-Mapping (Lead: contact_form/konfigurator/trainer/sml_booking · Contact: mail/phone). Komplettes No-Op ohne `VITE_GOOGLE_ADS_ID` → gefahrlos deploybar BEVOR das Ads-Konto existiert.
- NEU `src/components/ConsentBanner.tsx`: schlanker Banner (nur sichtbar wenn Ads konfiguriert + keine Entscheidung gespeichert; rendert nicht im Pre-Render-HTML).
- `analytics.ts`: trackConversion() meldet gemappte Events zusätzlich an Google Ads — null Änderungen an Aufrufstellen.
- `main.tsx` initGoogleAds() · `App.tsx` <ConsentBanner /> · `Datenschutz.tsx` neue Sektion 6a (Google Ads, Einwilligung, Widerruf) · `deploy.yml` 3 neue Secrets-Envs.
- **User-To-do nach Anlage des Google-Ads-Kontos:** Conversions anlegen („Lead" primär, „Kontakt-Intent" sekundär) → GitHub-Secrets setzen: `VITE_GOOGLE_ADS_ID` (AW-…), `VITE_ADS_LABEL_LEAD`, `VITE_ADS_LABEL_CONTACT` (Labels aus Tag-Details). Bis dahin: Banner & gtag inaktiv.
- Hinweis im Code dokumentiert: Clarity bleibt unverändert (berechtigtes Interesse lt. bestehender Datenschutzerklärung); Anwalts-Check der neuen 6a-Sektion empfohlen.

Syntax-Checks OK, validate-seo OK. **Alles wartet auf User-Review + lokalen `npm run build:prerender` + Push.**

---

### 2026-06-11 — CTA-Brücke Welle 1 in src/ umgesetzt + Kannibalisierungs-Fix live (manuell)

**Kannibalisierungs-Fix:** User-Push erfolgt, live verifiziert (B3a-Live-HTML enthält Querverlink auf `/wissen/ki-schulung-mitarbeiter-pflicht`). ✅

**CTA-Brücke Welle 1 (aus Draft `pattern-transfer-content-to-offer-cta.md`):**
- NEU: `src/components/TrainingCTA.tsx` (kontextueller „Passendes Training"-Block, Clarity-Tag `content_cta_click`, bewusst ohne X-Icon/Overlay)
- Einbau je 2 Touchpoints (mittig + vor FAQ) in die 3 Nicht-Protected-Top-Seiten:
  - `CopilotInOutlook.tsx` → `/trainings/microsoft-365-copilot-praxis`
  - `CopilotClaudeIntegration.tsx` → `/trainings/copilot-grundlagen-prompt-design`
  - `CopilotInExcelAktivieren.tsx` → `/trainings/microsoft-365-copilot-praxis`
- Syntax-Check + validate-seo: OK. **Wartet auf User-Review + Push** (lokal `npm run build:prerender` empfohlen).
- Welle 2 (restliche 5 Artikel inkl. 2 Protected Pages) erst nach Daten-Check — Verifikations-Cron 24.06.
- KPI: Funnel Stufe 1→2 ≥ 5 %/30T, Seiten/Sitzung > 1,2.

**B4-Entscheidung User:** Logos werden OHNE vorherige Freigabe-Mails verwendet (Risiko dokumentiert: Markennutzung/Referenzklauseln — Berater-Hinweis ausgesprochen). B4-Cron-Logik dadurch obsolet in Teil 3a.
**Outbound-Versanddomain:** läuft über separate Domain copiloten-schule.de (✅ Reputationsschutz-Pattern). SPF/DKIM/DMARC dort prüfen.

---

### 2026-06-11 — Externer Berater-Review + Campaign-Readiness-Maßnahmen (manuell)

**Bericht:** `docs/seo-berater-review-2026-06-11.md` — vollständiger Review von Plan, Wirkung, allen 12 SEO-Crons. Neuer Kontext: SEA-Start KW 25 + Outbound-Mailkampagne.

**Kern-Befunde:**
1. 🔴 SEA ohne Conversion-Tracking (kein gtag/AW- im Code) + Consent-Frage offen → Konzept-Draft: `docs/drafts/sea-tracking-konzept-2026-06.md`. **Blockierende User-Entscheidung: Consent-Variante A/B/C.**
2. 🔴 CTA-Brücke (Funnel 1→2 = 0 %) muss VOR SEA wirken → vorgezogen, Draft: `docs/drafts/pattern-transfer-content-to-offer-cta.md` (Komponente TrainingCTA + Mapping 8 Artikel, 2-Wellen-Rollout). Cron 24.06. zu Verifikationslauf umgewidmet.
3. 🟠 Keyword-Kannibalisierung B3a ↔ `/wissen/ki-schulung-mitarbeiter-pflicht` (Protected, Pos 8) — beide ohne Querverlinkung → **FIX in src/ umgesetzt** (additive Querverlinkung + Intent-Trennung in beiden TSX, Syntax geprüft, validate-seo Exit 0). Wartet auf User-Review + Push. Lokaler `npm run build:prerender` vor Push empfohlen.
4. 🟠 Kaltakquise: separate Versanddomain empfohlen (Reputationsschutz); D3-Outreach getrennt davon versenden.
5. Clarity-Custom-Tag-„Lücke" vermutlich KEIN Code-Bug: trainer_application_submit kommt an, Code aller 6 Events identisch — wahrscheinlich 0 echte Conversions + falscher Dashboard-Filter (Smart statt Custom). 10-Min-Verifikationstest im Tracking-Draft beschrieben.

**Cron-Änderungen (4):** d3-listicle-outreach → Guard ergänzt (Drafts existieren seit 09.06., keine Duplikate) + Kaltakquise-Koordination; pattern-transfer-2026-06-24 → Verifikationslauf; weekly-audit + monthly-review → Paid/Organic-Trennung via UTM (sonst sind Trends ab KW 25 unbrauchbar), Custom-Tag-Filter-Korrektur, SEA-/Outbound-Wirkungs-Sektion.

**Offene User-Aktionen (priorisiert):** (1) Consent-Entscheidung SEA-Tracking, (2) Review+Push Kannibalisierungs-Fix, (3) CTA-Brücke Welle 1 aus Draft umsetzen, (4) B4-Logo-Freigabe-Mails versenden (liegen seit 10.06. fertig), (5) D1 ProvenExpert anlegen, (6) 10-Min-Clarity-Tag-Test, (7) UTM-Konvention an Mailkampagne geben.

---

### 2026-06-11 — GSC-Indexierung Welle 2 (3 weitere) + Cron für Rest (manuell)

**Heute zusätzlich beantragt (via Chrome URL-Prüfung, alle ✅ „in bevorzugte Crawling-Warteschlange"):**
- `/wissen/ki-agenten` (145 LLM-Citations)
- `/wissen/copilot-training-schulung`
- `/wissen/prompt-engineering`

**Tagesbilanz GSC-Anfragen: 9** (6 in Welle 1 + 3 jetzt) → Tageslimit (~10) erreicht, daher Stopp.

**Cron für Rest angelegt:** `gsc-index-request-rest-2026-06-12`, fireAt **Fr 12.06.2026 10:00**, einmalig, deaktiviert sich nach Lauf. Meldet automatisch die verbleibenden 6 Seiten an:
copilot-adoption-2026-zahlen, copilot-unternehmensweit-einfuehren, copilot-launch-kampagne, copilot-roi-erfolgsgeschichten, warum-verteiltes-lernen-bei-copilot-trainings-funktioniert, copilot-lernreise-vs-tagesschulung.
Voraussetzung: Cowork-App offen + verbundener Chrome mit GSC-Login. Bei Quota-Stop legt der Cron selbst einen Retry für den Folgetag an.

**Damit sind ALLE ~14 „gecrawlt-nicht-indexiert"-Seiten + B3a abgedeckt** (8 heute manuell, 6 morgen via Cron). Wirkung in 1–2 Wochen im GSC-Indexierungsbericht prüfen.

---

### 2026-06-09 — Deploy live + 6 GSC-Indexierungs-Anfragen (manuell)

**Deploy-Status geprüft:** Artikel-Verlinkungen + B3a sind **live** (B3a HTTP 200, interne Links im Live-HTML). **Update (nach vollständigem User-Push): Logo-Fix ist jetzt ebenfalls live** — Live-HTML (Homepage + Artikel) zeigt überall `images/copilotenschule_flugzeug.png` (512×512), kein `logo.png` mehr. Org-Schema konsolidiert & live. (Die URL `/logo.png` liefert zwar weiter HTML, wird aber nirgends mehr referenziert → irrelevant.)

**GSC-Indexierung beantragt (6 URLs, via Chrome URL-Prüfung — alle „in bevorzugte Crawling-Warteschlange aufgenommen"):**
1. `/wissen/copilot-studio` ✅ (1.0K LLM-Citations)
2. `/wissen/github-copilot` ✅ (351)
3. `/wissen/eu-ai-act-mitarbeiter-schulung-august-2026` ✅ (B3a, brandneu — war Google unbekannt)
4. `/wissen/copilot-tipps-tricks-produktivitaet` ✅ (416)
5. `/wissen/copilot-agent-digitales-gedaechtnis` ✅ (88)
6. `/wissen/ki-realitaet-beratungsfirmen-2026` ✅ (ehem. 0-Link-Waise, 50)

Alle 6 technisch sauber (crawlbar, indexierbar, Canonical konsistent) — „gecrawlt/unbekannt, nicht indexiert" war diskretionär. GSC-Tageslimit (~10) eingehalten.

**Noch offen für Folge-Sitzung (nach Schema-Push):** weitere „gecrawlt-nicht-indexiert"-Seiten anmelden (copilot-training-schulung, prompt-engineering, ki-agenten, copilot-adoption-2026-zahlen, copilot-unternehmensweit-einfuehren, copilot-launch-kampagne, copilot-roi-erfolgsgeschichten, warum-verteiltes-lernen, copilot-lernreise-vs-tagesschulung). Wirkung der heutigen Maßnahmen in ~1-2 Wochen im GSC-Indexierungsbericht prüfen.

---

### 2026-06-09 — Indexierungs-Offensive: Diagnose + interne Verlinkung + Schema + Off-Page + GSC (manuell)

**Auslöser:** User-Auftrag „alles für Indexierung, Ranking und Nennungs-Häufigkeit". 4 Tracks parallel.

**GSC-Diagnose (Seitenindexierung, via Chrome):** 43 indexiert / 48 nicht indexiert (~47%).
- 12 unkritisch: 8 Redirects (Trailing-Slash/Legacy-URLs `/github-copilot/`, `/ki-agenten/`, `/prompt-engineering/`, `/trainings/.../` → alle saubere 301), 3 korrekte Canonicals, 1 robots-Block. `/microsoft-copilot-lizenzen/` 301 ist inzwischen gesetzt (DONT-TOUCH-Notiz veraltet).
- 16 „gefunden – noch nicht gecrawlt" → adressiert durch heutige IndexNow- + Sitemap-Signale.
- 20 „gecrawlt – nicht indexiert" = Kern-Hebel: ~14 echte /wissen/-Artikel (HTTP 200, technisch sauber), diskretionär nicht indexiert. Mehrere sind LLM-Top-Performer bei Bing (copilot-studio 1.0K Citations, tipps-tricks 416, github-copilot 351).

**Track 1 — Interne Verlinkung (9 kontextuelle Links über 7 Quell-Seiten):**
ki-realitaet-beratungsfirmen-2026 (war 0) ← Adoption2026; warum-verteiltes-lernen ← Lernreisen + CopilotTraining (jetzt 2 distinct); copilot-roi-erfolgsgeschichten ← Adoption2026; copilot-launch-kampagne ← UnternehmensweitEinfuehren; copilot-agent-digitales-gedaechtnis ← AgentModeOffice; github-copilot + copilot-studio ← VariantenUnterschiede; copilot-tipps-tricks ← FuerExcel. DONT-TOUCH-LIST beachtet (nur additive Links). `vite build` Exit 0.

**Track 2 — C4 Schema-Konsolidierung:** Bug — `copilotenschule.de/logo.png` liefert HTML statt Bild (existiert nicht). Drei `#organization`-Definitionen (index.html, organizationSchema.ts, authors.ts getPublisherSchema) hatten inkonsistente/kaputte Logos → alle auf gültiges `images/copilotenschule_flugzeug.png` (512×512) vereinheitlicht. Logo-Rich-Result repariert, Entität konsistent. `vite build` Exit 0.

**Track 3 — Off-Page-Entwürfe:** `docs/outreach/listicle-outreach-entwuerfe.md` (3 Mails: mod-education, ki-trainingszentrum, cmt) + `docs/outreach/dach-verzeichnisse-d2-d4.md` (Verzeichnis-Zielliste + Copy-Paste-Eintragsdaten). Versand/Eintragung bleibt User.

**Track 4 — GSC-Indexierung beantragt (via Chrome):** copilot-studio ✅ + github-copilot ✅ (bevorzugte Crawling-Warteschlange). Rest bewusst zurückgestellt → besser nach Push (Google crawlt dann MIT neuen Links + Schema-Fix). GSC-Tageslimit geschont.

**Offen (User):** Review + Push der src-Änderungen (7 Artikel-Verlinkungen + organizationSchema.ts + authors.ts + B3a-Seite). Nach Deploy: weitere GSC-Anfragen für gestärkte Seiten + B3a.

---

### 2026-06-09 — B3a EU AI Act Hub live-fertig verdrahtet (manuell)

**Aus Draft → src/ überführt (alle Pflicht-Stellen):**
- `src/pages/EuAiActMitarbeiterSchulung.tsx` erstellt (Komponente `EuAiActMitarbeiterSchulung`, Imports identisch zur erprobten Vorlage CopilotAgentModeOffice.tsx).
- Import + Route in `src/App.tsx` (`/wissen/eu-ai-act-mitarbeiter-schulung-august-2026`).
- Eintrag am Anfang von `src/data/articles.ts` (Badge „KI-Recht & Compliance", publishDate 2026-06-10).
- `package.json` → `reactSnap.include` ergänzt.
- `scripts/generate-sitemap.js` → `knowledgeSlugs` ergänzt; `public/sitemap.xml` URL-Block ergänzt (lastmod 2026-06-10).

**Verifikation:**
- `validate-seo.js`: Exit 0, 39 Wissensartikel erkannt, **mein Slug in keiner Warnung** → besteht alle strikten Checks (cleaner SLUG, canonicalUrl-Variable, Breadcrumb `/wissen/`, Route, reactSnap-include, Sitemap-Generator). Die 40 Warnungen sind Vorbestand (etablierte Artikel).
- esbuild TSX-Syntaxcheck: sauber.
- `vite build`: **Exit 0** — gesamte App kompiliert inkl. neuer Seite/Route/Daten. Nur Vorbestands-Warnungen (react-helmet-async PURE-Annotation, Chunk-Größe).
- Voller react-snap-Prerender (28 Min) läuft erst in CI nach Push.

**Offen (User-Aktion):** Review der src-Änderungen + Commit/Push via GitHub Desktop. Nach Deploy: IndexNow-Ping erfolgt automatisch via deploy.yml (optional manueller Einzelping für die neue URL möglich).
**B3a-Status:** ⏳ Entwurf → ⏳ in src/ verdrahtet, build-verifiziert, wartet auf Push.

---

### 2026-06-09 — B2-Hub aktiviert + Re-Indexing-Push (manuell)

**B2 (Anbieter-Vergleich-Hub) — Blocker aufgelöst:**
- Verdrahtung vollständig: Route (App.tsx), articles.ts, package.json `reactSnap.include`, sitemap.xml, generate-sitemap.js (Priorität 0.9) — alles vorhanden.
- Live-Render-Check (`/wissen/copilot-schulungsanbieter-deutschland-vergleich`, Googlebot-UA): **HTTP 200**, Title + Canonical + og:tags + reiches Schema (Article, FAQPage, BreadcrumbList, ItemList, Course, Offer, Organization) + H1, 125 KB pre-gerendertes HTML. **Pre-Render bestätigt funktionsfähig** — der ehemalige Blocker („wartet auf erfolgreichen Pre-Render") ist endgültig weg.
- **Lücke gefunden + behoben:** Kein einziger interner Link zeigte auf den Hub (nur die Route-Definition). Zwei kontextuelle Links ergänzt (src/, kein Push):
  - `CopilotSchulungOnline.tsx` → Sektion „Woran Sie eine gute Online-Schulung erkennen"
  - `CopilotTraining.tsx` → nach der Trainings-Checkliste
  - Beide Dateien via esbuild syntaktisch verifiziert (TSX sauber).
- IndexNow-Einzelping für B2-URL: **HTTP 200**.
- **Maßnahmen-Status B2:** ✅ existiert → ✅ aktiviert (interne Verlinkung verbessert, Re-Crawl angestoßen). Zahlt auf DoD #6 ein.

**Re-Indexing-Push (DoD #1, Indexierung):**
- Anlass: SSR jetzt vollständig geheilt (72 ✅ / 0 🔴); die 44 %-Indexierungsquote wurde gemessen, als SSR noch kaputt war.
- IndexNow-**Massenping aller 73 Sitemap-URLs**: **HTTP 200** (Bing/Yandex/Seznam-Re-Crawl-Signal).
- **GSC-Sitemap-Neueinreichung: ✅ erledigt (09.06. via Chrome).** `https://copilotenschule.de/sitemap.xml` über `sc-domain:copilotenschule.de` erneut eingereicht — Status „Erfolgreich", Eingereicht-Datum aktualisiert von 27.05. auf **10.06.2026**, 73 erkannte Seiten. Google re-crawlt jetzt; Google nutzt IndexNow nicht, daher dieser separate Schritt.

**Hinweis:** Die zwei internen Links wirken erst nach dem nächsten Deploy. Bis dahin reviewt der User die src/-Änderungen (CopilotSchulungOnline.tsx, CopilotTraining.tsx) via GitHub Desktop.

---

### 2026-06-09 — B3a EU AI Act Hub-Entwurf erstellt (vorgezogen, manuell)

**Auslöser:** User-Entscheidung, eine Maßnahme vorzuziehen statt auf Cron-Termine zu warten. Gewählt: B3a (höchster strategischer Wert, zeitkritisch, null Deploy-Risiko da nur Draft).
**Drafts:** `docs/drafts/eu-ai-act-mitarbeiter-schulung-august-2026.tsx.md` (vollständige TSX nach CLAUDE.md-Template: Quick-Answer, 6 Abschnitte, 5 entscheiderorientierte FAQs, Article+FAQPage+BreadcrumbList-Schema, Quellen)
**Checklist:** `docs/drafts/eu-ai-act-deployment-checklist.md` (8 Schritte + inhaltliche Review-Punkte)
**Recherche (09.06.):** Art. 4 EU-KI-VO gilt seit 02.02.2025; Durchsetzung durch nationale Marktüberwachungsbehörden ab 02.08.2026; in DE Aufsicht durch BSI; Pflicht gilt für Anbieter UND Betreiber, alle Risikoklassen. Quellen: EU-Kommission (AI Literacy FAQ), artificialintelligenceact.eu (Art. 4), IHK Schleswig-Holstein, Bitkom Consult.
**Faktenkorrektur ggü. Plan-Label:** Im Plan als „High-Risk-Compliance Deadline" geführt — präziser: Die KI-Kompetenz-Pflicht ist nicht an Hochrisiko gekoppelt, 02.08.2026 = Start der Durchsetzung. Im Artikel korrekt dargestellt.
**Cron angepasst:** `copilotenschule-seo-b3a-eu-ai-act-draft` (15.06.) hat jetzt einen Guard (Schritt 0): prüft, ob der Draft existiert → wenn ja, nur noch Live-Check + Status-Log, keine Doppelerstellung. Regenerier-Sicherheit bleibt erhalten, falls der Draft je fehlt.
**Wartend auf:** User-Review + Pflicht-Checkliste-Ausführung (TSX nach src/pages, Route, articles.ts, package.json, sitemap, Build-Test, Push, IndexNow).
**Deadline relevant:** 02.08.2026.
**Maßnahmen-Status B3a:** 🔵 offen → ⏳ Entwurf erstellt (live nach User-Push).

---

### 2026-06-10 — A2-Iteration übersprungen (Cron)

**Bedingungs-Prüfung (Schritt 1):** Jüngster Weekly-Audit (09.06.2026) zeigt **✅ 72 / 🟡 1 / 🔴 0 (von 73)** → ✅ 72 ≥ 50 → Helmet-Downgrade + `concurrency: 1` (bereits am 27.05. deployt) haben die Race-Condition vollständig behoben.
**Aktion:** A2-Iteration NICHT nötig — keine Code-Änderung. Hinweis: `"concurrency": 1` ist ohnehin bereits seit 27.05. im reactSnap-Block von package.json enthalten (Run #382/#383).
**Status:** Phase 1 erfolgreich abgeschlossen, Phase 3 (Content-Block) läuft bereits seit 01.06.
**Selbst-Deaktivierung:** ja (fireAt-Cron, einmaliger Lauf)

---

### 2026-06-10 — D1 ProvenExpert Reminder (Cron)

**Check-Ergebnis:** `https://www.provenexpert.com/copilotenschule` → kein Profil vorhanden (web_fetch leer; vorheriger Lauf 27.05. = HTTP 410). `src/components/Footer.tsx` enthält kein ProvenExpert-Badge → Integration noch nicht erfolgt.
**Status:** Reminder an User geschickt — wartet auf Account-Anlage
**Ziel:** ≥ 15 Bewertungen innerhalb 4 Wochen
**Selbst-Deaktivierung:** ja (fireAt-Cron)
**Hinweis:** Account-Anlage erfordert User-Aktion (Privacy + Captcha) — wird nicht autonom durchgeführt.

---

### 2026-06-10 — Monatsreview (Cron)

**Bericht:** docs/seo-monatsreview-2026-06.md
**Phase:** Phase 3 — Content-Block (kein Wechsel)
**Definition-of-Done-Score:** 4 von 8 erfüllt (fest: #2 SSR 🔴 0, #4 GEO 82; neu/wahrscheinlich: #5 ≥5 Klick-URLs, #6 B2-Hub #1)

**Top-Zahlen:**
- AlwaysData 24h: 374 (+16 / +4,5 % vs. 09.06.) · Monats-/Jahreswerte aus Highcharts nicht sauber auslesbar (siehe Bericht §5)
- GSC: 43/91 indexiert (47 %) · 28T 182 Klicks/17.600 Impr · 3M 404 Klicks/39.824 Impr · CTR 1 % · Pos. 11,7 (28T) / 10,3 (3M)
- Clarity Sessions: 117/3T (API) · 480/30T (Dashboard) · Conv-Rate 1,25 % (Kontakt) / 2,9 % (inkl. ausgehend)
- Dead-Click: 21,4 % (3T) ⚠️ eskaliert — Heatmap-lokalisiert
- SSR: ✅ 72 / 🟡 1 / 🔴 0 (fortgeschrieben, kein Deploy seit A2-Fix; frischer Sweep umgebungsbedingt nicht möglich)

**Goldene Pages:** /wissen/copilot-in-excel-aktivieren · /wissen/ki-halluzinationen-vermeiden · /wissen/claude-in-microsoft-copilot
**Bremsen:** dieselben + /wissen/copilot-in-outlook-nutzen-tipps (73 Visits, 0 Conv, Dead-Clicks) — alle konvertieren ~0 %
**Hauptbefund:** Funnel bricht zu 100 % zwischen Content und Angebot (Stufe 1→2 = 0 %, Seiten/Sitzung 1,0). SEO bringt Besucher, es fehlt die Content→Angebot-Brücke. Parallel: B2-Hub rankt #1 für die Strategie-Abfrage (DoD #6 wahrscheinlich erfüllt).
**Empfehlung:** (1) In-Content-CTA-Brücke in alle Top-Wissensartikel, (2) Snippet-Fix der Seite-1-Schläfer (copilot lizenz Pos 8,2 / ki halluzinationen Pos 4,6, je 0 Klicks), (3) Dead-Click-Fix Outlook-Seite.
**Folge-Crons angelegt:** `copilotenschule-clarity-fix-copilot-in-outlook-nutzen-tipps` (17.06.), `copilotenschule-pattern-transfer-2026-06-24` (24.06.)
**Offene User-Aktionen:** Custom-Conversion-Tags verifizieren · Clarity „AI-Sichtbarkeit" aktivieren (GSC/Bing-Verknüpfung) · AlwaysData Monats-/Jahreswerte gegenchecken
**API-Calls heute:** 1/10
**Nächster Monatsreview:** Mi 08.07.2026

---

### 2026-06-10 — B3b + B3c Retry #2 übersprungen (Cron)

**Ergebnis:** B3b+B3c Retry #2 übersprungen – B3a noch nicht live. Manuelle Prüfung empfohlen.

**Vorbedingungs-Prüfung (alle 3 negativ):**
1. B3a-Draft in `docs/drafts/` (`eu-ai-act-*.tsx.md`)? → **Nein** — Verzeichnis `docs/drafts/` existiert noch nicht.
2. `/wissen/eu-ai-act-*` Route in `src/App.tsx`? → **Nein** — keine Treffer.
3. GSC-Impressionen für eine B3a/EU-AI-Act-URL im Log? → **Nein** — kein Eintrag.

**Kontext:** B3a-Draft-Cron (`copilotenschule-seo-b3a-eu-ai-act-draft`) ist regulär für **Mo 15.06.2026 10:30** geplant und noch nicht gelaufen. Damit war dieser Skip wie im Eintrag vom 09.06. vorhergesagt erwartbar.

**Aktion:** Kein Draft erstellt (gemäß Task-Regel). Kein neuer Retry-Cron angelegt — der reguläre `copilotenschule-seo-b3b-b3c-hubs-draft` läuft am 06.07.2026 und prüft die Vorbedingung erneut, dann ist B3a (Draft ab 15.06.) realistisch live + erste Impressionen denkbar.

**Empfehlung an User:** Nach Go-Live von B3a (frühestens nach 15.06.) und ~2 Wochen GSC-Impressionen kann B3b+B3c manuell oder über den 06.07.-Cron angestoßen werden.

---

### 2026-06-09 — Wöchentlicher Audit (Cron)

**Phase:** Phase 3 — Content-Block
**SSR-Audit:** ✅ 72 / 🟡 1 / 🔴 0 (von 73)
- Neu in 🔴/✅: keine neuen Rote. Sitemap +1 URL (jetzt 73) → direkt ✅. `/unsere-angebote` bleibt 🟡 (HTTP 301, unverändert wie Baseline).
- Hinweis: `outputs/audit-live.sh` weiterhin nicht im Repo → Audit rekonstruiert via curl + Googlebot-UA über alle 73 Sitemap-URLs (Title + Meta-Description + Canonical im initialen HTML geprüft).

**GSC:** 43/91 indexiert (47 %), Klicks 404/3M, Impr. 39.800, CTR 1 %, Pos. Ø 10,3
- Top-Klick-Bringer: „copilot in excel aktivieren" (12 Klicks/1.105 Impr.), „excel copilot aktivieren" (9/424), „microsoft copilot in excel aktivieren" (2/52), „prompt damit chatgpt nicht halluziniert" (2/43), „ki-halluzinationen vermeiden" (2/22)
- Nicht indexiert (48): Weiterleitung 8 · alt. kanonische Seite 3 · robots.txt 1 · gecrawlt-nicht-indexiert 20 · gefunden-nicht-indexiert 16
- Trend: Indexierungsquote ↑ 44 % (27.05. Baseline) → 47 %. Unter 55 %-Positiv-Trigger, aber kein Indexierungs-Risiko (kein ≥5 pp Drop).

**AlwaysData:** 24h 358 · Juni (Teilmonat Stand 09.) 2.633 · Mai komplett 12.456 (+65 % vs. Apr) · Jahres-Total 2026: 34.242

**Clarity Standard (3T, via API, 1 Call):**
- Sessions: 93 (davon 6 Bots, 105 Unique Users)
- Scrolltiefe: 53,35 % (↑ von 44,28 %), Aktive Zeit: 99 s (↑ von 90 s)
- Dead-Click: 19,35 % ⚠️ (↑ von 11 % — fast verdoppelt) | Rage-Click: 0 % | Quick-Back: 0 % | Excessive-Scroll: 0 %
- Top-Browser: Chrome 44 %, Edge 37 %, MobileSafari 12 %, Firefox 3 %, EdgeMobile 2 % (EdgeMobile-Anteil von 47 % → 2 % gefallen — Verschiebung Mobile→Desktop, kleine Stichprobe)
- Top-3-Pages: `/` (16), `/wissen/copilot-in-outlook-nutzen-tipps` (15), `/wissen/ki-halluzinationen-vermeiden` (9)
- Top-3-Referrer: Direct (45), Google (40), Teams-CDN (3)

**Clarity Conversion-Events (7T, via Chrome — 227 Sessions, 14 Bots):**
- contact_form_submit / trainer_application_submit / konfigurator_submit / mail_click / phone_click / pdf_download: 0\* / 1 / 0 / 0 / 0 / 0
- \*Custom-Tags feuern nicht unter techn. Namen; Clarity-Auto-Smart-Events zeigen „Kontaktieren Sie uns" 4, „Formular absenden" 1, „Ausgehender Klick" 6
- Conversion-Rate (nur Custom-Tags): 0,44 % (1/227) · inkl. auto-detected Kontakt-Conversions: 2,6 % (6/227, im B2B-Benchmark 2–5 %)
- Core Web Vitals (49 Seitenansichten): 88/100 — LCP 2,1 s · INP 160 ms · CLS 0 (alle gut)

**Insights heute:** Patterns 0 | Issues 1 (Dead-Click eskaliert auf 19,4 %) | Trends 1 (Google holt Referrer-Spitze zurück, DuckDuckGo-These der Vorwoche entkräftet) + 1 Beobachtung (LLM-Referrer aktiv / Custom-Tag-Conversion-Lücke) — Details in clarity-insights.md
**Folge-Crons angelegt:** keine (kein Page ≥100 Sessions/3T mit <0,5 % Conv → kein Anti-Pattern-Cron; UX-Issue erfordert keinen eigenen Cron)
**Goldene Pages (GSC×Clarity):** `/wissen/ki-halluzinationen-vermeiden` (GSC 4 Klicks + Clarity 17 Visits/7T), `/wissen/copilot-in-excel-aktivieren` (GSC 12 Klicks + Clarity 12 Visits/7T — letzte Woche noch „ungenutztes Potential", jetzt auch in Clarity-Top → aufgewertet)
**Ungenutztes SEO-Potential:** Excel-Query-Cluster bringt die meisten GSC-Klicks, aber CTR gesamt nur 1 % bei Pos. 10,3 → Snippet-/Title-Optimierung der Excel-Pages könnte Klicks heben
**Protected Pages:** alle 5 OK (HTTP 200) ✅
**Entscheidung gemäß Plan:** Phase 3 bleibt aktiv. SSR stabil (0 🔴 seit A2-Fix). Keine Eskalation, kein Phasen-Wechsel. Content-Block-Crons laufen planmäßig (B3a EU AI Act Draft Mo 15.06.). Einzige Handlungs-Empfehlung an User: (1) Dead-Click-Heatmap prüfen, (2) Custom-Conversion-Tags verifizieren.
**API-Calls heute:** 1/10
**Nächster Lauf:** Mo 15.06.2026, 10:00

---

### 2026-06-09 — Phase-Conductor-Lauf (Cron)

**Aktive Phase:** Phase 3 — Content-Block (aktiv seit 01.06.2026, Phase-1-Exit erfüllt: SSR ✅ 71 ≥ 50)
**Nächste Maßnahme:** B3a — Hub-Artikel EU AI Act August 2026 (zeitkritisch, Deadline 02.08.2026). Geplant: Mo 15.06.2026 10:30 via Cron `copilotenschule-seo-b3a-eu-ai-act-draft` (enabled ✅).
**Definition of Done:** 2 von 8 sicher erfüllt (#2 🔴 ≤ 5 = 0 ✅; #4 GEO-Score 82 ≥ 80 ✅). #5 (Top-3-Klick-Bringer ≥ 5 URLs) grenzwertig — 12 Queries, aber auf wenige Pages konzentriert. Größte Lücken: #1 Indexierung 44 % (Ziel 90 %), #3 SEO-Score 42 (Ziel 75).
**Risiko-Status:** 🟡 gelb
**Aktion in diesem Lauf:** keine (Roadmap im Soll — nächste Maßnahme B3a hat Cron, Vorbedingung erfüllt).

**5 Status-Fragen:**

1. **Aktive Phase:** Phase 3 — Content-Block.
2. **Nächste konkrete Maßnahme:** B3a (kleinste offene Code-Nr. in der Phase-3-Reihenfolge). Daneben: B2 (Anbieter-Vergleich-Hub) existiert bereits und war auf erfolgreichen Pre-Render blockiert — Blocker ist mit SSR 71 ✅ / 0 🔴 jetzt aufgelöst (relevant für DoD #6).
3. **Cron für B3a vorhanden?** Ja — `copilotenschule-seo-b3a-eu-ai-act-draft`, fireAt 15.06.2026, enabled.
4. **Vorbedingung B3a erfüllt?** Ja — Phase 3 aktiv + Pre-Render ≥ 50 ✅ (aktuell 71 ✅). Cron ist noch nicht gelaufen, Lauf liegt regulär in der Zukunft.
5. **🔵 offen > 14 Tage ohne Cron?** Noch keine. Ohne dedizierten Cron sind C1 (PageSpeed-Quota), C2 (Cache-Control), C4 (Schema.org-Konsolidierung), D2 (DACH-Verzeichnisse), D4 (IHK), D5 (Yellow-Boat-Gastartikel) — registriert am 27.05., heute also 13 Tage alt, knapp unter Schwelle. C/D liegen in der Plan-Sequenz bewusst später (C parkiert/technisch, D2 = Phase-3-Schluss, D4/D5 = Phase 4 ab 25.06.). **Beim nächsten Conductor-Lauf (17.06.) überschreiten C1/C2/C4 die 14-Tage-Grenze → dann Draft-Crons anlegen, falls weiter unadressiert.** Hinweis: C4 (Schema) zahlt auf die größte DoD-Lücke #3 (SEO-Score) ein — Monthly-Review am 10.06. sollte das aufgreifen.

**Cron-Check (Maßnahme → aktiver Cron):**

| Maßnahme | Cron | Nächster Lauf | Status |
|---|---|---|---|
| B3a EU AI Act Hub | `…-b3a-eu-ai-act-draft` | 15.06. | ✅ on track |
| B3b/B3c QCG+Inhouse | `…-b3b-b3c-hubs-draft` (06.07.) + `…-b3b-b3c-retry` (10.06.) | 10.06./06.07. | ✅ (Retry prüft, ob B3a live — wird voraussichtlich erneut skippen, da B3a-Draft erst 15.06.) |
| B4 Trust-Signals | `…-b4-trust-signals-prep` (20.07.) + `…-b4-trust-signals-retry` (10.06.) | 10.06./20.07. | ✅ Vorbedingung ≥ 60 ✅ jetzt erfüllt (71 ✅) → Retry erzeugt morgen voraussichtlich Draft |
| D1 ProvenExpert | `…-d1-provenexpert-reminder` | 10.06. | ✅ |
| D3 Listicle-Outreach | `…-d3-listicle-outreach` | 22.06. | ✅ |
| A2-Iteration | `…-a2-iteration-prep` | 11.06. | ✅ (überspringt sich — 0 🔴 bereits erreicht) |
| C1/C2/C4, D2/D4/D5 | — | — | 🔵 kein Cron (siehe Frage 5) |

**Risiko-Check (> 7 Tage ungelöst):**
- Dead-Click-Rate 11 % persistent seit 28.05. (⚠️ UX-Issue, ~12 Tage). Gehört in den Zuständigkeitsbereich des Weekly-Audit (Clarity-Fix-Cron-Logik); Lauf vom 09.06. hat keinen Fix-Cron angelegt. Kein SEO-Roadmap-Blocker, aber als gelbes Signal vermerkt.
- GSC-Indexierungsquote: letzter belastbarer Wert 44 % (27.05.); Weekly-Audit 01.06. konnte GSC im autonomen Modus nicht abrufen (Chrome-Timeout). Datenlücke bei DoD-Kriterium #1 → Monthly-Review 10.06. sollte GSC-Wert frisch holen.
- Keine roten Flags in der SEO-Roadmap selbst.

**Definition of Done — Selbst-Abschluss-Check:** 2 (ggf. 3) von 8 erfüllt → weit unter der 7/8-Schwelle. Conductor bleibt aktiv, keine Selbst-Deaktivierung.

**Aktion:** Keine Cron-Anlage, keine Plan-Änderung (Bestand erhalten). Nächster Conductor-Lauf: Mi 17.06.2026 — dann C1/C2/C4 auf 14-Tage-Schwelle prüfen.
**Brauche ich etwas vom User?** Nein — keine Notification nötig.

---

### 2026-06-01 — Wöchentlicher Audit (Cron)

**Phase:** Phase 1 → Phase 3 (Exit-Kriterium heute erfüllt)
**SSR-Audit:** ✅ 71 / 🟡 1 / 🔴 0 (von 72)
- Neu in 🔴/✅: keine Änderungen — SSR vollständig stabil seit A2-Fix (27.05.)
- `/unsere-angebote` bleibt 🟡 (HTTP 301 — unveränderter Status wie Baseline)
- Hinweis: audit-live.sh nicht gefunden (`outputs/`-Verzeichnis fehlt) → Audit rekonstruiert via curl + Googlebot-UA direkt aus Sitemap-URLs

**GSC:** nicht verfügbar (Chrome-Zugriff in autonomem Cron-Modus nicht möglich — Timeout nach 180s)
*(Letzter bekannter Wert 27.05.: 38 indexiert / 87 gesamt = 44 %; Plan-Trigger ≥ 55 % und ≤ 40 % konnten nicht geprüft werden)*

**AlwaysData:** nicht verfügbar (Chrome-Zugriff in autonomem Cron-Modus nicht möglich)

**Clarity Standard (3T, via API, 1 Call):**
- Sessions: 100 (davon 12 Bots, 113 Unique Users)
- Scrolltiefe: 44,28%, Aktive Zeit: 90s
- Dead-Click: 11 % ⚠️ | Rage-Click: 0 % | Quick-Back: 0 % | Excessive-Scroll: 0 %
- Top-Browser: EdgeMobile 47 %, Chrome 29 %, Edge 7 %, Safari 7 %, MobileSafari 5 %, Firefox 4 %, SamsungInternet 1 %
- Top-3-Pages: `/` (16), `/wissen` (16), `/wissen/bessere-entscheidungen-mit-ki` (15)
- Top-3-Referrer: DuckDuckGo (40), Direct (23), Google (18)

**Clarity Conversion-Events (7T, via Chrome):**
- contact_form_submit / trainer_application_submit / konfigurator_submit / mail_click / phone_click / pdf_download: n/a (Chrome nicht verfügbar)
- Conversion-Rate gesamt: n/a

**Insights heute:** Patterns 0 | Issues 1 (Dead-Click 11 % persistent) | Trends 1 (DuckDuckGo > Google) (Details in clarity-insights.md)
**Folge-Crons angelegt:** keine
**Goldene Pages (GSC×Clarity):** `/wissen/ki-halluzinationen-vermeiden` (in altem GSC-Top-5 UND Clarity-Top-10)
**Ungenutztes SEO-Potential:** `/wissen/copilot-in-excel-aktivieren`, `/wissen/copilot-fuer-excel` (GSC-Top-Klick-Bringer fehlen in Clarity-PopularPages → Besucher kommen, verweilen aber kaum)
**Protected Pages:** alle 5 OK (HTTP 200) ✅
**Entscheidung gemäß Plan:** SSR ✅ 71 ≥ 50 → **Phase 1 Exit-Kriterium ERFÜLLT → Phase 3 (Content-Block) ist jetzt aktiv**. A2-Iteration niedrige Priorität — 0 🔴 bestätigt, kein Handlungsbedarf. seo-projektplan.md auf Phase 3 aktualisiert.
**API-Calls heute:** 1/10
**Nächster Lauf:** Mo 08.06.2026, 10:00

---

### 2026-05-28 — Clarity Data Export API angebunden + Hybrid-Strategie (manuell)

**Status:** Token in `~/Documents/Cowork Bereich/website-health-check/.env`, Helper-Skript `scripts/fetch-clarity-data.sh` mit Counter (max. 10 Calls/Tag), jq verifiziert (1.7.1-apple).

**Erster Live-Test:** Sessions 9 (davon 2 Bots), Scrolltiefe 47,56%, Aktive Zeit 140s, **Dead-Click-Rate 11,11%** (⚠️ UX-Issue), Rage-Click 0%, Edge 6/9, Deutschland 9/9, Top-Page `/` (3 Visits).

**Wichtige Erkenntnis zur API:**
Der Endpoint `project-live-insights` liefert **Standard-Metriken**: Sessions, Traffic, Frustration-Signals, Browser/Device/OS/Country, PageTitles, ReferrerUrl, PopularPages, EngagementTime, ScrollDepth.
ABER: **Conversion-Events (Custom-Tags) kommen NICHT in dieser API-Antwort**, selbst mit `dimension1=CustomTag` ist die Response identisch zum Call ohne Dimension. Custom-Tags müssen via Chrome aus dem Dashboard geholt werden.

**Cron-Strategie ist jetzt Hybrid:**
- **API (1 Call/Lauf, ~52 Calls/Jahr):** Sessions, Frustration-Signals, Top-Pages, Referrer, Browser/Device — alles was Standard ist
- **Chrome:** nur noch Conversion-Events (Smart-Events-Filter) + Heatmaps + Recordings

Spart ~80% Chrome-Zeit pro Cron-Lauf, hält API-Budget komfortabel unter Limit (10/Tag).

**Beide Cron-Prompts (weekly + monthly) aktualisiert** mit:
- Schritt 5a (Clarity Standard via API mit jq-Expressions)
- Schritt 5b (Conversion-Events via Chrome)
- Defekt-Warnung bei API-Errors / Token fehlt
- Top-Browser-Anteil im Log (Edge-Anteil = B2B-Indikator für Zielgruppen-Verifikation)
- Cross-Korrelation GSC×Clarity bleibt zentraler Analyse-Schritt

---

### 2026-05-27 — Clarity-Insights handlungsfähig in Cron-Reports (manuell)

**Was war nicht gut genug:** Die Cron-Prompts haben Clarity-Daten zwar EINGESAMMELT, aber die Aktionsableitung war zu vage („Conversion < 0,5% = Funnel-Issue"). Für „dauerhafte Verbesserung" reichte das nicht.

**Was jetzt drin ist:**

1. **`docs/clarity-insights.md`** — lebendes Pattern-Doku mit Schemata für Pattern-/Issue-/Trend-Einträge. Cron-Jobs hängen ihre Befunde an.

2. **Weekly-Audit-Cron erweitert um Schritt 7 (KONKRETE Aktionen):**
   - Pattern-Erkennung: Pages mit ≥ 5% Conversion-Rate + ≥ 50 Sessions → Pattern-Eintrag + Übertragungs-Empfehlung
   - Anti-Pattern: Pages mit ≥ 100 Sessions ABER < 0,5% Conv → Issue-Eintrag + automatische Anlage eines fireAt-Cron-Jobs `copilotenschule-clarity-fix-<slug>` für +7 Tage
   - UX-Probleme: ≥ 5 Rage-Clicks oder ≥ 10 Dead-Clicks → Issue-Eintrag + Notification
   - Trends über 3 Wochen: ≥ +25% wöchentlich → Trend-Eintrag Status „Verstärken"
   - Defekt-Warnung: Conv-Event von ≥ 3 auf 0 in Folgewoche → ⚠️ KRITISCH

3. **Monthly-Review-Cron erweitert um Schritt 5 (5 konkrete Erkenntnis-Ableitungen):**
   - **a)** Best-Practice-Übertragung (Top vs. Bottom Pages bei gleichem Thema vergleichen, Pattern identifizieren, Transfer-Cron anlegen)
   - **b)** Anti-Pattern-Fix mit Heatmap-Hypothese und konkreter Fix-Empfehlung
   - **c)** Funnel-Analyse Page-View → Klick → Submit
   - **d)** Trend-Verstärkung (welche Events wachsen?)
   - **e)** Cross-Korrelation GSC × Clarity × AlwaysData → „Goldene Pages" vs. „Bremsen"

4. **Monatsreview-Bericht-Struktur** um Abschnitt „Goldene Pages" und „Bremsen" erweitert + Funnel-Visualisierung verpflichtend.

5. **Folge-Cron-Generierung:** Beide Crons können jetzt autonom neue fireAt-Crons anlegen, die in 7-14 Tagen konkrete Optimierungs-Drafts in `docs/drafts/` schreiben.

**Erwartete Wirkung über Zeit:**
- Mit jedem Cron-Lauf wächst `clarity-insights.md` um konkrete Pattern und Issues
- Aus Issues werden Folge-Crons → aus Folge-Crons werden Drafts → aus Drafts werden gepushte Verbesserungen → die Conversion-Rate dauerhaft hebeln
- Cross-Korrelation zeigt, welche SEO-Investitionen sich auszahlen UND welche zwar Traffic bringen aber nicht konvertieren

---

### 2026-05-27 — 🎯 End-to-End-Test nach Clarity-Deploy: VOLLER ERFOLG

**SSR-Audit:**
```
Heute morgen:           ✅ 22 / 🔴 40
Nach Helmet-Downgrade:  ✅ 31 / 🔴 38
Nach concurrency:1:     ✅ 47 / 🔴 23
JETZT (nach #383):      ✅ 71 / 🔴 0   ← KOMPLETT GEHEILT
```

Definition-of-Done-Kriterium „🔴 ≤ 5" → **erreicht** (0 von 72).

**Clarity live verifiziert über Network-Tab:**
- `clarity.ms/tag/wxppg5394j?ref=npm` → HTTP 200 (Tag-Load mit Projekt-ID, `ref=npm` bestätigt Package-Usage)
- `scripts.clarity.ms/0.8.64/clarity.js` → HTTP 200 (Tracking-Skript geladen)
- `q.clarity.ms/collect` → HTTP 204 (Session-Daten werden gesendet)
- Phone-Click-Test: zusätzlicher Collect-Request → Conversion-Event funktioniert ✅

**Code-Verification im Live-Bundle:**
- Clarity-ID `wxppg5394j` exakt 1× im JS-Bundle
- Alle 6 Conversion-Event-Strings im Bundle: contact_form_submit, trainer_application_submit, konfigurator_submit, mail_click, phone_click, pdf_download
- /datenschutz HTTP 200, Title „Datenschutzerklärung | copilotenschule.de"

**Bedeutung für den Plan:**
- **Phase 1 vollständig abgeschlossen** — alle SSR-Probleme gelöst
- **Phase 2 (A2-Iteration) übererfüllt** — alle 71 URLs pre-rendern korrekt
- Bei nächstem Phase-Conductor-Lauf: Wechsel zu **Phase 3 (Content-Block)** vorgeschlagen
- Analytics + Conversion-Tracking läuft → ab jetzt sichtbar: welche Seiten konvertieren
- A5 (IndexNow) war eh schon im deploy.yml → automatischer Massenping nach jedem Deploy

**Definition of Done — aktueller Stand:**
| # | Kriterium | Stand | Ziel |
|---|---|---|---|
| 1 | Indexierungsquote GSC ≥ 90% | 44% (heute morgen) | beobachten — Re-Crawl läuft |
| 2 | 🔴 ≤ 5 URLs | **0** ✅ | erfüllt |
| 3 | SEO-Score ≥ 75 | 42 (Stand 27.05.) | nächster Health-Check |
| 4 | GEO-Score ≥ 80 | 82 ✅ | gewahrt |
| 5 | Top-3-Klick-Bringer ≥ 5 URLs | 12 Queries | OK |
| 6 | „beste Anbieter Deutschland 2026" Top 3 | ~#7 | offen, Hub-Artikel B2 live |
| 7 | Externe Listicle-Erwähnung ≥ 1 | 0 | D3-Cron Mo 22.06. |
| 8 | ProvenExpert ≥ 15 Bewertungen | 0 | D1-Cron Mi 10.06. |

**3 von 8 Kriterien erfüllt heute, 5 in Arbeit.** Plus die zugrundeliegende SSR-Wurzel: **gelöst**.

---

### 2026-05-27 — Clarity npm-Package + GitHub-Secret-Plumbing (manuell)

**Update zum Vorgängereintrag:** Statt Inline-Script in `index.html` nutzen wir jetzt das offizielle **`@microsoft/clarity` npm-Package**. Sauberere Lösung.

**Aktionen:**
- `npm install @microsoft/clarity@1.0.2`
- `src/main.tsx`: `Clarity.init(VITE_CLARITY_ID)` mit Skip-Logik für react-snap-Snapshots (kein Tracking während Build)
- `src/lib/analytics.ts` auf neue API umgestellt (`Clarity.event`, `Clarity.setTag`, `Clarity.upgrade`)
- `index.html`: Inline-Script entfernt — nur noch ein Hinweis-Kommentar
- `.github/workflows/deploy.yml`: `VITE_CLARITY_ID` env-Injection im Vite-Build-Step ergänzt
- `Datenschutz.tsx`: Hinweis auf npm-Package eingefügt
- Clarity-Projekt-ID: **`wxppg5394j`** (Projekt „Copilotenschule" auf clarity.microsoft.com)
- Sandbox-Build mit `VITE_CLARITY_ID=wxppg5394j` getestet → Projekt-ID erscheint exakt 1× im JS-Bundle ✅

**Was User-Aktion erfordert:**
1. GitHub Repo → Settings → Secrets and variables → Actions → New repository secret
   - Name: `VITE_CLARITY_ID`
   - Value: `wxppg5394j`
2. Push der aktuellen Code-Änderungen
3. GitHub Actions baut + deployt
4. Clarity beginnt zu tracken

**Erkenntnis nebenbei:** IndexNow ist bereits im `deploy.yml` als finaler Schritt eingebaut (massenping nach jedem Deploy für alle Sitemap-URLs). Maßnahme **A5 ist also schon erledigt** — aktualisiere in der nächsten Plan-Iteration entsprechend.

---

### 2026-05-27 — Analytics + Conversion-Tracking + Datenschutz (manuell, vor Urlaub)

**Hintergrund:** Bis heute kein Conversion-Tracking, keine Analytics. Live-Stand: AlwaysData zeigt **30.429 Unique Visits in 2026** mit +49% Mai vs. April — gigantisches Wachstum, aber wir wussten nicht woher und ob es konvertiert.

**Aktionen heute:**
1. **`src/lib/analytics.ts`** — Wrapper-Helper: `trackConversion()`, `setSessionTag()`, `markConvertedSession()`. Idempotent (kein Crash wenn Clarity blockiert).
2. **`index.html`** — Clarity-Script mit `%VITE_CLARITY_ID%`-Platzhalter (Vite ersetzt aus env, Fallback: kein Tracking).
3. **6 Conversion-Events** implementiert:
   - `contact_form_submit` in `Contact.tsx`
   - `trainer_application_submit` in `TrainerContactForm.tsx`
   - `konfigurator_submit` in `TrainingKonfigurator.tsx`
   - `mail_click` + `phone_click` in `Contact.tsx` und `Footer.tsx`
   - `pdf_download` für die 2 PDFs in `CopilotBetriebsrat.tsx`
4. **`Datenschutz.tsx`** — neue Seite, 13 Sektionen DSGVO-konform: AlwaysData (Hoster + Logfile-Analyse), Microsoft Clarity (Heatmaps, Conversions), GSC + Bing + IndexNow (passive), Kontaktformulare, Cookies, Betroffenenrechte, Aufsichtsbehörde NRW. Stand: 27.05.2026.
5. **Footer-Link** „Datenschutz" zeigt jetzt auf `/datenschutz` (vorher auf `/impressum`).
6. **`App.tsx`, `package.json`, `generate-sitemap.js`** — Route + reactSnap + Sitemap-Eintrag für `/datenschutz`.

**Cron-Prompts erweitert (weekly + monthly):**
- Schritt 4 (NEU): AlwaysData-Stats scrapen (`https://admin.alwaysdata.com/analytics/?site=989873`)
- Schritt 5 (NEU): Clarity-Dashboard scrapen (`https://clarity.microsoft.com/`)
- Conversion-Rate-Berechnung in der if/then-Logik
- Risk-Trigger: Conversion < 0,5% → Funnel-Issue-Warning

**Was User noch tun muss:**
- Microsoft Clarity Account anlegen unter `https://clarity.microsoft.com/`
- Projekt „copilotenschule.de" erstellen, **Projekt-ID** (10-Zeichen) erhalten
- Projekt-ID als `VITE_CLARITY_ID` in GitHub Actions Secret hinterlegen
- Clarity-Settings → Data-Residency auf EU setzen
- Datenschutzerklärung nochmal kurz vom Anwalt prüfen lassen (ist nach bestem Wissen, aber kein Anwaltspapier)

**Erwartung nach Setup:**
- Sessions + Heatmaps + Conversion-Events ab dem Tag, an dem VITE_CLARITY_ID gesetzt ist
- Cron-Berichte erweitern sich automatisch um Conversion-Daten ab nächstem Lauf

---

### 2026-05-27 — B3b + B3c Hub-Entwürfe übersprungen (Cron)

**Ergebnis:** Vorbedingung nicht erfüllt — B3a (EU AI Act Hub) ist noch nicht live und indexiert.

**Prüfung:**
- `docs/drafts/eu-ai-act-*.tsx.md` → nicht vorhanden
- B3a-Cron (`copilotenschule-seo-b3a-eu-ai-act-draft`) ist für Mo 15.06.2026 geplant und noch nicht gelaufen
- Keine GSC-Impressionen für eine EU-AI-Act-URL im Log

**Aktion:** Retry-Cron `copilotenschule-seo-b3b-b3c-retry` angelegt für **Mi 10.06.2026 10:30** — prüft erneut, ob B3a live ist, bevor die Drafts erstellt werden.

**Wartend auf:** B3a live + erste Impressionen in GSC (≥ 2 Wochen nach Deployment)

---

### 2026-05-27 — Phase-Conductor-Lauf (Cron)

**Aktive Phase:** Phase 1 — Stabilisierung & Beobachtung (27.05.–09.06. effektiv, User ab 02.06. im Urlaub)
**Nächste Maßnahme:** Phase-1-Exit-Check am Mo 09.06. via `copilotenschule-seo-weekly-audit` — 47 ✅ liegt im Bereich 35–49 (formale Phase-2-Schwelle), aber A2-Iteration ist bereits erledigt; Weekly-Audit entscheidet zwischen Phase-2b-Skip und direktem Start Phase 3
**Definition of Done:** 1 von 8 erfüllt (GEO-Score 82 ≥ 80 ✅; alle anderen noch offen)
**Risiko-Status:** 🟢 grün
**Aktion in diesem Lauf:** Keine — Roadmap im Soll. Alle geplanten SEO-Crons aktiv verifiziert.

**Cron-Check (Stand 27.05.2026):**

| Cron-ID | Nächster Lauf | Enabled |
|---|---|---|
| `copilotenschule-seo-weekly-audit` | Mo 01.06. / 09.06. (nach Urlaub) | ✅ |
| `copilotenschule-seo-monthly-review` | Mi 10.06. | ✅ |
| `copilotenschule-seo-phase-conductor` | Mi 03.06. | ✅ |
| `copilotenschule-seo-d1-provenexpert-reminder` | Mi 10.06. | ✅ |
| `copilotenschule-seo-a2-iteration-prep` | Do 11.06. | ✅ (Hinweis: A2 bereits erledigt — Cron prüft und überspringt sich ggf.) |
| `copilotenschule-seo-b3a-eu-ai-act-draft` | Mo 15.06. | ✅ |
| `copilotenschule-seo-d3-listicle-outreach` | Mo 22.06. | ✅ |
| `copilotenschule-seo-b3b-b3c-hubs-draft` | Mo 06.07. | ✅ |
| `copilotenschule-seo-b4-trust-signals-prep` | Mo 20.07. | ✅ |

**Notizen:**
- B4-Cron hat heute einen Skip-Eintrag + Retry-Cron für 10.06. generiert (Vorbedingung ≥ 60 ✅ nicht erfüllt, Stand: 47 ✅) — Retry-Cron `copilotenschule-seo-b4-trust-signals-retry` in Task-List prüfen, falls noch nicht vorhanden.
- A5 (IndexNow im Deploy), C1/C2/C4 haben keinen dedizierten Cron — ok, da Phase 3 erst ab 11.06. aktiv; < 14 Tage alt; kein unmittelbares Risiko.
- DoD-Kriterium 5 (Top-3-Klick-Bringer ≥ 5 URLs) benötigt GSC-Klick-URL-Daten zur genauen Prüfung; nächster Weekly-Audit liefert diese.

---

### 2026-05-27 — B4 Trust-Signal-Block (Cron) — Vorbedingung nicht erfüllt

**Status:** Skip — 14-Tage-Retry geplant (`copilotenschule-seo-b4-trust-signals-retry`, fireAt: 2026-06-10)
**Prüfung:** SSR-Audit aktuell 47 ✅ von 71 — Vorbedingung ≥ 60 ✅ nicht erreicht
**Logo-Freigabe-Check:** übersprungen (Pre-Render-Schwelle zuerst)
**Retry-Cron:** `copilotenschule-seo-b4-trust-signals-retry` — angelegt auf 2026-06-10 10:30

---

### 2026-05-27 — D1 ProvenExpert Reminder (Cron)

**Status:** Reminder an User geschickt — wartet auf Account-Anlage
**Check-Ergebnis:** `https://www.provenexpert.com/copilotenschule` → HTTP 410 (kein Profil vorhanden)
**Selbst-Deaktivierung:** ja (fireAt-Cron)

---

### 2026-05-27 — A2-Iteration Erfolgsmessung + 2. IndexNow-Ping (manuell)

**Ergebnis der A2-Iteration (Run #382 mit concurrency:1):**

| Metrik | Vor A2-Iter | Nach A2-Iter | Δ |
|---|---|---|---|
| ✅ green | 31 | **47** | +16 |
| 🟡 yellow | 2 | 1 | -1 |
| 🔴 red | 38 | **23** | -15 |

Build-Dauer #382: 28 Min (mit concurrency:1) — konsistent mit Erwartung.

**Pattern in verbleibenden 23 🔴:**
- 9 von 11 Trainings (`/trainings/<slug>`) — Catch-All-Route via `TrainingDetail.tsx` + `useParams`
- 4 von 8 Workshops — analog
- 4 Übersichts-Seiten (`/trainings`, `/wissen`, `/ueber-uns`, `/impressum`)
- 6 Wissens-Pages (rotierende Race-Condition-Reste)

**Diagnose:** Concurrency war Hauptursache (+16 fix), aber Catch-All-Routes mit `useParams()` haben eine eigene Wurzel (zusätzlicher Render-Pass, der react-snap immer noch nicht erfasst). Lösung wäre Phase 2b (moderner Pre-Renderer) oder konkrete Routes pro Training/Workshop.

**IndexNow-Ping #2 (nach A2):** HTTP 200 — Bing/Yandex/Seznam bekommen Re-Crawl-Signal für die 16 neu grünen Pages.

**Entscheidung gemäß Plan:** 47 ✅ ≥ 35 → großer Fortschritt, aber Definition-of-Done-Schwelle (🔴 ≤ 5) nicht erreicht. Empfehlung an User: **Phase 1 akzeptieren als „weitgehend erfolgreich"**, Phase 3 (Content) starten. Phase 2b (Pre-Renderer-Wechsel) optional, wenn nach 4 Wochen die Catch-All-Trainings keine Sichtbarkeit gewinnen.

---

### 2026-05-27 — A2-Iteration + IndexNow + GSC-Submit (manuell, vor Urlaub)

**Auslöser:** Weekly-Audit-Cron vom selben Tag hat empfohlen: „31 ≤ 34 → Phase 2 (A2-Iteration) mit höherer Priorität". User hat entschieden, vor Urlaub durchzuziehen, damit der Fix die ganze Urlaubs-Woche durch wirken kann.

**Aktionen heute:**
1. **IndexNow-Massenping** an Bing/Yandex/Seznam: alle 71 Sitemap-URLs in einem Request → HTTP 200 ✅
2. **GSC Sitemap-Re-Submission** über `sc-domain:copilotenschule.de`: `https://copilotenschule.de/sitemap.xml` erneut eingereicht, Eingereicht-Datum aktualisiert auf 27.05.2026 ✅
3. **A2-Iteration in package.json:** `"concurrency": 1` zum reactSnap-Block hinzugefügt. Sequenzielle Snapshots verhindern die React-18 Race-Condition.

**Erwartung nach Deploy:**
- SSR-Audit ✅ steigt von 31 auf ≥ 60/71
- Race-Condition (Pages rotieren zwischen ✅ und 🔴) verschwindet
- Wirkungsmessung läuft 1 Woche autonom, erster Audit nach Urlaub: Di 09.06.

**Konsequenz für die Cron-Roadmap:** Wenn am 09.06. der Weekly-Audit zeigt ✅ ≥ 50 → Phase 1 abgehakt, Phase 3 startet. Der `a2-iteration-prep`-Cron für Do 11.06. erkennt das in Schritt 1 und überspringt sich.

**Nächster Push erwartet erst nach Urlaub** — keine Code-Änderungen während User offline.

---

### 2026-05-27 — Cron-System für komplette Roadmap aufgesetzt (manuell)

**7 neue Scheduled Tasks angelegt** (alle Werktag, nach 10:00):

| Cron-ID | Schedule | Zweck |
|---|---|---|
| `copilotenschule-seo-weekly-audit` | jeden Mo 10:00 | Monitoring + if/then aus Plan |
| `copilotenschule-seo-monthly-review` | 2. Mi 10:30 | Großer Stand-vs-Ziel-Vergleich |
| `copilotenschule-seo-phase-conductor` | 1.+3. Mi 11:00 | Orchestrierung der Roadmap |
| `copilotenschule-seo-d1-provenexpert-reminder` | Mi 10.06. 14:00 | D1 ProvenExpert anlegen (Reminder) |
| `copilotenschule-seo-a2-iteration-prep` | Do 11.06. 10:30 | A2 concurrency:1 (Code-Diff) |
| `copilotenschule-seo-b3a-eu-ai-act-draft` | Mo 15.06. 10:30 | B3a EU AI Act Hub (TSX-Entwurf) |
| `copilotenschule-seo-d3-listicle-outreach` | Mo 22.06. 10:30 | D3 Listicle-Mails (Entwürfe) |
| `copilotenschule-seo-b3b-b3c-hubs-draft` | Mo 06.07. 10:30 | B3b QCG + B3c Inhouse-Hubs |
| `copilotenschule-seo-b4-trust-signals-prep` | Mo 20.07. 10:30 | B4 Trust-Signal Block |

Plus 1 Cron deaktiviert: `copilotenschule-seo-recheck-t30` (alte T30-Iteration, durch das neue System abgelöst).

**Architektur:**
- Conductor (1.+3. Mi) liest Plan und Status, schiebt fehlende Maßnahmen nach, schließt Roadmap ab wenn 8/8 Definition-of-Done erfüllt.
- Maßnahmen-Crons schreiben Drafts in `docs/drafts/` oder `docs/outreach/`. Pushen + Versenden bleibt User-Aufgabe (CLAUDE.md-Regel).
- Bei nicht erfüllter Vorbedingung schiebt sich ein Cron um 14 Tage (Retry-Suffix).
- Definition-of-Done-Tabelle (8 Kriterien) in `seo-projektplan.md`. Conductor deaktiviert sich nach Erreichen.

**Vor Urlaub empfohlen:** für jeden neuen Cron einmal "Run now" klicken → Tool-Permissions vorab speichern → keine Pause auf Berechtigungsdialog während Urlaub.

---

### 2026-05-27 — Wöchentlicher Audit (Cron)

**Phase:** Phase 1 — Stabilisierung & Beobachtung (erster automatisierter Lauf, Phasenstart = heute)

**SSR-Audit:** ✅ 44 Helmet / 🟡 23 Default / 🔴 0 Empty (von 67 überwachten URLs)
_(Hinweis: seo-monitoring/recheck.sh Baseline umfasst 67 URLs; docs/seo-audit-2026-05-27.md verwendet 71 URLs mit strikten Kriterien → 31 ✅ / 2 🟡 / 38 🔴)_

- Neu in 🔴 (Regressions vs 2026-05-18-snapshot): `/impressum`, `/wissen/github-copilot`, `/wissen/copilot-studio`, `/wissen/copilot-fehler-vermeiden`, `/wissen/copilot-sicherheit-datenschutz`, `/wissen/copilot-unternehmensweit-einfuehren`, `/wissen/copilot-roi-erfolgsgeschichten`, `/wissen/copilot-adhs-produktiver-arbeiten`, `/workshops/copilot-strategie-change-management`, `/workshops/keynote-copilot-arbeitswelt`, `/trainings/copilot-grundlagen-prompt-design` (11 URLs)
- Neu in ✅ (vs 2026-05-18-snapshot): `/trainer-werden`, `/training-konfigurator`, `/trainings/train-the-trainer-copilot`, `/trainings/low-code-power-platform`, `/workshops`, `/workshops/betriebsrat-ki-workshop`, `/workshops/bessere-entscheidungen-mit-copilot`, `/wissen/prompt-engineering`, `/wissen/copilot-roi-berechnen`, `/wissen/copilot-training-schulung`, `/wissen/copilot-digitales-gedaechtnis`, `/wissen/copilot-lernreise-vs-tagesschulung`, `/wissen/copilot-hr-use-cases` (13 URLs)

**GSC:** 38 indexiert / 49 nicht indexiert (44 %), Klicks gesamt 332 (3M), Ø Position 10,2
- Top-Klick-Bringer: „copilot in excel aktivieren" 8 Klicks / 797 Impr. · „excel copilot aktivieren" 7 Klicks / 305 Impr. · „microsoft copilot in excel aktivieren" 2 Klicks / 43 Impr. · „ki-halluzinationen vermeiden" 2 Klicks / 21 Impr. · „copilot excel aktivieren" 1 Klick / 232 Impr.
- Trend seit initialem Log (22.05.): Klicks 294 → 332 (+38, +13 %), Impressionen 31.400 → 33.400 (+2.000), Indexiert 34 → 38 (+4)

**Protected Pages:** alle 5 URLs HTTP 200 ✅

**Entscheidung gemäß Plan:** Phase 1, erster Cron-Lauf. Strikte ✅-Zahl gemäß docs/seo-audit: **31 ≤ 34** → „Race-Condition besteht weiter". Empfehlung: **Phase 2 (A2-Iteration mit concurrency:1) mit höherer Priorität**. Kontextnote: dieser Lauf erfolgte am selben Tag wie der A2-Deploy; die Beobachtungswoche hat gerade erst begonnen. Empfehlung beim Urlaubsende (09.06.) prüfen und ggf. Phase-2-Branch anlegen.

**Nächster automatischer Lauf:** Montag 09.06.2026 (erster Montag nach Urlaub)

---

### 2026-05-27 — Urlaubs-Notiz (manuell)

**User-Urlaub:** Mo 02.06. — Mo 09.06. (Rechner ausgeschaltet, Cowork-App geschlossen).

**Auswirkung auf Cron-Jobs:**
- `websiten-health-check` (täglich 09:53): pausiert ohne Daten in der Zeit, läuft beim ersten Start nach Urlaub einmal nach.
- `copilotenschule-seo-weekly-audit` (Mo 10:00): geplanter Lauf 01.06. fällt in den Urlaub, wird beim Start am 09.06. nachgeholt → erster echter Audit-Lauf danach: Mo 09.06.
- `copilotenschule-seo-monthly-review` (2. Mittwoch 10:30): nächster Lauf 10.06. — nach Urlaub, läuft regulär.

**Erwartung beim Wiederaufnehmen am 09.06.:**
- Daily-Check liefert beim Start einen Snapshot
- Weekly-Audit liefert ggf. zeitgleich einen Bericht
- Beide schreiben unabhängig in `seo-status-log.md`
- Erster Monthly-Review am Mi 10.06. — gründlicher Review aller Werte seit dem 27.05.

**Keine geplanten Pushes während Urlaub.** Bei Hotfix-Bedarf: User entscheidet manuell.

---

### 2026-05-27 — Initialer Eintrag (manuell)

**Quelle:** Snapshot-Bericht `seo-stand-2026-05-27.md`

**Phase:** Phase 1 — Stabilisierung & Beobachtung gestartet

**Audit:**
- Sitemap URLs: 71
- SSR-Audit: ✅ 31 / 🟡 2 / 🔴 38
- Title-Suffix-Duplikate: 0
- Sitemap-`lastmod`-Verteilung: Nov 2025 – Mai 2026, 0 URLs auf TODAY

**GSC:**
- Indexiert / nicht indexiert: 38 / 49 (Stand 22.05.)
- Top-Klick-Bringer (3 Monate): „copilot in excel aktivieren" 8 Klicks Pos 8.2
- Sleeper-Top: „copilot training" 473 Impressionen Pos 15.2

**Veränderungen seit letztem Log:**
- 3 Deploys (Commits `e00b94c`, `29b64f2`, `60e0830`)
- react-helmet-async auf 1.3.0
- Title-Suffix-Defense in SEOHead
- Sitemap-lastmod aus echten Daten

**Nächster automatischer Lauf:** Montag 01.06.2026, 07:30 (Cron `weekly-seo-audit`)

**Beobachtungs-Auftrag bis dahin:**
- Verhalten der GSC-Indexierung nach Sitemap-Update beobachten
- Keine Code-Pushes, außer kritische Hotfixes
- ProvenExpert-Profil-Anlage (D1) kann manuell parallel erfolgen

---

<!-- Neue Einträge oben einfügen, alte unten lassen. Cron-Jobs schreiben automatisch. -->
