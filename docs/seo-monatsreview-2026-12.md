# SEO-Monatsreview Dezember 2026 (2.-Mittwoch-Lauf, 09.12.2026)

**Erstellt:** 9. Dezember 2026, regulärer Monatsreview. Schritt-0-Guard bestanden (Tag 09, Wochentag 3 = 2. Mittwoch, Fenster 08.–14.).
**Datenlage:** Frisch erhoben: GSC (interner Browser, `authuser=1`; Leistung bis 07.12., Index-Bericht mit Datenstand bis 04.12.), AlwaysData (intern), Clarity-Dashboard 30T mit Kanal- und Seitenfiltern sowie Heatmap (intern, Session aktiv), Clarity-API 3T (1 Call), SSR (recheck.sh), Microsoft Advertising (intern, Session aktiv), DE-SERP für Anbieter- und Preisfrage (google.de, `gl=de`, `pws=0`), Vergleichsartikel und /trainings per curl.
**Nicht frisch / nicht erhoben:** Google-Ads-Konto (kein Login im Lauf, Supermetrics-Testzugang abgelaufen), Direkttest in ChatGPT/Perplexity/Claude (Login nötig, ersetzt durch die Google-KI-Übersicht), Seitenaufschlüsselung des GSC-Berichts „Generative KI" (Ansicht lud im internen Browser nur die Gesamtleistung), SEO-Score Health-Check (DoD #3, übernommen 42), GEO-Score (DoD #4, übernommen 82).

---

## 1. Executive Summary

Die Organik wächst weiter, aber sie wächst in die falsche Richtung. Im 28-Tage-Fenster stehen 1.190 Klicks (+14 % gegenüber dem November-Review) bei 105.000 Impressionen (+27 %), im 3-Monats-Fenster 3.100 Klicks und Position 7,3. AlwaysData schließt den November mit 24.465 Besuchern als stärksten Monat des Jahres ab, das Jahr steht bei 158.397. Gleichzeitig fällt die Klickrate von 1,3 auf 1,1 %, und der wichtigste kaufnahe Begriff „copilot training" ist von Position 11,7 auf 16,9 abgerutscht. Clarity zählt 4.448 Sitzungen in 30 Tagen (+23 %), davon nur 14 echte Trainingsanfragen über Formular oder Konfigurator (0,31 %). Die Angebots-Brücke feuert erstmals spürbar (6 statt 2 Sitzungen), der Funnel bleibt trotzdem bei 0 % E2E. Paid ist um 40 % auf 274 Sitzungen gewachsen, davon kommt inzwischen ein Drittel über das Bing-Netzwerk, aber keine einzige Formularanfrage. Bing Ads verbrennt im Dezember mit 0,70 % CTR fast nur noch Zielgruppen-Impressionen, das UET-Tracking ist seit 78 Tagen defekt. Indexierung steht seit fünf Wochen bei 75 Seiten (83,3 % bereinigt), SSR 67/67, DoD 4/8, Phase 3 ohne Wechsel. Keine Code-Pushes.

---

## 2. Definition-of-Done-Tabelle (Stand 09.12.2026)

| # | Kriterium | Ziel | Aktuell | Trend ggü. 11.11. | Status |
|---|-----------|------|---------|-------------------|--------|
| 1 | Indexierungsquote GSC (eingereichte Seiten ohne Gated-PDFs) | ≥ 90 % | **83,3 %** (75/90, mit den live 8 PDFs) · literal 81,5 % (75/92, Konstante −6) | 86,5 % → 83,3 % (indexiert 77 → 75, nicht indexiert 20 → 23) | offen |
| 2 | SSR „komplett kaputt" | ≤ 5 | **0** (67/67, live 09.12.) | stabil | erfüllt |
| 3 | SEO-Score Health-Check | ≥ 75 | **42** (übernommen, C1-Blocker) | nicht neu gemessen | offen |
| 4 | GEO-Score | ≥ 80 | **82** (übernommen); Google-KI-Übersicht zitiert copilotenschule.de für die Preisfrage, AIPlatform 25 Sess./30T, Teams-Copilot-Referrer 129/30T | gehalten | erfüllt |
| 5 | Top-Klick-Bringer ≥ 5 verschiedene URLs | ≥ 5 | 5 Seiten mit je ≥ 126 Klicks/28T: Tipps & Tricks 177, Excel aktivieren 172, Outlook 153, Lizenzen 151, Claude 126 | breiter | erfüllt |
| 6 | „beste Anbieter Deutschland 2026" Top 3 | Top 3 | **#1** organisch auf google.de (Vergleichsartikel vor pc-college, fachevents, cmt, skillnovo, medienreich) | gehalten | erfüllt |
| 7 | Externe Listicle-Erwähnung | ≥ 1 | **0** | flat | offen |
| 8 | ProvenExpert-Profil | ≥ 15 Bew. | **0** | flat | offen |

**Score: 4/8**, unverändert seit Juni.

*Fußnote Messbasis: Werte vor dem 20.08.2026 beziehen sich auf „Alle bekannten Seiten" und sind mit der bereinigten Quote nicht vergleichbar. Die Messvorschrift zieht weiter 6 Gated-PDFs ab, live sind es seit 26.10. acht. Der Rückgang gegenüber dem 11.11. ist echt (zwei Seiten weniger im Index, drei mehr „nicht indexiert"), seither ist der Bericht aber konstant.*

---

## 3. SSR-Audit (live 09.12.)

67/67 Helmet-Flush, 0 Default-Fallback, 0 leer, 0 Doppel-Description (recheck.sh, Snapshot `seo-monitoring/2026-12-09-snapshot.json`; `audit-live.sh` liegt weiter nicht im Mount). Baseline 04.05.: 31 Helmet / 36 Fallback. Die Deploys vom 24.11. (Cowork-Artikel, Referenzen, Über-uns) und 07.12. (Lizenzseite) haben keine Regression erzeugt.

---

## 4. GSC-Entwicklung

**Indexierung (eingereichte Seiten):** 75 indexiert, 23 nicht indexiert (Gefunden 14, Gecrawlt 9). Bereinigt um die 8 Gated-PDFs: 75/90 = **83,3 %**. Bis 90 % fehlen rechnerisch sechs Seiten. Vier-Wochen-Verlauf (bereinigt): 83,1 % (16.11.) → 84,3 % (23.11.) → 83,3 % (30.11.) → 83,3 % (07.12.) → 83,3 % (09.12.). Die Kurve ist seit Ende November eingefroren. Die verbleibenden Nachzügler sind „gefunden, nicht gecrawlt", also ein Crawl-Budget- und Linksignal-Thema, kein technischer Defekt.

**Kontext „Alle bekannten Seiten" (KEIN KPI):** 76 indexiert / 38 nicht. Weiterleitung 11 (stabil seit Wochen), Gecrawlt 12, Gefunden 14, Soft 404 1, robots 0. Keine neue Redirect-Quelle.

**Leistung**

| Fenster | Klicks | Impressionen | CTR | Position |
|---|---|---|---|---|
| 28 Tage (10.11.–07.12.) | **1.190** | **105.000** | 1,1 % | 7,2 |
| 28 Tage im November-Review | 1.040 | 82.500 | 1,3 % | 7,1 |
| 3 Monate (bis 07.12.) | **3.100** | **269.000** | 1,2 % | **7,3** |
| 3 Monate im November-Review | 2.640 | 228.000 | 1,2 % | 7,6 |

**Top-Seiten 28T:** copilot-tipps-tricks-produktivitaet 177 Kl. (CTR 8,8 %) · copilot-in-excel-aktivieren 172 (12.317 Impr.) · copilot-in-outlook-nutzen-tipps 153 (10.419) · microsoft-copilot-lizenzen 151 (36.316 Impr., CTR 0,4 %) · claude-in-microsoft-copilot 126 (8.085) · microsoft-copilot-varianten-unterschiede 39 · Startseite 38 (Pos. 15,5) · copilot-cowork-abrechnung 31 · copilot-agent-digitales-gedaechtnis 31 · /trainings 28 (Pos. 16,6).

**Top-Queries nach Klicks (3M):** copilot in excel aktivieren 96 (Pos. 1,3) · copilot tipps und tricks 31 · excel copilot aktivieren 30 · copilotenschule 28 · copilot excel aktivieren 24 · claude in copilot 23 · copilot premium kosten 19 · copilot claude 18 · microsoft copilot tipps und tricks 15 · copilot kosten 14 · copilot tipps 14 · copilot lizenzen 13 · copilot pro 12 · copilot preise 11 · copilot pro kosten 10 · copilot preis 10 · microsoft copilot kosten 9 · copilot lizenz kosten 9 · co pilot in excel aktivieren 9 · copilot lizenz 8.

**Top-Queries nach Impressionen (Schläfer, 3M):** copilot kosten 3.867 (0,4 %, Pos. 5,0) · copilot in excel aktivieren 3.527 · copilot pro 3.431 (0,3 %, 8,7) · copilot premium kosten 2.349 · copilot lizenzen 1.755 · microsoft copilot kosten 1.705 · copilot lizenz 1.679 · copilot preise 1.633 · copilot lizenz kosten 1.632 · copilot pro kosten 1.545 · was kostet copilot 1.489 · **copilot training 1.321 (0,4 %, Pos. 16,9)** · copilot claude 1.169 · copilot excel 1.006 · **copilot studio 984 (0 %, Pos. 16,5)** · copilot in excel 931 · kosten copilot 917 · excel copilot aktivieren 912 · was kostet copilot premium 912 · copilot in word 877.

**Strategic-Keyword-Check:** Die Schere zwischen Ratgeber und Angebot geht weiter auf. „copilot training" fällt von 11,7 auf **16,9**, „copilot schulung" steht bei 28,6 (722 Impr.), „copilot trainer" bei 27,7, „copilot schulungen" bei 14,7. Einziger Lichtblick ist „copilot studio" (19,6 → 16,5), das parallel zum Traffic-Anstieg der Seite /trainings/copilot-studio-ki-agenten (121 Sitzungen/30T) passt. Neu im Volumen: „copilot cowork" (519 Impr., Pos. 10,3) und das Claude-Cluster („copilot claude" 1.169, „claude in copilot" 791, „claude copilot" 681). Die Organik wächst über Kosten-, Excel- und Claude-Fragen. Die Begriffe, unter denen ein Personalleiter einen Schulungsanbieter sucht, liegen auf Seite 2 bis 3.

**Bericht „Generative KI":** In diesem Lauf nicht seitenweise auslesbar (die Ansicht lud im internen Browser nur die Gesamtleistung). Letzter belastbarer Wert: 72.498 KI-Impressionen in 3 Monaten (11.11.). Indirekter Beleg siehe Abschnitt 9.

---

## 5. AlwaysData-Wachstum (frisch 09.12.)

| Monat 2026 | Unique Visits | Δ Vormonat |
|---|---|---|
| August | 18.142 | −19,38 % |
| September | 20.570 | +13,38 % |
| Oktober | 21.591 | +4,96 % |
| **November (final)** | **24.465** | **+13,31 %** |
| Dezember (MTD, Tag 9, 10:45) | 6.291 | MTD-Artefakt |
| **YTD Jan–Dez** | **158.397** | |

Der November ist der stärkste Monat 2026. Die Hochrechnung aus dem November-Review (26.000–27.000) war zu optimistisch, die zweite Monatshälfte lief flacher. Dezember-Pace nach gut acht Tagen: rund 23.000, wobei die Feiertagswochen erfahrungsgemäß abfallen. Paid stellt mit 274 von 4.448 Clarity-Sitzungen rund 6 %, Outbound null. Das Wachstum bleibt organisch getragen.

---

## 6. Traffic-Mix und Paid-/Outbound-Wirkung

**Kanal-Segmentierung 30T (Clarity, frisch):**

| Segment | Sitzungen 30T | Anteil | Δ ggü. 11.11. | Kontakt-/Lead-Proxy* | Rate | Trainingsanfragen** |
|---|---|---|---|---|---|---|
| Organic Search | **2.730** | 61,4 % | +18,5 % (2.303) | 56 | **2,1 %** | 5 (0,18 %) |
| Google Ads (cpc) | **~147** | 3,3 % | −16 % (~175) | ≤ 2 (gesamt Paid) | | 0 |
| Bing Ads (Bing-Netzwerk: bing, Yahoo, MSN, Outlook) | **~93** | 2,1 % | ×9 (~10) | | | 0 |
| Paid gesamt | 274 | 6,2 % | +40 % (195) | 2 | **0,7 %** | 0 |
| Other (kein Referrer, v. a. Direkt-/Markenaufrufe) | 1.012 | 22,8 % | +31 % (775) | 34 | **3,4 %** | 8 (0,79 %) |
| Referral | 287 | 6,5 % | +32 % | n. e. | | |
| Direct | 192 | 4,3 % | +32 % | n. e. | | |
| AIPlatform (LLM) | 25 | 0,6 % | 40 → 25 | n. e. | | |
| Email / Outbound | 1 | 0,0 % | 2 → 1 | 0 | | 0 |

*\*Proxy = Sitzungen mit „Formular absenden" + „Kontaktieren Sie uns" + „lead". Obergrenze, da eine Sitzung mehrere Events tragen kann.*
*\*\*Trainingsanfragen = contact_form_submit + konfigurator_submit (Sitzungen).*

**Wie die Google/Bing-Trennung zustande kommt:** Im Kanal PaidSearch (274) zeigt der Referrer-Filter www.google.com 147, www.bing.com 47, de.search.yahoo.com 36, MSN 7, outlook.live.com 3, DuckDuckGo 1. Yahoo, MSN und Outlook gehören zum Microsoft-Werbenetzwerk. Damit kommt rund ein Drittel des Paid-Traffics über Bing Ads, im November war es ein Zwanzigstel. Die Teams-Referrer (129 im Gesamtzeitraum) laufen unter Referral bzw. Other und sind Copilot-in-Teams-Verweise, kein Paid.

**Google Ads:** 258 von 274 Paid-Einstiegen landen auf der Startseite, 11 auf /trainings, 4 auf /ueber-uns, keiner auf /wissen/. Der Zielseiten-Drift-Check ist sauber. Qualität weiter schwach: 1,54 Seiten pro Sitzung, Scrolltiefe 30 %, im ganzen Paid-Segment zwei „Kontaktieren Sie uns" und keine Formularanfrage. Das Konto selbst wurde in diesem Lauf nicht gelesen (kein Login, Supermetrics-Testzugang abgelaufen), Spend und Suchbegriffe fehlen deshalb. Auffällig auf google.de: Für „Microsoft Copilot Schulungsanbieter Deutschland 2026" und „Was kostet eine Microsoft Copilot Schulung" erscheint keine Anzeige der Copilotenschule, wohl aber orbit, GFU, TAW, XDi, SEMINARON, aithoria, workshops.de und snipki. Ob die Kampagne auf diese Begriffe überhaupt bietet, lässt sich nur im Konto prüfen.

**Bing Ads (Microsoft Advertising, MTD 01.–09.12., frisch):**

| Kennzahl | Gesamt | davon Suchanzeigen | davon Zielgruppenanzeigen |
|---|---|---|---|
| Ausgaben | **44,80 €** | 34,12 € | 10,68 € |
| Klicks | **18** | 8 | 10 |
| Impressionen | **2.563** | 161 | 2.402 |
| CTR | **0,70 %** | 4,97 % | 0,42 % |
| Ø-CPC | **2,49 €** | 4,26 € | 1,07 € |
| Conversions | **0** | 0 | 0 |

Kampagne „MS Ads Bing_Search-1", 15 €/Tag, Auslieferung „Eingeschränkte Reichweite". Konto-Diagnose: „Keine Conversions in sieben Tagen – Ihr Tracking muss möglicherweise behoben werden". **UET-Tracking weiter defekt, seit 22.09. = 78 Tage.** Damit ist „0 Conversions" nicht interpretierbar. Die eigentliche Neuigkeit: 94 % der Impressionen sind Zielgruppenanzeigen im Microsoft-Netzwerk (MSN, Outlook, Yahoo) mit 0,42 % CTR. Die Suchanzeigen selbst sind gesund (CTR 5 %), bekommen aber nur 161 Impressionen. Im November lagen 204,18 € bei 97 Klicks und 3,37 % CTR. Das Budget fließt jetzt überwiegend in Reichweite statt in Suchnachfrage. Zielseiten-Drift: kein Signal.

**Outbound (`/sml/hr-tipps_2026`):** 1 Sitzung mit `sml_landing_page_visit` in 30 Tagen. Kanal faktisch eingestellt.

**Synergie Paid → SEO:** Ohne Google-Ads-Suchbegriffsbericht nicht auswertbar. Die organische Lücke ist eindeutig belegt („copilot training" 16,9, „copilot schulung" 28,6). Genau dort müsste SEA laufen, die SERP-Stichprobe zeigt aber andere Anbieter.

---

## 7. Clarity-Conversion-Analyse (frisch 09.12.)

**Standard 30T:** 4.448 Sitzungen (+22,7 % ggü. 3.624), 565 Bots ausgeschlossen, 4.205 eindeutige Nutzer, 95,9 % neu. Seiten/Sitzung 1,18, Scrolltiefe 37,80 %, aktive Zeit 1,6 von 3,7 Minuten. Tote Klicks **12,39 %** (551 Sess.), übermäßige Klicks 0,27 %, schnelle Rückkehr 1,73 %. Edge 46,02 %, Chrome 29,95 %, MobileSafari 9,22 %. Leistung 85/100 (LCP 2 s gut, INP 220 ms „muss verbessert werden", CLS 0). Keine JavaScript-Fehler.

**Standard 3T (API, 1 Call):** 582 Sitzungen (35 Bots, 561 eindeutig), **Dead-Click 17,7 %**, Rage 0,34 %, Quick-Back 1,89 %, Scroll 38,61 %, aktive Zeit 111 s. Edge 285, Chrome 156. PC 485 von 582 (83 %). Deutschland 520, Österreich 25, Schweiz 11 (DACH 96 %). Top-Seiten 3T: **claude-in-microsoft-copilot 151** (26 % aller Sitzungen), Startseite 80, Outlook 36, /trainings 35, copilot-studio-ki-agenten 34. Referrer: google 266, bing 93, Teams-CDN 49. Der Claude-Artikel zieht seit wenigen Tagen stark an und ist wahrscheinlich auch der Treiber des Dead-Click-Sprungs (siehe Heatmap unten).

**Conversion-Events 30T (Sitzungen, Vergleich 11.11.):** Formular absenden 53 (46) · Herunterladen 42 (35) · pdf_download 34 (34) · lead 32 (30) · Ausgehender Klick 24 (31) · Kontaktieren Sie uns 23 (30) · danke_page_view 23 (27) · booking_click 10 (12) · contact_form_submit 9 (6) · trainer_application_submit 6 (3) · **angebot_bruecke_click 6 (2)** · konfigurator_submit 5 (6) · Zitat anfordern 4 (6) · phone_click 3 (1) · sml_landing_page_visit 1 (2). content_cta_click 0, mail_click 0.

**6 Kern-Events:** contact_form_submit 9 / trainer_application_submit 6 / konfigurator_submit 5 / mail_click 0 / phone_click 3 / pdf_download 34.

**Conversion-Rate gesamt:** Proxy (53 + 23 + 32) / 4.448 ≈ **2,4 %** (November 2,9 %). **Echte Trainingsanfragen** (contact_form_submit + konfigurator_submit): **14 Sitzungen = 0,31 %** (November 12 = 0,33 %). Download-Leads (pdf_download): 34. Kein 7e-Defekt.

**Woher die Conversions kommen (Seitenfilter „besuchte URL", 30T):**

| Seite | Sess. 30T | Formular | lead | Kontaktieren | booking | Anfrage (contact+konfig) | Brücke | Einordnung |
|---|---|---|---|---|---|---|---|---|
| /guidelines (+ Unterseiten) | 215 | **32** | **32** | 1 | 0 | 0 | 0 | Lead-Magnet, ~15 % |
| / (Startseite, exakt) | 434 | 7 | 1 | **7** | 3 | 5 | 0 | Anfrage-Einstieg, ~3,5 % |
| /trainings (+ Unterseiten) | 693 | 7 | 1 | 7 | **6** | 6 | 3 | ~2 % |
| /wissen/copilot-tipps-tricks-produktivitaet | 472 | 0 | 0 | 0 | 0 | 0 | **4** | 0 % Conversion, aber Brücke |
| /wissen/copilot-in-outlook-nutzen-tipps | 386 | 0 | 0 | 0 | 0 | 0 | 0 | **0 Events** |
| /wissen/claude-in-microsoft-copilot | 351 | 0 | 0 | 0 | 0 | 0 | 1 | **~0** |
| /wissen/copilot-in-excel-aktivieren | 294 | 1 | 1 | 0 | 0 | 0 | 0 | erste Downloads (3× Herunterladen) |
| /wissen/microsoft-copilot-lizenzen | 237 | 0 | 0 | 0 | 1 | 0 | 1 | ~0,4 % |
| /wissen/copilot-betriebsrat | 128 | 0 | 0 | 0 | 0 | 0 | 0 | 2× pdf_download |
| /wissen/copilot-agent-digitales-gedaechtnis | 118 | 0 | 0 | 0 | 0 | 0 | 0 | 0 Events |

Das Bild aus dem November bestätigt sich. Die Ratgeber bringen zusammen über 1.700 Sitzungen und praktisch keine Conversion. Zwei kleine Bewegungen: Die Excel-Seite liefert erstmals Downloads (3 Sitzungen, davon 1 Lead), und die Angebots-Brücke auf Tipps & Tricks wird viermal geklickt. Beides ist zu klein für eine Trendaussage, zeigt aber, dass Leser diese Wege nehmen, wenn sie sie sehen.

**Funnel „Lead-Reise" 30T (segmentiert):**

| Segment | Stufe 1 Wissensartikel | Stufe 2 Angebot | Stufe 3 Kontakt | E2E |
|---|---|---|---|---|
| Gesamt | 2.572 (57,8 %) | 16 (0,62 %) | 0 | 0 % |
| Organic | 2.048 (75,0 %) | 14 (0,68 %) | 0 | 0 % |
| Google-Ads + Bing-Ads | 2 | 1 | 0 | 0 % |
| Other/Direkt | n. e. | n. e. | 0 | 0 % |
| Email | 0 | 0 | 0 | — |

Stufe 1 → 2 verbessert sich organisch von 0,12 % auf 0,68 % (2 → 14 Sitzungen), was zur gestiegenen Brücken-Nutzung passt. Stufe 3 bleibt bei null. Unter 2 % → Issue „Funnel-Optimierung gesamtsystemisch" bleibt offen.

**Heatmap /wissen/claude-in-microsoft-copilot (30T, Desktop, 66 geklickte Elemente):** Platz 1 mit 100 Klicks (14,7 % aller Klicks) ist der Kasten „Update vom August", ein Textblock mit zwei eingebetteten Links. Danach folgen Cookie-Banner „Akzeptieren" (26) und „Ablehnen" (22), Brotkrumen/Kopfbereich (22), Schnellantwort (22), Teaser (20) und weitere Textabsätze, unter anderem zur EU Data Boundary (17 und 14). Ein Trainings-, Download- oder Kontaktelement taucht in den Top 12 nicht auf. Zusätzlich passt der Kasten inhaltlich nicht mehr: Der Artikel trägt „Zuletzt aktualisiert November", der Kasten beschreibt den Stand August/Juli. Leser klicken genau dort, wo sie aktuelle Informationen erwarten, und landen im Fließtext. Die Heatmap der Outlook-Seite (November: Overlay-Schließen als Top-Klick) wurde nicht erneut geöffnet, die Seitenfilter bestätigen das Nullergebnis.

**Goldene Pages (Conversion):** /guidelines, Startseite, /trainings.
**Bremsen (Traffic hoch, Conversion null):** copilot-in-outlook-nutzen-tipps (386), claude-in-microsoft-copilot (351, stark steigend), copilot-tipps-tricks-produktivitaet (472), microsoft-copilot-lizenzen (237).

---

## 8. Cross-Korrelation GSC × Clarity × AlwaysData

**Goldene Pages im strengen Sinn (GSC-Top und hohe Conversion):** weiterhin keine. Die konvertierenden Seiten (Guidelines, Startseite, Trainings) bekommen wenig organische Google-Klicks (Startseite 38, /trainings 28 in 28 Tagen, beide auf Position 15–17).

**Bremsen (GSC-Top, Conversion ~0):**
1. **claude-in-microsoft-copilot** — 126 GSC-Klicks/28T, Claude-Cluster mit über 3.000 Impressionen, in Clarity zuletzt 26 % aller Sitzungen, 0 Conversions. Neu an der Spitze und deshalb diesen Monat die erste Priorität.
2. **copilot-in-outlook-nutzen-tipps** — 153 GSC-Klicks, 386 Sitzungen, 0 Events in zwei Monaten in Folge.
3. **microsoft-copilot-lizenzen** — 36.316 Impressionen bei 0,4 % CTR, 237 Sitzungen, ~0 Conversion. Protected Page.
4. **copilot-tipps-tricks-produktivitaet** — beste CTR der Domain (8,8 %), 472 Sitzungen, 4 Brücken-Klicks, aber keine Anfrage.

**Direkt-Aufrufe:** Das Segment „Other" (1.012 Sitzungen, +31 %) konvertiert mit 3,4 % Proxy und 0,79 % echten Anfragen am besten. Einstiegsseiten: Startseite 278, /trainings 73, Tipps & Tricks 60, Betriebsrat 43, Claude 39. Das sind überwiegend Menschen, die die Marke schon kennen, dazu Copilot-in-Teams-Verweise (Teams-CDN 129 in 30T). Die Seite copilot-betriebsrat taucht hier auffällig oft auf (43 Direkt-Einstiege) und dürfte in Teams-Chats oder Mails geteilt werden.

---

## 9. LLM-Sichtbarkeit und Wettbewerb

**Direkttest (ChatGPT, Perplexity, Claude):** nicht durchgeführt (Login nötig). Ersatz: Google-KI-Übersicht auf google.de.

**Anbieter-Frage** („Microsoft Copilot Schulungsanbieter Deutschland 2026"): Der eigene Vergleichsartikel steht organisch auf **Platz 1**, danach pc-college, fachevents, cmt Training, skillnovo, medienreich, kanzwestmeier-consulting und IT-Schulungen.com. Neu in den organischen Top 10 sind cmt, skillnovo und kanzwestmeier. Anzeigen: orbit (2×), GFU (2×), TAW („FOCUS Top-Anbieter 2026, IHK-Zertifikat"), XDi.

**Preisfrage** („Was kostet eine Microsoft Copilot Schulung"): Die KI-Übersicht nennt **690 bis über 920 € zzgl. MwSt. für einen Tageskurs**. Fortschritt gegenüber November: **copilotenschule.de wird jetzt als Quelle zitiert**, allerdings als Beleg für die Wettbewerberpreise (Haufe/skill it 920 €), die im Vergleichsartikel stehen. Ein eigener Preis wird nicht genannt. Das Snippet des Vergleichsartikels in den Webergebnissen zeigt ebenfalls den Haufe-Preis. Anzeigen darüber: SEMINARON, aithoria, workshops.de, snipki.

**Ursache unverändert:** Der Vergleichsartikel nennt im ausgelieferten HTML nur Fremdpreise (695–995 €, 920 €), die /trainings-Seite enthält keinen einzigen Eurobetrag (curl 09.12.). Die eigenen Preise stehen in `llms.txt` und in der Preisliste-PDF (aktualisiert 14.11.), die Google für diese Frage aber nicht heranzieht. Empfehlung #2 aus dem November ist offen und wird durch den heutigen Befund dringlicher: Google liest den Artikel bereits für die Preisfrage, es fehlt nur der eigene Wert.

**Clarity AIPlatform:** 25 Sitzungen/30T (November 40). Gemini 11. Die Teams-CDN-Verweise (129/30T, 49 allein in den letzten 3 Tagen) sind der größere KI-Kanal und wachsen.

---

## 10. Top 3 Wins / Top 3 Probleme

**Wins**
1. November ist mit 24.465 Besuchern der stärkste Monat 2026, GSC 3M bei 3.100 Klicks und Position 7,3, Clarity 30T +23 %.
2. Die Google-KI-Übersicht zur Preisfrage zitiert copilotenschule.de erstmals als Quelle. Der Vergleichsartikel hält Platz 1 für die Anbieterfrage.
3. Erste Bewegung im Funnel: Angebots-Brücke 2 → 6 Sitzungen, organische Stufe 1 → 2 von 0,12 % auf 0,68 %, Excel-Artikel liefert erste Downloads.

**Probleme**
1. Kaufnahe Begriffe rutschen weiter ab: „copilot training" 11,7 → 16,9, „copilot schulung" 28,6. Die Organik wächst fast nur über Ratgeber.
2. Echte Trainingsanfragen stagnieren bei 14 Sitzungen im Monat (0,31 %), obwohl der Traffic um 23 % wächst. Der Claude-Artikel als neue Nummer 1 hat keine einzige Brücke, die genutzt wird.
3. Paid ohne Wirkung und ohne Messung: 274 Paid-Sitzungen, 0 Formularanfragen, Bing-UET seit 78 Tagen defekt, Bing-Budget fließt zu 94 % in Zielgruppen-Impressionen, Google-Ads-Konto nicht einsehbar.

---

## 11. Konkrete Empfehlungen (5, mit Aufwand und KPI)

| # | Was | Warum | Aufwand | Erfolgs-KPI |
|---|---|---|---|---|
| 1 | **Eigenen Preis in den Vergleichsartikel** `copilot-schulungsanbieter-deutschland-vergleich` aufnehmen (Abschnitt Copilotenschule mit Kick-off ab 150 €/Person bzw. 1.800 €/Gruppe, EU-AI-Act ab 49 €, wie in llms.txt) und auf /trainings mindestens eine serverseitig gerenderte Preiszeile ausgeben. | Google zitiert den Artikel jetzt für die Preisfrage, nennt aber nur die Wettbewerber. Der Hebel ist ein Satz Text. | S | KI-Übersicht nennt copilotenschule.de mit eigenem Preis; Snippet zeigt eigenen Preis |
| 2 | **Claude-Artikel umbauen, solange er trägt:** Update-Kasten auf Stand Dezember bringen und als klickbare Box gestalten, direkt nach der Schnellantwort eine Download-Box (passender Leitfaden aus /guidelines) und eine Brücke „Claude und Cowork im Unternehmen einführen" zu /trainings. Rein additiv, H1/Title/erste 100 Wörter unverändert. | 26 % aller Sitzungen der letzten 3 Tage, 0 Conversions, Top-Klick auf einen veralteten Textkasten. | S–M | pdf_download + angebot_bruecke_click auf der Seite ≥ 10/30T |
| 3 | **Download-Box in die übrigen Bremsen** (Outlook, Tipps & Tricks, Lizenzen) nach dem Muster Excel und Guidelines. | /guidelines konvertiert mit ~15 %, die Ratgeber mit 0 %. Wo eine Download-Möglichkeit sichtbar ist (Excel, Betriebsrat), wird sie genutzt. | M | pdf_download aus Wissensartikeln ≥ 25/30T |
| 4 | **Schulungsbegriffe gezielt bespielen:** /trainings bzw. copilot-training-schulung (Protected Page, nur additiv) mit Abschnitt zu Format, Dauer, Preis, Ablauf, Referenzen und FAQ ausbauen; interne Links aus den fünf Top-Ratgebern mit Ankertext „Copilot Schulung" bzw. „Copilot Training". | „copilot training" ist in vier Wochen von 11,7 auf 16,9 gefallen. Ohne Sichtbarkeit dort bleibt die Organik ein Ratgeber-Kanal. | M | „copilot training" ≤ 10, „copilot schulung" ≤ 15 in 8 Wochen |
| 5 | **Paid sanieren, bevor mehr Budget fließt:** Bing: Zielgruppenanzeigen abschalten (94 % der Impressionen, 0,42 % CTR) und UET reparieren oder Kampagne pausieren. Google Ads: Suchbegriffsbericht prüfen, auf „copilot schulung", „copilot training", „copilot workshop" bieten, /trainings als Zielseite testen. Abgleich mit „Conversions SEA.xlsx". | 274 Paid-Sitzungen ohne Formularanfrage, Bing-Tracking seit 78 Tagen blind, für die beiden Kernfragen auf google.de keine eigene Anzeige sichtbar. | S (user-gebunden) | Paid-Kontakt-Rate ≥ 2 %; Bing-CTR wieder ≥ 3 % |

---

## 12. Risiken (max. 3, mit Mitigation)

1. **Sichtbarkeit ohne Klicks.** Impressionen +27 %, CTR 1,3 → 1,1 %. Google beantwortet Kosten-, Excel- und Claude-Fragen zunehmend selbst. Mitigation: Empfehlungen 1 bis 3, damit die Seiten, die Google zitiert, einen Grund zum Klicken und zum Weitergehen liefern.
2. **Abhängigkeit von einem Trend-Artikel.** Der Claude-Artikel trägt gerade ein Viertel des Traffics. Wenn das Thema abflacht oder der Artikel veraltet wirkt, fällt der Effekt so schnell, wie er gekommen ist. Mitigation: Empfehlung 2 jetzt umsetzen, Artikel monatlich aktualisieren.
3. **Blindes Paid-Budget.** UET seit 22.09. defekt, Google-Ads-Konto im Review nicht lesbar, Paid ohne Anfrage. Mitigation: kein Budget-Ausbau vor Empfehlung 5; Bing pausieren, falls UET nicht bis Monatsende läuft.

---

## 13. Anhang: Neue Clarity-Insights des Monats

- **Issue (Anti-Pattern):** claude-in-microsoft-copilot, 351 Sitzungen/30T, zuletzt 26 % aller Sitzungen, 0 Conversions; Top-Klick 14,7 % auf veralteten Update-Kasten. Folge-Cron `copilotenschule-clarity-fix-claude-in-microsoft-copilot` (16.12.) war vorgesehen. **Anlage vom Scheduler abgelehnt** (in einem automatischen Lauf ohne Freigabe nicht erlaubt). Auftragstext im Status-Log 09.12.
- **Pattern (übertragen):** Sichtbare Download-Möglichkeit wird genutzt. Excel-Artikel erstmals 3 Download-Sitzungen, Betriebsrat 2, /guidelines ~15 %. Übertragung auf Outlook, Tipps & Tricks, Lizenzen. Folge-Cron `copilotenschule-pattern-transfer-2026-12-23` wegen derselben Sperre nicht angelegt.
- **Trend (verstärken):** angebot_bruecke_click 2 → 6/30T, organische Funnel-Stufe 2 von 2 auf 14 Sitzungen.
- **Trend (Kanal):** Bing-Netzwerk im Paid-Segment von ~10 auf ~93 Sitzungen, Bing-Ads-Auslieferung zu 94 % Zielgruppenanzeigen.
- **Trend (Kanal):** Teams-CDN-Verweise (Copilot in Teams) 129/30T, wachsend; Direkt-Einstieg auf copilot-betriebsrat auffällig (43).

---

*Regulärer 2.-Mittwoch-Monatsreview 09.12.2026. Keine Code-Pushes. Zwei Folge-Crons waren vorgesehen, ihre Anlage wurde in diesem automatischen Lauf vom Scheduler abgelehnt (wie schon am 11.11.). Nächster regulärer Monatsreview: Mi 13.01.2027 (2. Mittwoch).*
