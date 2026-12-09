# SEO-Projektplan copilotenschule.de

**Lebende Doku** — wird bei jedem Schritt aktualisiert. Cron-Jobs lesen diese Datei, entscheiden auf Basis der if/then-Logik, schreiben ins [`seo-status-log.md`](seo-status-log.md).

**Letzter Update:** 22. September 2026 (Monatsreview-Zusatzlauf, **User-angefordert** „kompletter Analyse-Run" — **Erstaufnahme Bing Ads (Microsoft Advertising) ins Reporting**. Bericht `docs/seo-monatsreview-2026-09-22.md`. Bing Ads live seit September, Pilotmaßstab: **28,16 € / 8 Klicks / 282 Impr. / 0 Conversions** + **UET-Tracking-Defekt** (Konto-Warnung). Persistenter Kampagnen-Status-Block unten um Bing Ads erweitert; künftig eigener Paid-Kanal im Weekly/Monthly. **Neue Browser-Regel:** login-gebundene Quellen im internen Browser, sofern nicht in Chrome eingeloggt — dort eingeloggt: Microsoft Advertising ✅, AlwaysData ✅; offen: Clarity-Dashboard (Session abgelaufen), GSC (Google-Konto ohne Property-Zugriff). Frisch 22.09.: SSR **67/67**, Clarity-Dashboard 30T **3.099 Sess./Dead-Click 13,46 %/Edge 48,6 %** (nach User-Login intern) + Funnel 0,62 %→0 % E2E, Clarity-API 3T 236 Sess., AlwaysData Sep MTD 14.966 (Pace ~20,4k) / **YTD 100.446 (>100k)**, Wettbewerbs-Platz-1 (neuer Player PC-COLLEGE mit Bildungs-Award), neuer AI-Referrer **Gemini** 11. GSC live 22.09. (interner Browser, berechtigtes Konto via **`authuser=1`** — Standard-Konto `thenewworkacademy@gmail.com` hat keinen Property-Zugriff): 88,1 % (74/84, seit 04.09. eingefroren) + 3M **2.240 Kl./191.000 Impr./Pos. 8,2** (neue Bestposition). **Review vollständig frisch, nichts übernommen.** Phase 3 aktiv, DoD **4/8**, Risiko 🟡. **Alle drei Paid-Kanäle schwach** (Google Ads + Outbound eingeschlafen, Bing Ads ohne Conversion-Messung). Keine Code-Pushes, keine neuen Crons. Vorher: 17. September 2026 (Monatsreview-Zusatzlauf, **User-angefordert** „mach trotzdem heute" — 2.-Mittwoch-Guard bewusst übersprungen. Erstmals seit dem 02.09.-Original wieder **alle Kernquellen vollständig frisch** belegt: GSC + AlwaysData + Clarity-Dashboard 30T live via Chrome-Login (nicht aus Baseline übernommen). Phase 3 aktiv, kein Wechsel; DoD **4/8** unverändert; Risiko 🟡. Bericht `docs/seo-monatsreview-2026-09-17.md`. Frisch bestätigt: Organik-Allzeithoch GSC 3M **2.240 Kl./187.000 Impr./Pos. 8,3**; Indexierung **88,1 %** (74/84, GSC-Bericht seit 04.09. nicht neu gecrawlt, Restweg ~1 Seite); Clarity 30T **3.032 Sess. / Dead-Click 13,85 % / Edge 47,5 %** (B2B); Funnel Content→Angebot **0,61 %→0 % E2E** (CTA-Brücke feuert nur 4×/30T); **SEA + Outbound eingeschlafen** (0 cpc/email im 30T-Referrer-Fenster); Wettbewerbs-**Platz-1** gehalten; LLM zitiert Lizenz-, nicht Trainingspreis (GEO-Preislücke besteht fort); SSR 67/67; CWV-Score 83/100 (INP 220 ms gelb). **Keine neuen Crons, kein Push** (Engpass = Backlog user-gebundener Aktionen). Nächster regulärer voller Monatsreview 14.10. Vorher: 16. September 2026 (Phase-Conductor-Lauf: Schritt-0-Guard bestanden — heute Tag 16, Mittwoch = 3. Mittwoch (15.–21.). Phase 3 aktiv, kein Wechsel; DoD **4/8** unverändert; Risiko 🟡. **Keine Aktion (kein neuer Cron).** A6 (nächste offene Maßnahme) wirkt weiter messbar — Indexierung **88,1 %** (74/84, Weekly-Audit 14.09.), an der 90-%-Schwelle, Restweg rein inhaltlich (~1 Seite); A6 bleibt bewusst cron-los (Links live seit `e5902c8`, Weekly-Audit trackt Coverage). D1–D5 sind >14 Tage 🔵 offen ohne Cron, aber allesamt user-gebunden/off-repo (Account+Captcha, Outreach-Versand, Verzeichnis-Einreichung) → kein Automatisierungs-Loch, kein Sicherheitsnetz-Cron; ein Draft-Cron würde nur den bestehenden Backlog aufblähen. Engpass unverändert = Backlog user-gebundener Aktionen (C4/C1-Push+Setup, D1–D4, B3b/B3c-Freigaben, Snippet-/Protected-Page-Push, Teams-Webhook-401-Reauth seit 03.08. = 44 Tage). Keine Notification (nichts Neues erfordert User-Handlung, das nicht bereits vom Weekly-Audit/Monatsreview eskaliert wäre). Organik-Allzeithoch gehalten (GSC 3M 2.220 Kl./185.000 Impr./Pos. 8,3; SSR 67/67; Protected 5/5). Nächster Conductor-Lauf regulär Mi 07.10.2026 (23.09./30.09. vom Guard abgebrochen). Vorher: 10. September 2026 (Monatsreview-Misfire-Guard: Monthly-Cron `30 10 8-14 * 3` feuerte erneut — heute Do 10.09., einen Tag nach dem kanonischen 2.-Mittwoch-Lauf 09.09. **Kein neuer Report, keine neue Cron, kein Push** (Doktrin wie 08.09.-Guard). Headless frisch bestätigt: SSR **67/67 ✅ (0 🔴)**; Clarity-API 3T **453 Sess. / Dead-Click 11,48 %** (leicht runter, weiter >10 %, organisches ArticlePopup-Zickzack) / Edge 56 % B2B / DACH 91 % / SEA-Einsprung korrekt auf Startseite (0 auf /wissen/) / Teams-LLM-Referrer 50; Wettbewerbs-**Platz-1** gehalten; **Trainings-Preis weiter nicht LLM-zitierbar** (GEO-Lücke). DoD **4/8** unverändert, Phase 3 aktiv. Log: `seo-status-log.md` 10.09. Nächster intendierter voller Monatsreview 14.10. Vorher: 9. September 2026 (Monatsreview 2.-Mittwoch, `docs/seo-monatsreview-2026-09-09.md`: Phase 3 aktiv, kein Wechsel; DoD **4/8** unverändert. Kanonischer 2.-Mittwoch-Lauf, bestätigt 02.09./07.09.-Baseline. Heute frisch (headless): SSR **67/67 ✅ (0 🔴)**; Clarity-API 3T **431 Sess. / Dead-Click 12,79 %** (wieder > 10 %, organisches ArticlePopup-Zickzack) / Edge 57 % B2B; Wettbewerbs-**Platz-1** für Vergleichsabfrage bestätigt; LLM zitiert Lizenzkosten aus eigener Quelle, **Trainings-Preis weiter nicht zitierbar** (GEO-Lücke). Übernommen (login-gebunden, headless n. v.): GSC Indexierung **88,1 %** (74/84), 3M **2.160 Kl./178.000 Impr./Pos. 8,4** (Allzeithoch); AlwaysData Aug 18.142, YTD ~89.700; Funnel Content→Angebot ~0 % E2E; Outbound eingeschlafen. **Keine neuen Crons, kein Push** (Engpass = Backlog user-gebundener Aktionen). Nächster voller Monatsreview 14.10. Vorher: 2. September 2026 (Monatsreview 09/2026, `docs/seo-monatsreview-2026-09.md`: Phase 3 aktiv, kein Wechsel; DoD **4/8** (#1 erstmals an der Schwelle). Kernbefunde: (1) **Organik-Allzeithoch** — GSC 3M **2.070 Klicks / 169.000 Impr. / Pos. 8,4** (+6,7 % Klicks seit 24.08., beste Position je); SSR 67/67 (0 🔴, recheck.sh-Workaround, audit-live.sh weiter nicht im Mount); Protected 5/5. (2) **Indexierung an der Zielschwelle** — bereinigte Basis **75/84 = 89,3 %** (+4,2 pp seit 24.08.; A6-Summe eingereicht **15**, −4), Restweg zu 90 % rechnerisch **eine Seite**. (3) **LLM-Kanal zieht an** — AIPlatform 7→17/7T (+143 % W/W), Wettbewerbs-Platz-1 gehalten, Trainings-Preis in LLM-Antworten weiter nicht zitierbar. (4) **Funnel-Bruch Content→Angebot unverändert ~0 % E2E** (CTA-Brücke feuert 2×/7T, ↑ von 1). (5) **Outbound eingeschlafen** (LP /sml ~0 Sessions, 0 Conv. über gesamte Laufzeit) → Entscheidung überfällig. Conv-Rate ~2,7 % stabil. AlwaysData August final 18.142 (−19,38 % vs Juli 22.503 = Paid/Outbound-Pullback, nicht Organik), YTD Jan–Aug ≈ 86.454. **Keine neuen Crons** (Snippet-Fix- + 2.-CTA-Touchpoint- + Dead-Click-Drafts existieren bereits, Rest user-gebunden → Redundanz vermeiden, Conductor-Doktrin). Nächster Monatsreview 14.10., nächster Conductor 16.09. Vorher: 1. September 2026 (Phase-Conductor-Lauf: Phase 3 aktiv, kein Wechsel; DoD **4/8**; Risiko 🟡. **Keine Aktion (kein neuer Cron).** Nächste offene Maßnahme A6 wirkt weiter messbar (Indexierung 85,1 %, Summe nicht-indexiert submitted 19; Ziel 90 %, Restweg rein inhaltlich), bleibt bewusst cron-los (Links live seit `e5902c8`, Weekly-Audit trackt Coverage). Scheduler-Check: aktive SEO-Crons = Weekly-Audit + Monthly-Review + Conductor; Funnel-/Pattern-Crons planmäßig gelaufen + selbst-deaktiviert. Engpass unverändert = Backlog user-gebundener Aktionen (C4/C1-Push+Setup, D1–D4, B3b/B3c-Freigaben, Protected-Page-CTR-Push, Teams-Webhook-401-Reauth seit 03.08. = 29 Tage) — kein Automatisierungs-Loch, daher kein Sicherheitsnetz-Cron. Nächster Conductor-Lauf: Mi 16.09.2026. Vorher: 26. August 2026 (Phase-Conductor-Lauf: Phase 3 aktiv, kein Wechsel; DoD **4/8**; Risiko 🟡. **Keine Aktion (kein neuer Cron).** A6 wirkt messbar — Summe nicht-indexierter eingereichter Seiten 19 (−1 seit 20.08.), Indexierung 85,1 % (+1,2 pp). Engpass unverändert = Backlog user-gebundener Aktionen. Nächster Conductor-Lauf 02.09.2026. Vorher: Monatsreview-Zusatzlauf 08/2026, `docs/seo-monatsreview-2026-08-26.md`: Phase 3 aktiv, kein Wechsel; DoD **4/8** unverändert. Kernbefunde: (1) **Organik-Allzeithoch** — GSC 3M **1.960 Klicks / 156.000 Impr. / Pos. 8,5** (+18 % Klicks seit 12.08.-Review, beste Position je); SSR **84/84** (curl-Vollprüfung, 0 🔴); Protected 5/5. (2) **Indexierung bester Wert je** auf bereinigter Basis **74/87 = 85,1 %** (+1,2 pp seit 20.08., A6-Summe submitted −1 auf 19) — Ziel 90 % in Reichweite, Restweg rein inhaltlich. (3) **Funnel-Bruch Content→Angebot unverändert** (Stufe 1 1.738 → Stufe 2 5 = 0,29 % → 0 % E2E), aber Angebots-CTA-Brücke jetzt live auf allen 4 Goldenen Pages (Commit 002098a) + feuert erstmals (1×/7T) → Wirkungsmessung läuft. (4) **Kanal-Verschiebung:** SEA cpc 134→186/30T (+39 %), **Outbound Email 67→20/30T (−70 %, eingebrochen, 0 Conv.)**, LLM AIPlatform 60 (gehalten). (5) Conv-Rate ~2,4 % stabil. **Keine neuen Crons** (Pattern-Transfer-Draft heute erzeugt, Brücke bereits live → Redundanz vermeiden; Engpass = Backlog user-gebundener Aktionen). Nächster Monatsreview 09.09., nächster Conductor 02.09. Vorher: 19. August 2026 (Phase-Conductor-Lauf: Phase 3 aktiv, kein Wechsel; DoD **4/8**; Risiko 🟡. **Keine Aktion (kein neuer Cron).** Kontroll-Befund geklärt: der im Monatsreview angekündigte Cron `copilotenschule-clarity-fix-microsoft-copilot-lizenzen` (geplant 19.08.) ist nicht im Scheduler, sein Deliverable existiert aber bereits als `docs/drafts/protected-page-diff-microsoft-copilot-lizenzen-2026-08-12.md` (vom Monatsreview erzeugt) → kein Ersatz-Cron (Draft fertig, Rest = user-gebundener Protected-Page-Push). Zweiter Funnel-Cron `copilotenschule-pattern-transfer-2026-08-26` aktiv & im Soll. A6 bewusst ohne Cron (Weekly-Audit trackt, Links live seit `e5902c8`). Einziger >7-Tage-Dauerpunkt: Teams-Webhook-401 seit 03.08. (additiv/user-gebunden, vom Weekly-Audit eskaliert). Engpass unverändert = Backlog user-gebundener Aktionen. Organik Rekord: GSC-Snapshot 14.08. Klicks 1.740/3M, Impr. 140.000, Pos. 8,7; SSR 67/67; Protected 5/5=200. Nächster Conductor-Lauf 02.09. Vorher: 12. August 2026 (Monatsreview 08/2026, `docs/seo-monatsreview-2026-08.md`: Phase 3 aktiv, kein Wechsel; DoD **4/8** unverändert. Kernbefunde: (1) Organik-Rekord — GSC 3M **1.660 Klicks / 134.000 Impr. / Pos. 8,8** (beste je, +311 % Klicks seit Juni-Review); SSR 67/67; Protected 5/5=200. (2) **LLM-Traffic erstmals als eigener Kanal messbar** — Clarity-Kanal AIPlatform 61 Sess./30T + ChatGPT-Referrer 39–42 → GEO zahlt (DoD #4 untermauert). (3) **Funnel-Bruch Content→Angebot bleibt der teuerste offene Befund**: Stufe 1 Wissens-Artikel 1.621 Sess. → Stufe 2 Angebot nur 3 (0,19 %) → 0 % E2E. (4) Conv-Rate erholt auf ~2,2 % (von ~0,42 %). (5) Indexierung stagniert bei **64,9 %**, A6-Summe 28 (+3 M/M). Zwei Folge-Crons angelegt: `copilotenschule-clarity-fix-microsoft-copilot-lizenzen` (19.08., Bremse-Fix-Draft) + `copilotenschule-pattern-transfer-2026-08-26` (26.08., Angebots-CTA-Brücke auf Goldene Pages). Engpass unverändert = Backlog user-gebundener Aktionen. Nächster Monatsreview 09.09. Vorher: 5. August 2026 (Phase-Conductor-Lauf: Phase 3 aktiv, kein Wechsel; DoD **4/8**; Risiko 🟡. **Keine Aktion (kein neuer Cron)** + Housekeeping: Tabellenstatus B3b/B3c von 🔵→⏳ korrigiert (Drafts existieren nachweislich seit 06.07., Plan war veraltet). Kein A6-Recheck-Cron: A6-Links sind gebaut+gepusht+live, Restarbeit = passives Google-Indexieren der 4 sauberen Nachzügler (kein Cron kann das erzwingen); A6-Coverage wird bereits vom Weekly-Audit getrackt → separater Cron wäre Redundanz. Engpass unverändert = Backlog user-gebundener Aktionen (C4-Push, D2/D3/D4-Versand, B3b/B3c-Review+Freigaben, D1-Account, C1-API-Key, NEU: Teams-Reporting-Webhook seit 03.08. HTTP 401). Organik stark: GSC 04.08. Klicks 1.540/3M, Impr. 124.000, Pos. 9,0; SSR 67/67; Protected 5/5=200. Nächster Conductor-Lauf 19.08. Vorher: 20. Juli 2026 (B4-Trust-Signal-Verifikationslauf: Cron `copilotenschule-seo-b4-trust-signals-prep` fand die Skill-Vorbedingungen bereits überholt — B4 wurde am 11.06. per expliziter User-Entscheidung OHNE Logo-Freigabe-Mails gebaut (Risiko dokumentiert) und war laut Plan seither zum reinen Verifikationslauf degradiert. Heute live verifiziert: `CustomerLogos.tsx` auf `main`=`origin/main`, in `Index.tsx` + `UeberUns.tsx` eingebaut, im pre-gerenderten HTML beider Seiten sichtbar (Text-Fallback-Badges, da weiterhin keine echten Logo-SVGs unter `public/images/customer-logos/` abgelegt sind — Fallback funktioniert wie designed, kein Fehler). B4 → ✅ erledigt gesetzt, kein Push-Stau, kein neuer Cron. DoD-Score unverändert 4/8 (B4 zählt nicht direkt auf die 8 Kriterien ein). Vorher: 15. Juli 2026 (Phase-Conductor-Lauf: Phase 3 aktiv, kein Wechsel; DoD **4/8**; Risiko 🟡. Keine Aktion — Roadmap im Soll. A6-Recheck-Cron heute gefeuert (parallel), Vorbedingung erfüllt (Links seit 01.07. live, 3/6 Nachzügler indexiert). Kein neuer Cron: Engpass bleibt der Backlog user-gebundener Drafts (C4-Push, D2/D3/D4-Versand, B3b/B3c-Review, D1-Account, C1-API-Key), kein Automatisierungs-Loch. Dead-Click seit 13.07. entspannt (8,62 %, unter Schwelle) → kein roter Flag. Nächster Conductor-Lauf 05.08. Vorher: 13. Juli 2026 (Wöchentlicher Audit: SSR 67/67 ✅ (0 🔴, DoD #2). GSC organisch weiter stark: Klicks 1030→**1110** (+7,8 % W/W), Impr. 84.600→**90.600** (+7,1 %), Pos. 9,4→**9,3**. Indexierung unverändert **60/93 = 64,5 %**, A6-Summe nicht-indexiert (gecrawlt 10 + gefunden 11) = **21** unverändert (GSC-Report seit 30.06. eingefroren → A6-Recheck-Cron 15.07.). Traffic-Mix: Organic ~602 (+9 %), **SEA cpc 59→82 (+39 %)** mit korrekten Zielseiten (0/82 auf /wissen/), Outbound email 38→36 flat & weiter 0 Conv. (>3 Wochen → LP-CTA-Überarbeitung überfällig). **Dead-Click entspannt: API 3T 8,62 % erstmals wieder unter 10 %-Schwelle** (Dashboard 7T 10,97 %, knapp drüber) → keine neue Eskalation, Treiber weiter organisch (ArticlePopup, Fix-Draft seit 17.06. unverpusst). Conversion-Rate ~0,42 %, kein Defekt. Protected Pages 5/5 = 200. Phase 3 bleibt aktiv, DoD 4/8. Kein Push, keine src/-Änderung. Vorher: 9. Juli 2026 (C1/C2-Technik-Draft-Cron: **C2 (Cache-Control) ist bereits seit 03.02.2026 live** in `public/.htaccess` — Plan-Eintrag war veraltet, heute live-verifiziert (`curl -I`: Assets `max-age=31536000, immutable`, HTML `no-cache`) → auf ✅ erledigt gesetzt. **C1 (PageSpeed-Quota) real offen**, aber anders als gedacht: das PageSpeed-Modul wurde seit der 27.05.-Prompt-Überarbeitung still aus dem täglichen Health-Check entfernt (CWV-Scores fehlen seither dauerhaft) statt das Quota-Problem zu lösen. Lösungsvorschlag im Draft (`docs/drafts/c1-c2-technik-2026-07-09.md`): eigener API-Key + reduzierte Frequenz, betrifft `website-health-check`-Tooling außerhalb dieses Repos, erfordert User-Setup. C1 → ⏳ Entwurf 09.07. Draft-only, kein Push, keine src/-Änderung. Phase 3 bleibt aktiv, DoD 4/8. Vorher: 6. Juli 2026 (Wöchentlicher Audit: **A6 wirkt erstmals messbar** — GSC-Index-Bericht endlich neu gecrawlt (30.06., vorher seit 12.06. eingefroren): Indexierung **55/92 → 60/93 = 64,5 %** (+4,7 pp), Summe nicht-indexiert (gecrawlt+gefunden) **25 → 21** (−4). Regel „Summe sinkt → A6 weiter so". GSC 3M organisch weiter stark: Klicks 762→**940** (+23 %), Impr. 64.600→**78.000** (+21 %), Pos. 9,7→**9,5**. SSR 67/67 ✅ (0 🔴, DoD #2). **NEU: SEA (cpc) gestartet** — 6 Sessions/7T, Zielseiten-Check 0/6 auf /wissen/ ✅ korrekt. Outbound skaliert 21→55 Sess., weiter 0 Conversions. Dead-Click rückläufig (17 %→13,33 % API, 15 %→10,27 % 7T) aber knapp über 10 %-Schwelle — organischer ArticlePopup-Treiber, Fix-Draft seit 17.06. unverpusht. Protected Pages alle 200. Phase 3 bleibt aktiv, DoD 4/8. Kein Push, keine src/-Änderung. Vorher: 1. Juli 2026 (Phase-Conductor-Lauf: Phase 3 aktiv, kein Wechsel; DoD **4/8**; Risiko 🟡. Kernbefund: Engpass ist kein Cron-Loch, sondern ein **Backlog fertiger, unversendeter/ungebauter Drafts** (A6-Links seit 16.06. nie gebaut, C4-Schema-Push offen, D3-Outreach nicht versendet, ArticlePopup-Dead-Click-Fix seit 17.06. unverpusht). Sicherheitsnetz-Aktion: A6-Recheck-Cron `copilotenschule-seo-index-coverage-recheck` **re-armed auf 15.07.** (hatte sich nach dem 30.06-one-time-Lauf selbst deaktiviert → A6 stand ohne aktiven Cron). Phase 4 (Off-Page) Vorbedingung „ab 25.06." jetzt erreicht — D2/D3/D4-Drafts existieren, warten auf User-Versand; D5 noch ohne Draft (Kandidat nächster Lauf). Kein neuer Draft-Cron (Draft-Stau nicht aufblähen). Kein Push, keine src/-Änderung. Positiv: GSC organisch Klicks +23 % W/W, Impr. +18 %, Pos. 9,8→9,7. Vorher: 30. Juni 2026 (A6 Index-Coverage-Recheck-Cron: Indexierung unverändert 55/92 = 59,8 % (GSC-Report weiter Stand 12.06.). **Kernbefund: die additive A6-Verlinkung aus dem Draft 16.06. wurde nie umgesetzt** — Zielslugs erscheinen nur in App.tsx+articles.ts, kein einziger geplanter In-Body-Link existiert in `src/`. Von 13 A6-Zielseiten sind 7 indexiert; 6 stehen „gefunden/unbekannt – nicht gecrawlt" (noch nie gecrawlt, keine Qualitätsablehnung). Am 30.06. rein additiv nachgefasst: IndexNow 6 URLs HTTP 200 + 6 GSC-Indexierungsanfragen. A6 bleibt ⏳ offen → Empfehlung: A6-Draft freigeben, damit die Links gebaut werden. Kein Push, keine src/-Änderung, Protected Pages unberührt. Vorher: 29. Juni 2026 (Weekly-Audit: SSR 67/67 ✅ (0 🔴, DoD #2 stabil), GSC organisch Klicks +23 % W/W (762/3M), Indexierung 55/92 = 59,8 % unverändert (gecrawlt/gefunden-nicht-indexiert konstant 25 — 3. Woche, GSC-Index-Report seit 12.06. nicht neu gecrawlt → A6-Recheck-Cron 30.06.). Erstes Audit mit 5c-Segmentierung: Outbound (email) 21 Sess./7T (~4,7 %, sehr niedrig-engagiert, 0 Conversions), SEA noch nicht gestartet. **Dead-Click re-eskaliert auf 15–17 % (≥10 %-Schwelle), Treiber organisch (globales ArticlePopup, NICHT Kampagne) — Fix-Draft seit 17.06. unverpusht.** Phase 3 bleibt aktiv. Vorher: 24. Juni 2026 — C4-Draft-Cron: Schema-Konsolidierungs-Entwurf erstellt — `docs/drafts/c4-schema-konsolidierung-2026-06-24.md`, C4 → „⏳ Entwurf 24.06.". Kernbefund: doppelte `@id`-Knoten + 404-Logo `og-image.jpg`. Draft-only, kein Push. Phase 3 bleibt aktiv. Vorher: 17. Juni 2026 — Phase-Conductor-Lauf: C1/C2/C4 haben heute die 14-Tage-„vergessen"-Schwelle überschritten (registriert 27.05., ohne Cron). Conductor-Sicherheitsnetz greift → 2 Draft-Crons angelegt: `copilotenschule-seo-c4-schema-konsolidierung-draft` (24.06., Priorität, zahlt auf DoD #1+#3) und `copilotenschule-seo-c1-c2-technik-draft` (09.07., parkiert-technisch). C4/C1/C2 auf „⏳ scheduled". Phase 3 bleibt aktiv, DoD 4/8. Risiko-Hinweis „src/-Änderungen unverpusht" war eine Stale-Narrative und wurde am 29.06. korrigiert: alle Änderungen (CTA-Brücke, B4, Ads-Tracking) sind committet & gepusht/live (git `main`=`origin/main`), kein Push-Stau. Vorher: 16. Juni 2026 — Manuelle Status-Aufnahme „Anschluss-Session": der im Health-Check vom 15.06. gemeldete SSR-Restbug auf 3 /wissen/-Seiten wurde **live verifiziert → Fehlalarm**. `microsoft-copilot-lizenzen` und `copilot-sicherheit-datenschutz` sind vollständig pre-gerendert (Title, Meta, Canonical, Schema, voller Body im Initial-HTML); deckt sich mit Weekly-Audit 15.06. (67/67 ✅, 0 🔴). Konsequenz: **kein Eingriff an gut rankenden Seiten**, stattdessen Pivot zum sicheren additiven Hebel **Index-Coverage** (interne Verlinkung) → neue Maßnahme A6 + Recheck-Cron. Vorher: 11. Juni 2026 — Externer Berater-Review (`seo-berater-review-2026-06-11.md`), SEA-Start KW 25 + Outbound-Mailkampagne.)))))

---

## 📌 Kampagnen-Status (persistent — relevant für Weekly-Audit Schritt 5c)

**Stand 26.06.2026 (User-bestätigt):**
- **Outbound-Cold-Mail:** ✅ LIVE seit **25.06.2026**, läuft **wochentags**. Versanddomain `copiloten-schule.de`, Landingpages unter `/sml/`. → Ab Audit 29.06. Outbound-Segment (email) vom Organic-Segment trennen; `sml_*`-Events + Smartlead-Funnel auswerten.
- **SEA (Google Ads):** ✅ LIVE (erstmals gemessen **06.07.2026**: 6 cpc-Sessions/7T + `sml_jump_paid_click` 14). Zielseiten-Check 06.07.: 0/6 auf /wissen/ → korrekt auf Trainings/Konfigurator/LPs. → Ab jetzt utm_medium=cpc jede Woche segmentieren + Drift-Check. **Stand 22.09.: eingeschlafen** (kein gclid/cpc im 30T-Referrer-Fenster, pausiert/gedrosselt).
- **SEA (Bing Ads / Microsoft Advertising):** ✅ LIVE seit **September 2026** (erstmals ins Reporting genommen 22.09.). 1 Suchkampagne „Website traffic-Search-1", 15 €/Tag, Gebotsstrategie Auto max. Klicks. Stand 22.09. (MTD = Gesamtlaufzeit): **28,16 € / 8 Klicks / 282 Impr. / CTR 2,84 % / Ø-CPC 3,52 € / 0 Conversions**. ⚠️ Konto meldet **UET-Conversion-Tracking-Defekt** („keine Conversions in 7 Tagen") → vor Bewertung/Skalierung fixen. **Datenquelle: internes Browser-Portal `ui.ads.microsoft.com` (eingeloggt).** → Ab jetzt in jedem Weekly-/Monthly-Report als eigener Paid-Kanal führen: Spend/Klicks/Impr./CTR/CPC/Conversions (MTD) + Zielseiten-Drift-Check (0 auf /wissen/) + msclkid-Segmentierung, wo möglich.
- **CTA-Brücke (`content_cta_click`):** ✅ live seit 12.06. (Live-Check 26.06. bestätigt). Firings beobachten — 0 über 7T trotz 2 Wochen live = Klick- oder Tracking-Lücke prüfen.

*Der ursprüngliche Skill-Kontext „SEA + Outbound ab KW 25" war verfrüht; maßgeblich ist dieser Block. Verlauf/Details: `clarity-insights.md`.*

---

## 🔐 Browser-/Login-Map (maßgeblich für alle Cron-Datenabrufe, Stand 22.09.2026)

**Regel:** Login-gebundene Quellen im **internen Browser** (`mcp__Claude_Browser__*`) ziehen, sofern nicht in Chrome eingeloggt. Reihenfolge: interner Browser → Chrome (falls dort eingeloggt) → sonst letzten Log-Wert übernehmen + als „übernommen" markieren.

| Quelle | Interner Browser | Zugriffs-Detail |
|---|---|---|
| **Microsoft Advertising (Bing Ads)** | ✅ eingeloggt | `https://ui.ads.microsoft.com/campaign/vnext/overview` → „Alle Kampagnen" → Datumsbereich „Dieser Monat" → Tabelle Gesamtsumme |
| **AlwaysData** | ✅ eingeloggt | `https://admin.alwaysdata.com/analytics/?site=989873` |
| **Clarity-Dashboard** | ✅ eingeloggt (Session kann ablaufen → ggf. neu einloggen) | `https://clarity.microsoft.com/projects/view/wxppg5394j/dashboard?date=Last%2030%20days` |
| **GSC** | ✅ eingeloggt, **braucht `authuser=1`** | Standard-Konto `thenewworkacademy@gmail.com` hat KEINEN Property-Zugriff; das berechtigte Konto liegt auf **`authuser=1`** → an jede GSC-URL `&authuser=1` anhängen. Basis „Alle eingereichten Seiten": `…/index?resource_id=sc-domain%3Acopilotenschule.de&pages=ALL_SUBMITTED_URLS&sitemap&authuser=1` |
| **Clarity-API** (Standard-Metriken 3T) | — (Script, kein Browser) | `bash ~/Documents/Cowork Bereich/website-health-check/scripts/fetch-clarity-data.sh --days 3` |
| **SSR** | — (Script) | `bash …/seo-monitoring/recheck.sh 2026-05-04` |

---

## Zielbild (Definition of Done für das Gesamtprojekt)

Diese 8 Messwerte gelten als „erfüllt" für den Block aus dem ursprünglichen Maßnahmenkatalog:

1. Indexierungsquote (GSC) ≥ **90 %** — **neue Messbasis seit 20.08.2026, siehe unten** (Stand 02.09.: **89,3 %** = 75/84, an der Schwelle; 26.08.: 85,1 %; 20.08.-Ref. 83,9 %)
2. SSR-Audit „vollständig kaputt" 🔴 ≤ **5** URLs (Stand 27.05.: 38 → **0 🔴 am 15.+16.06., live verifiziert → ✅ ERFÜLLT**)
3. SEO-Score laut Health Check ≥ **75 / 100** (Stand: 42)
4. GEO-Score stabil ≥ **80 / 100** (Stand: 82 — gewahrt)
5. Top-3-Klick-Bringer aus GSC: ≥ **5 verschiedene URLs** (Stand: 12 Queries, aber konzentriert auf wenige Pages)
6. „Microsoft Copilot Training Empfehlung beste Anbieter Deutschland 2026" in Top 3 (Hub-Artikel B2 live + pre-gerendert, rankt lt. Monatsreview 10.06. #1 → **wahrscheinlich erfüllt**, GSC-Bestätigung ausstehend)
7. Externer Listicle-Erwähnung (mod-education / ki-trainingszentrum / cmt) ≥ **1**
8. ProvenExpert-Profil mit ≥ **15 Bewertungen**

### Messvorschrift DoD #1 — Indexierungsquote (gültig ab 20.08.2026)

Bis August 2026 wurde die Quote über **„Alle bekannten Seiten"** gemessen. Diese Basis
ist unbrauchbar als Steuerungsgröße: Sie enthält Weiterleitungs-URLs, kanonische
Alternativen, robots-blockierte Seiten und jede Alt-URL, die Google je gesehen hat.
Der Nenner wächst also durch Dinge, die gar nicht indexiert werden *sollen* — die Quote
sank im Juli/August, obwohl die Zahl indexierter Seiten stieg.

**Verbindliche Messung ab sofort:**

```
GSC → Indexierung → Seiten → Filter "Alle eingereichten Seiten"

Indexierungsquote = Indexiert / (Indexiert + Nicht indexiert − Gated-PDF-Assets)
```

- **Basis** ist ausschließlich die eingereichte Sitemap — also die URLs, die indexiert
  werden sollen. Redirects, kanonische Alternativen und robots-Blocks stehen dort
  ohnehin nicht mehr drin (Redirect-Guard in `scripts/generate-sitemap.js`, seit 20.08.).
- **Abgezogen** werden die 6 gated PDF-Leitfäden unter `/downloads/`. Sie stehen bewusst
  in der Sitemap, damit LLMs den Inhalt crawlen dürfen, sind aber keine Ranking-Zielseiten.
- **Nicht** abgezogen wird irgendetwas anderes. Wer den Nenner weiter schrumpft,
  schönt die Zahl.

**Referenzwert bei Umstellung (20.08.2026, GSC-Stand 17.08.):**

| Basis | Indexiert | Nicht indexiert | Quote |
|---|---|---|---|
| Alle bekannten Seiten (alt) | 75 | 38 | 66,4 % |
| Alle eingereichten Seiten | 73 | 20 | 78,5 % |
| **Eingereicht ohne PDFs (gültig)** | **73** | **14** | **83,9 %** |

Die 20 nicht indexierten eingereichten Seiten sind ausschließlich „Gefunden – zurzeit
nicht indexiert" (14, davon 6 PDFs) und „Gecrawlt – zurzeit nicht indexiert" (6).
Damit ist der verbleibende Rückstand auf 90 % rein inhaltlich begründet, nicht technisch —
er wird über Content-Qualität und Autorität geschlossen, nicht über Sitemap-Kosmetik.

---

## Maßnahmen-Übersicht (Status pro Maßnahme)

Aus dem ursprünglichen Maßnahmenkatalog [`seo-massnahmenkatalog-2026-05-27.md`](seo-massnahmenkatalog-2026-05-27.md):

| Code | Maßnahme | Status |
|---|---|---|
| A1 | Pre-Rendering-Audit | ✅ erledigt 27.05. (`outputs/audit-live.sh`, baseline-log: `seo-audit-2026-05-27.md`) |
| A2 | Pre-Render-Fix (Helmet-Downgrade) | ✅ erledigt — 71/72 ✅, 0 🔴 (bestätigt 01.06.) |
| A2.1 | Pre-Render-Iteration (concurrency:1) | ✅ erledigt 27.05. — nicht mehr nötig (0 🔴) |
| A3 | Title-Suffix-Duplikat | ✅ erledigt 27.05. (5 → 0) |
| A4 | Sitemap/reactSnap/Routes sync | ✅ erledigt 27.05. (validate-seo erweitert) |
| A4.1 | Sitemap-lastmod aus echten Daten | ✅ erledigt 27.05. (Shallow-Clone-Fix) |
| A5 | IndexNow im Deploy automatisieren | ✅ erledigt 27.05. (bereits in deploy.yml) |
| A6 | Interne Verlinkung für Index-Coverage (rein additiv, kein Eingriff in Bestandsinhalte) | ⏳ Entwurf 16.06. (`docs/drafts/index-coverage-interne-verlinkung-2026-06-16.md`). **Recheck 30.06.: additive Links NIE umgesetzt** (Repo-grep: Zielslugs nur in App.tsx+articles.ts, kein In-Body-Link). 7/13 Zielseiten dennoch indexiert, 6 weiterhin „gefunden/unbekannt – nicht gecrawlt" → am 30.06. via IndexNow (HTTP 200) + 6 GSC-Requests nachgefasst. **Bleibt offen, bis Draft freigegeben + Links gebaut sind.** Kein „gecrawlt-nicht-indexiert"-Ziel → keine inhaltliche Aufwertung nötig. **Conductor 01.07.:** Recheck-Cron re-armed auf 15.07. **01.07. UMGESETZT (User-Auftrag „Mache A6"):** 16 additive In-Body-Links in 13 nicht-geschützten Quellseiten gebaut → alle 10 Link-Waisen jetzt je 2 Inbound; Vite-Build sauber; Protected Pages ausgespart. Wartet nur noch auf User-Push + IndexNow-Ping + Indexierung. Status daher ⏳ (→ ✅ sobald Recheck 15.07. Indexierung bestätigt). **Recheck 15.07.:** Links bestätigt live (Commit `e5902c8` auf `main`/`origin/main`, Stichproben zeigen Links im Live-HTML). **9/13 Zielseiten jetzt indexiert** (↑ von 7/13). 4 Nachzügler (`copilot-pages-loop-notebooks-sharepoint-workflows`, `microsoft-copilot-schulung-online`, `copilot-agent-mode-word-excel-powerpoint`, `copilot-chat-free-pernod-ricard`) technisch sauber (HTTP 200, Canonical, Sitemap), erneut per IndexNow + GSC-Request nachgefasst — keiner davon >3 Wochen „gecrawlt-nicht-indexiert", daher keine inhaltliche Aufwertung nötig. **Bleibt ⏳ offen** (nicht 13/13). |
| B1 | Protected-Pages-Liste | ✅ erledigt 27.05. (`docs/protected-pages.md`) |
| B2 | Hub-Artikel Anbieter-Vergleich | ✅ aktiviert 09.06. — Pre-Render bestätigt (HTTP 200, volles Schema), 2 interne Links ergänzt, IndexNow-Ping (`/wissen/copilot-schulungsanbieter-deutschland-vergleich`) |
| B3a | Hub-Artikel EU AI Act August 2026 | ✅ LIVE seit 10.06. (HTTP 200, GSC-Indexierung beantragt). 11.06.: Kannibalisierungs-Fix ggü. `/wissen/ki-schulung-mitarbeiter-pflicht` in src/ (Querverlinkung + Intent-Trennung) — wartet auf Push |
| B3b | Hub-Artikel QCG-Förderung | ⏳ Entwurf 06.07. (`docs/drafts/copilot-schulung-foerderung-qcg-2026.tsx.md` + Deployment-Checklist). Vollständige TSX nach CLAUDE.md-Template, an offiziellen BA-Quellen (§ 82 SGB III) geerdet. **Wartet auf User:** AZAV-Zertifizierungsstatus des Trägers klären + Pflicht-Checkliste + Push. (Conductor 05.08.: Tabellenstatus von 🔵→⏳ korrigiert — Draft existiert nachweislich, war im Plan veraltet) |
| B3c | Hub-Artikel Inhouse-Schulung | ⏳ Entwurf 06.07. (`docs/drafts/copilot-inhouse-schulung-buchen.tsx.md` + Deployment-Checklist). Vollständige TSX (6 Abschnitte, 5 transaktionale FAQs, Schema). **Wartet auf User:** Kunden-Case-Freigabe (Platzhalter `[Kunden-Case: …]`) + Preis-Bestätigung + Pflicht-Checkliste + Push. (Conductor 05.08.: 🔵→⏳ korrigiert) |
| B4 | Trust-Signal-Block Homepage | ✅ erledigt — live verifiziert 20.07. (`CustomerLogos.tsx` auf `main`=`origin/main`, kein Push-Stau; eingebaut in Index.tsx + UeberUns.tsx; im pre-gerenderten HTML beider Seiten bestätigt: Text-Fallback-Badges für alle 6 Referenzkunden + KPI „2.000+ ausgebildete Wissensarbeiter"). Logo-Bilddateien weiterhin nicht abgelegt (bewusste User-Entscheidung 11.06., kein Blocker — Component fällt automatisch auf Text zurück) |
| C1 | PageSpeed-API-Quota lösen | ⏳ Entwurf 09.07. (`docs/drafts/c1-c2-technik-2026-07-09.md`) — Befund: Quota-Problem nicht gelöst, sondern PageSpeed-Modul seit 27.05. still aus dem täglichen Health-Check-Prompt entfernt (CWV-Scores fehlen seither dauerhaft). Lösung: eigener API-Key + reduzierte Frequenz. Betrifft `website-health-check`-Tooling außerhalb dieses Repos, erfordert User-Setup |
| C2 | Cache-Control für Assets | ✅ erledigt — bereits seit 03.02.2026 live in `public/.htaccess` (Commit `bfcff62`), am 09.07. live-verifiziert (Assets `max-age=31536000, immutable`, HTML `no-cache`). Plan-Eintrag war veraltet, kein weiterer Schritt nötig |
| C3 | Sitemap-Generator erweitern | ✅ erledigt 27.05. (Teil von A4) |
| C4 | Schema.org-Konsolidierung | ⏳ Entwurf 24.06. (`docs/drafts/c4-schema-konsolidierung-2026-06-24.md`) — Befund: doppelte/konfligierende `@id`-Knoten (`#martin-lang`, `#organization`), `www`/non-`www`-Mismatch, **veraltetes 404-Logo `og-image.jpg`** (Rest der 09.06.-Teilerledigung). Diff-Plan in 3 Pässen, Protected Pages in Pass 1 ausgespart. Nächster Schritt: User-Review + Branch + lokal `build:prerender`. Zahlt auf DoD #1+#3 |
| D1 | ProvenExpert-Profil | 🔵 offen (lange Aufholzeit) |
| D2 | DACH-Weiterbildungsverzeichnisse | 🔵 offen |
| D3 | Listicle-Outreach | 🔵 offen |
| D4 | IHK-Bildungsverzeichnis | 🔵 offen |
| D5 | Yellow-Boat-Gastartikel | 🔵 offen |
| E | Monitoring (täglich) | ✅ läuft (GSC-basiert, scheduled task `websiten-health-check`) |

---

## Phasen-Plan mit if/then-Logiken

### Phase 1 — Stabilisierung & Beobachtung (Woche 28.05. – 04.06.)

**Ziel:** Wirkung der heutigen 3 Deploys messen, ohne weitere Eingriffe.

**Maßnahmen:**
- Nichts pushen außer bei kritischen Fehlern
- Wöchentlicher Audit am Montag 02.06. (automatisch via Cron `weekly-seo-audit`)
- Tägliche Health-Checks via vorhandenem Cron `websiten-health-check`
- D1 vorbereiten: ProvenExpert-Profil anlegen (off-page, kein Code-Risiko)

**Exit-Kriterien (Cron prüft Mo. 02.06.):**

- **IF** SSR-Audit ✅ ≥ 50 (von 71) → Helmet-Downgrade hat geholfen, A2-Iteration ist niedrige Priorität → weiter zu Phase 3 (Content-Block)
- **ELSE IF** SSR-Audit ✅ zwischen 35 und 49 → leichter Fortschritt aber nicht ausreichend → Phase 2 (A2-Iteration)
- **ELSE** SSR-Audit ✅ ≤ 34 (= Status quo oder Verschlechterung) → Race-Condition besteht weiter → Phase 2 (A2-Iteration) mit höherer Priorität

Außerdem:
- **IF** GSC zeigt Indexierungsquote ≥ 55 % am 02.06. → Sitemap-Korrektur greift positiv
- **IF** GSC zeigt Indexierungsquote ≤ 40 % → Re-Indexierungs-Trigger nötig (IndexNow-Massenping)

---

### Phase 2 — A2-Iteration (Woche 04.06. – 11.06.)

**Trigger:** Phase 1 Exit-Kriterien ergeben „A2-Iteration nötig".

**Maßnahme:** In `package.json` → `reactSnap` einfügen: `"concurrency": 1`. Sequenzielle Snapshots verhindern Race-Condition. Plus optional `puppeteer.timeout: 60000` (großzügigeres Timeout pro Page).

**Vorgehen:**
1. Branch `seo/a2-iteration-concurrency` erstellen (lokal, nicht direkt main)
2. Änderung committen: nur `package.json`
3. Push auf main (kein PR-Workflow im aktuellen Setup)
4. CI baut + deployed
5. Audit nach 30 min (Cron-getriggert oder manuell)

**Exit-Kriterien (Cron prüft 1 Woche nach Deploy):**

- **IF** SSR-Audit ✅ ≥ 65 (von 71) → A2 final erledigt → weiter zu Phase 3 (Content-Block) + A5 (IndexNow im Deploy)
- **ELSE IF** SSR-Audit ✅ 50–64 → Verbesserung, aber nicht final → Phase 2b (Wechsel zu modernem Pre-Renderer)
- **ELSE** SSR-Audit ✅ ≤ 49 → reactSnap-Engine ist nicht zu retten → Phase 2b (Wechsel)

### Phase 2b — Pre-Renderer-Wechsel (nur wenn 2 nicht reicht)

**Trigger:** Phase 2 hat das Problem nicht gelöst.

**Maßnahme:** `react-snap` durch `vite-plugin-prerender` oder `@prerenderer/renderer-puppeteer` ersetzen. Moderner, React-18-kompatibel, aktiv gepflegt.

Aufwand: ca. 1 Tag. Höheres Risiko, weil Build-Pipeline-Änderung. Erst bei klarem Bedarf angehen.

---

### Phase 3 — Content-Block (Wochen ab 11.06., parallel)

**Trigger:** Pre-Render-Fix wirkt (≥ 50 ✅) oder Race-Condition akzeptiert.

**Maßnahmen in Reihenfolge:**

1. **B3a — Hub-Artikel EU AI Act August 2026** (zeitkritisch wegen Deadline 02.08.2026)
2. **A5 — IndexNow im Deploy automatisieren** (kleine Infrastruktur-Verbesserung)
3. **D1 — ProvenExpert-Profil** ausbauen (sollte schon laufen aus Phase 1)
4. **B3b — Hub-Artikel QCG-Förderung**
5. **B3c — Hub-Artikel Inhouse-Schulung buchen**
6. **B4 — Trust-Signal-Block Homepage** (sobald Logo-Freigaben da)
7. **D2 — DACH-Verzeichnisse**

Pro Hub-Artikel: vorher CLAUDE.md-Pflichtcheckliste ausführen (Route + reactSnap + Sitemap + articles.ts). Nach Go-Live IndexNow-Ping.

**Exit-Kriterien (monatlicher Review):**

- **IF** B3a + B3b + B3c live UND GSC zeigt Impressionen für „EU AI Act Schulungspflicht" + „QCG Förderung" + „Inhouse Schulung buchen" → Content-Block erfolgreich
- **IF** B3a live, B3b/B3c noch offen → Tempo OK, weiter
- **IF** keiner der B3-Artikel nach 4 Wochen live → Blocker im Workflow, eskalieren

---

### Phase 4 — Off-Page & Trust (Wochen ab 25.06., parallel zu Phase 3)

**Maßnahmen:**

1. **D3 — Listicle-Outreach** an mod-education / ki-trainingszentrum / cmt (Anschreiben-Vorlagen im Strategie-Papier vom 25.05.)
2. **D4 — IHK Nord Westfalen ansprechen**
3. **D5 — Yellow-Boat-Gastartikel** mit Backlink

**Erfolgs-Indikator:**
- Externe Erwähnung in mindestens einem der drei Listicles innerhalb 8 Wochen

---

## Wenn-Situation X eintritt — Sofort-Reaktionen

| Situation | Trigger-Bedingung | Was ich tue |
|---|---|---|
| Ranking-Drop einer Protected Page | Position fällt > 3 Plätze auf einem getrackten Keyword | Sofort-Audit der URL (live + dist-HTML). Bei Title-/Meta-Änderung → `git revert` der letzten Änderung an dieser TSX. |
| Indexierungsquote fällt ≥ 5 Pp. ggü. 7-Tage-Schnitt | GSC zeigt plötzlich weniger indexierte Seiten | Robots.txt prüfen, IndexNow-Massenping, Sitemap erneut einreichen. |
| Apache 5xx-Fehler / Site nicht erreichbar | Daily-Check meldet Verfügbarkeit FAIL | AlwaysData-Status prüfen, Hosting kontaktieren. |
| Build im CI fehlgeschlagen | GitHub Action zeigt rot | Logs lesen, lokal reproduzieren, fixen. Hotfix-Push erlaubt (eine Datei, klare Message). |
| GSC verliert Zugriff (Property-Issue) | GSC-Skript meldet 403/401 | User informieren, manuell verifizieren. Bis Klärung: audit-live.sh als alleiniger Indikator. |
| Mehr als 30 % der Sitemap-URLs auf `<lastmod>TODAY</lastmod>` | Wöchentlicher Audit findet Massen-Update-Optik | `git log`-Logik defekt → Fallback-Map in `generate-sitemap.js` greift nicht → Diagnose nötig. |

---

## Wichtige Quellen (für Cron-Jobs als Referenz)

- **Maßnahmenkatalog:** `docs/seo-massnahmenkatalog-2026-05-27.md` — Word + Markdown
- **Strategie-Papier „Beste Anbieter":** `~/Documents/Cowork Bereich/website-health-check/strategie-beste-anbieter-2026-05-25.md`
- **Protected Pages:** `docs/protected-pages.md`
- **Audit-Script:** `outputs/audit-live.sh` (Repo-Root: `team-copilot-collective`)
- **Audit-Baseline-Log:** `docs/seo-audit-2026-05-27.md`
- **CLAUDE.md des Projekts:** `CLAUDE.md` — Pflicht-Checkliste für neue Seiten
- **Health-Check-Config:** `~/Documents/Cowork Bereich/website-health-check/config.json` v2.0
- **Daily-Check-Prompt:** `~/Documents/Cowork Bereich/website-health-check/SCHEDULED-TASK-PROMPT.md`

---

## Aktive Cron-Jobs (Autopilot)

Diese Cron-Jobs erledigen die Roadmap weitgehend autonom. Jeder einmalige Cron prüft beim Lauf seine Vorbedingung — wenn die noch nicht erfüllt ist, schiebt er sich um 14 Tage. Alle Drafts landen in `docs/drafts/` oder `docs/outreach/` — Pushen + Versenden bleibt User-Aufgabe.

| Cron-ID | Schedule | Maßnahme | Auto-Aktion bei Lauf |
|---|---|---|---|
| `copilotenschule-seo-weekly-audit` | jeden Mo 10:00 (wiederkehrend) | Monitoring | Audit + Status-Log + if/then aus Plan |
| `copilotenschule-seo-monthly-review` | 2. Mi 10:30 (wiederkehrend) | Großer Review | Definition-of-Done-Tabelle + Plan-Anpassung |
| `copilotenschule-seo-phase-conductor` | 1.+3. Mi 11:00 (wiederkehrend) | Orchestrierung | Prüft alle Maßnahmen, schiebt fehlende Crons nach, schließt Roadmap ab |
| `copilotenschule-seo-d1-provenexpert-reminder` | Mi 10.06. 14:00 | D1 ProvenExpert | Reminder + Anleitung |
| `copilotenschule-seo-a2-iteration-prep` | Do 11.06. 10:30 | A2 concurrency:1 | Code-Diff in `docs/drafts/a2-iteration-diff.md`, wenn nötig |
| `copilotenschule-seo-b3a-eu-ai-act-draft` | Mo 15.06. 10:30 | B3a EU AI Act Hub | TSX-Entwurf in `docs/drafts/` |
| `copilotenschule-seo-d3-listicle-outreach` | Mo 22.06. 10:30 | D3 Listicle-Outreach | Guard (11.06.): Drafts existieren seit 09.06. → prüft nur Versand-Status + Kaltakquise-Koordination |
| `copilotenschule-seo-b3b-b3c-hubs-draft` | Mo 06.07. 10:30 | B3b QCG + B3c Inhouse | 2 TSX-Entwürfe |
| `copilotenschule-seo-b4-trust-signals-prep` | ✅ gelaufen Mo 20.07. 10:30 | B4 Trust-Signal Block | Erledigt: Verifikationslauf (B4 war bereits am 11.06. per User-Entscheidung ohne Logo-Freigaben gebaut) — live bestätigt, Status auf ✅ gesetzt, kein neuer Cron |
| `websiten-health-check` | täglich 09:53 (vorhanden) | Tägliches Monitoring | GSC-Snapshot, Indexierung, Tracking-Keywords |
| `copilotenschule-seo-clarity-fix-copilot-in-outlook-nutzen-tipps` | Di 17.06. 10:30 | Anti-Pattern-Fix | Dead-Click-Fix-Diff (lucide-x + backdrop-blur) in `docs/drafts/` |
| `copilotenschule-seo-pattern-transfer-2026-06-24` | Mi 24.06. 10:30 | Best-Practice-Transfer | Umgewidmet (11.06.): Verifikationslauf — CTA-Brücke-Draft wurde vorgezogen (`docs/drafts/pattern-transfer-content-to-offer-cta.md`), Cron prüft Einbau + erste Klick-Daten |
| `copilotenschule-seo-index-coverage-recheck` | Mi 15.07. 10:30 (re-armed 01.07.; 1. Lauf war 30.06.) | A6 Index-Coverage | Prüft, ob die A6-Zielseiten inzwischen indexiert sind; re-pingt IndexNow + stellt GSC-Indexierungsanfrage für Nachzügler. Nur Doku/Drafts, kein Push |
| `copilotenschule-seo-c4-schema-konsolidierung-draft` | Mi 24.06. 10:30 | C4 Schema-Konsolidierung | Befund + Diff-Entwurf in `docs/drafts/`; Protected Pages ausgespart, kein Push. Angelegt 17.06. via Conductor-Sicherheitsnetz (DoD #1+#3) |
| `copilotenschule-seo-c1-c2-technik-draft` | ✅ gelaufen Do 09.07. 10:30 | C1 PageSpeed-Quota + C2 Cache-Control | Erledigt: C2 war bereits seit 03.02. live (nur Doku-Update), C1-Lösungsvorschlag in `docs/drafts/c1-c2-technik-2026-07-09.md`, kein Push. Angelegt 17.06. via Conductor-Sicherheitsnetz (parkiert-technisch) |

**Wenn Cron-Job läuft, aber Vorbedingung nicht erfüllt:** Er schiebt sich um 14 Tage auf einen Retry-Cron mit `-retry`-Suffix, deaktiviert sich selbst. Conductor erkennt das beim nächsten Lauf und entscheidet weiter.

**Conductor-Sicherheitsnetz:** Falls eine Maßnahme aus der Tabelle keinen aktiven Cron mehr hat (z. B. weil ein Cron sich nach 3 Retries ohne Erfolg deaktiviert), legt der Conductor beim nächsten Lauf einen neuen für 7 Tage in der Zukunft an.

## Plan-Abschluss-Bedingungen

Der Conductor deaktiviert sich selbst, sobald **alle 8 Definition-of-Done-Kriterien** aus dem Zielbild erreicht sind. Bis dahin läuft das System weiter, ohne dass du daran denken musst.

Wenn der Conductor sich deaktiviert: ein letzter „Abschluss-Review"-Bericht wird in `docs/seo-abschluss-review.md` geschrieben.

## Update-Konvention

Wenn dieser Plan aktualisiert wird:
- Datum oben aktualisieren („Letzter Update")
- Eintrag in der Maßnahmen-Tabelle (Status auf ✅/⚠️/⏳/🔵 ändern)
- Bei Phasen-Wechsel: aktive Phase oben hervorheben
- Bei strukturellen Plan-Änderungen: Notiz im `seo-status-log.md`
- Bei Cron-Anlage/Deaktivierung: Cron-Tabelle oben aktualisieren

Aktuelle Phase: **Phase 3 — Content-Block** (Phase 1 Exit-Kriterium erfüllt 01.06.2026: SSR ✅ 71 ≥ 50)

**Monatsreview-Update 10.06.2026:** Phase 3 bleibt aktiv, kein Wechsel. DoD-Score 4/8 (von 2–3). Wichtigster neuer Befund: Funnel-Totalbruch Content→Angebot (Stufe 1→2 = 0 %) → Issue „Funnel-Optimierung gesamtsystemisch" eröffnet, Pattern-Transfer-Cron 24.06. adressiert ihn. B2-Hub rankt #1 für die Strategie-Abfrage (DoD #6 wahrscheinlich erfüllt). Dead-Click eskaliert (21,4 %), Fix-Cron 17.06. **Hinweis an Phase-Conductor (17.06.):** C4 (Schema-Konsolidierung) jetzt vorziehen — zahlt auf die größte DoD-Lücke #3 (SEO-Score 42) und auf den Indexierungs-Stau (#1) ein.

**Anschluss-Session-Update 16.06.2026:** Phase 3 bleibt aktiv. Leitprämissen ab jetzt explizit: **(1) Sicherheit** — keine Eingriffe an gut rankenden/indexierten Seiten (Protected Pages + LLM-Top-Performer wie `microsoft-copilot-lizenzen` mit 13,6K Bing-Citations / 6,7K GSC-Impressionen). **(2) Performance** — nur additive, nicht-deployende Hebel.
- **SSR-Restbug = Fehlalarm** (live verifiziert 16.06., DoD #2 erfüllt). Phase 1/2/2b (Pre-Render) sind damit historisch abgeschlossen — Conductor soll sie nicht wieder öffnen.
- **Aktiver Hebel: A6 Index-Coverage** statt SSR. Echtes offenes Thema laut Status-Log = „gecrawlt/gefunden – nicht indexiert" (15.06.: 9 + 16 von 92). Maßnahme: rein additive interne Verlinkung auf die betroffenen Seiten + IndexNow/GSC-Resubmit. Entwurf: `docs/drafts/index-coverage-interne-verlinkung-2026-06-16.md`. Verifikation via neuem Cron `copilotenschule-seo-index-coverage-recheck` (30.06.).
- **C4 (Schema-Konsolidierung)** bleibt vorgemerkt, ist aber das einzige „Live-Seiten"-Thema → nur auf Branch, mit `validate-seo`, Protected Pages im ersten Durchlauf ausgespart.

**Phase-Conductor-Lauf 17.06.2026:** Phase 3 bleibt aktiv (kein Wechsel, DoD 4/8). Sicherheitsnetz ausgelöst: C1, C2, C4 hatten heute die 14-Tage-„vergessen"-Schwelle ohne Cron überschritten (registriert 27.05.). Wie vom Conductor-Lauf 09.06. angekündigt → Draft-Crons angelegt: **C4** (24.06., vorgezogen wg. DoD #1 Indexierung + #3 SEO-Score) und **C1/C2** kombiniert (09.07., parkiert-technisch). D2/D4/D5 bleiben unberührt (Phase-4-Maßnahmen, Vorbedingung „ab 25.06." noch nicht erreicht). D1 (ProvenExpert) bleibt ohne neuen Cron — erfordert User-Account-Anlage (Captcha), Reminder lief bereits 10.06.; in Notification gespiegelt. Risiko: Funnel Stufe 1→2 weiterhin 0 % (inhaltlich offen, Verifikation via Cron 24.06.). ~~src/-Änderungen unverpusht~~ — **Korrektur 29.06.: war Stale-Narrative.** CTA-Brücke Welle 1, B4 Trust-Block und Google-Ads-Tracking sind committet & gepusht/live (git `main`=`origin/main`, 0/0). Kein Push-Stau, kein Engpass.

**Phase-Conductor-Lauf 01.07.2026:** Phase 3 bleibt aktiv (kein Wechsel, DoD 4/8, Risiko 🟡). Phase 4 (Off-Page) läuft seit 25.06. parallel — Vorbedingung „ab 25.06." jetzt erreicht. Sicherheitsnetz ausgelöst: A6-Recheck-Cron `copilotenschule-seo-index-coverage-recheck` hatte sich nach dem 30.06-one-time-Lauf selbst deaktiviert → A6 stand ohne aktiven Cron → **re-armed auf 15.07.** (2. Lauf, prüft die 30.06-GSC/IndexNow-Submissions). Kein weiterer Cron angelegt: der eigentliche Engpass ist kein Automatisierungs-Loch, sondern ein **Backlog fertiger, user-gebundener Drafts** — A6-Verlinkung (nie gebaut, seit 16.06.), C4-Schema (Push offen), D3-Outreach (nicht versendet), ArticlePopup-Dead-Click-Fix (unverpusht seit 17.06.). Der Conductor kann diese regelkonform nicht selbst pushen/versenden → in Notification an User gespiegelt. D2/D3/D4-Drafts warten auf Versand; D5 (Yellow-Boat-Gastartikel) noch ohne Draft, Kandidat für nächsten Lauf falls Backlog abgearbeitet. Positiv & sauber organisch: GSC Klicks +23 % W/W, Impr. +18 %, Pos. 9,8→9,7. Nächster Conductor-Lauf: Mi 15.07.2026, 11:00.

**Phase-Conductor-Lauf 05.08.2026:** Phase 3 bleibt aktiv (kein Wechsel, DoD 4/8, Risiko 🟡). **Keine neue Cron angelegt.** Kernentscheidung: A6 (nächste offene Maßnahme) hat nach dem 15.07-Recheck keinen aktiven Cron mehr, aber ein Ersatz-Cron wäre Redundanz — die A6-Links sind gebaut+gepusht+live (Commit `e5902c8`), die einzige Restarbeit ist das passive Indexieren der 4 technisch sauberen Nachzügler durch Google (kein Cron erzwingt das), und der **Weekly-Audit trackt die A6-Coverage bereits wöchentlich** und führt die Stagnation seit 27.07. als Issue. Housekeeping: Tabellenstatus **B3b/B3c von 🔵→⏳ korrigiert** — die vollständigen TSX-Drafts existieren nachweislich seit 06.07. (`docs/drafts/`), der Plan war an dieser Stelle veraltet; Rest ist user-gebunden (AZAV-Klärung, Kunden-Case-/Preis-Freigabe, Pflicht-Checkliste). Der Engpass ist unverändert **kein Automatisierungs-Loch, sondern ein Backlog user-gebundener Aktionen** (C4-Schema-Push, C1-API-Key, D1-ProvenExpert-Account, D2/D3/D4-Outreach-Versand, B3b/B3c-Review) — der Conductor kann diese regelkonform nicht selbst ausführen und spiegelt sie in der Notification. **Neu (operativ, nicht-blockierend):** der Teams-Reporting-Webhook „Marketing und SEA" liefert seit 03.08. HTTP 401 (`DirectApiAuthorizationRequired`) → Weekly-Audit-Post scheitert (Audit selbst läuft vollständig durch), vom Weekly-Audit bereits mit User-Handlungsanweisung eskaliert, hier nur gespiegelt. Organik weiter stark (GSC 04.08.: Klicks 1.540/3M, Impr. 124.000, Pos. 9,0; SSR 67/67; Protected Pages 5/5 = 200). Nächster Conductor-Lauf: Mi 19.08.2026, 11:00.

**Phase-Conductor-Lauf 02.09.2026:** Phase 3 bleibt aktiv (kein Wechsel, DoD 4/8, Risiko 🟡). **Keine neue Cron angelegt.** A6 (nächste offene Maßnahme) wirkt weiter messbar — Indexierung **89,3 %** (75/84, +4,2 pp seit 24.08.), A6-Summe nicht-indexiert submitted **15** (−4); Ziel 90 % praktisch erreicht (Restweg ≈ 1 Seite, GSC-Schwellwert-Bestätigung ausstehend). A6 bleibt bewusst cron-los (Links live seit `e5902c8`, Weekly-Audit trackt Coverage). Engpass unverändert = Backlog user-gebundener Aktionen (C4/C1-Push+Setup, D1–D4, B3b/B3c-Freigaben, Protected-Page-CTR-Push, Teams-Webhook-401-Reauth seit 03.08. = 30 Tage) — kein Automatisierungs-Loch, daher kein Sicherheitsnetz-Cron. Beobachtung: Conductor-Cron feuert wegen Cron-DoM-∨-DoW-Semantik häufiger als „1.+3. Mi" (Kandidat für Cron-Korrektur, kein Schaden dank „keine Aktion"-Doktrin). Organik-Allzeithoch (GSC 3M 2.070 Kl./169.000 Impr./Pos. 8,4; SSR 67/67; Protected 5/5 = 200). Nächster Conductor-Lauf: Mi 16.09.2026, 11:00.

**Phase-Conductor-Lauf 26.08.2026:** Phase 3 bleibt aktiv (kein Wechsel, DoD 4/8, Risiko 🟡). **Keine neue Cron angelegt.** Nächste offene Maßnahme A6 wirkt jetzt messbar — Summe nicht-indexierter eingereichter Seiten sinkt auf 19 (−1 seit 20.08.), Indexierung +1,2 pp auf **85,1 %** (Ziel 90 %, Restweg rein inhaltlich); A6 bleibt bewusst cron-los (Links live seit `e5902c8`, Weekly-Audit trackt Coverage). Der heutige Monatsreview-Zusatzlauf hatte bereits „keine neuen Crons" beschlossen (CTA-Brücke live+feuernd, Redundanz vermeiden); der Funnel-Cron `copilotenschule-pattern-transfer-2026-08-26` ist heute planmäßig gelaufen und selbst-deaktiviert. Engpass unverändert = Backlog user-gebundener Aktionen (C4/C1-Push+Setup, D1–D4, B3b/B3c-Freigaben, Protected-Page-CTR-Push, Teams-Webhook-401-Reauth seit 03.08.) — kein Automatisierungs-Loch, daher kein Sicherheitsnetz-Cron. Organik-Rekord (GSC 3M 1.960 Kl./156.000 Impr./Pos. 8,5; SSR 84/84; Protected 5/5 = 200). Nächster Conductor-Lauf: Mi 02.09.2026, 11:00.

**Monatsreview 09.12.2026:** Phase 3 bleibt aktiv (kein Wechsel, Exit-Kriterium B3a+B3b+B3c live nicht erfüllt), DoD **4/8**, Risiko gelb. Bericht `docs/seo-monatsreview-2026-12.md`. Organik weiter auf Rekord (GSC 3M 3.100 Kl./269.000 Impr./Pos. 7,3; AlwaysData November 24.465, YTD 158.397), aber kaufnahe Begriffe fallen („copilot training" 11,7 → 16,9) und echte Trainingsanfragen stagnieren (14 Sess./30T = 0,31 %). Indexierung 83,3 % bereinigt (75/90), seit 30.11. eingefroren. Neue Bremse: claude-in-microsoft-copilot (zuletzt 26 % aller Sitzungen, 0 Conversions). Bing Ads: 94 % der Impressionen aus Zielgruppenanzeigen, UET seit 78 Tagen defekt. Folge-Crons (Claude-Fix 16.12., Pattern-Transfer 23.12.) vom Scheduler abgelehnt, manuell anzulegen. Keine Code-Pushes. Nächster Monatsreview Mi 13.01.2027.
