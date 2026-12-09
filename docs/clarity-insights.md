# Clarity-Insights — Conversion-Patterns für copilotenschule.de

**Lebendes Dokument** — Cron-Jobs pflegen dieses File. Hier sammeln sich die Pattern-Erkenntnisse aus Microsoft Clarity, die wir auf andere Seiten übertragen oder gegen UX-Probleme einsetzen können.

**Letzter automatischer Update:** 14. September 2026 (Wöchentlicher Audit — Montags-Lauf, alle Quellen zugänglich (Chrome + Clarity-API). **SSR 67/67 ✅** (0 🟡/🔴), Protected Pages 5/5 = 200. **GSC (Stand 04.09.):** Indexierung auf verbindlicher Basis „eingereichte Seiten" = **74/84** (bereinigt, ohne 6 Gated-PDFs) = **88,1 %** (02.09.-Baseline 89,3 % → −1,2 pp, weiter an 90-%-Schwelle). A6-Summe nicht-indexiert (submitted): gecrawlt 5 + gefunden 11 = **16** (Δ +1, innerhalb Rauschen, kein Issue). Kontext „alle bekannten Seiten" (KEIN KPI): 75 indexiert / 34 nicht; „Seite mit Weiterleitung" 10 (stabil, kein Alarm). **Leistung 3M ALLZEITHOCH:** Klicks **2.220** (+7,2 % vs. 2.070), Impr. **185.000** (+9,5 %), CTR 1,2 %, **Pos. 8,3** (von 8,4, beste je). Top-Query „copilot in excel aktivieren" 93 Kl. **AlwaysData:** 24h **565**, Sep MTD **9.636** (Tag 14, −46,89 % = MTD-Artefakt, Pace ~20,6k; Aug final 18.142, YTD 95.116). **Clarity 3T (API, 1 Call):** Sessions **210** (70 Bots, 281 Unique), Scroll 44,85 %, aktive Zeit 102 s, **Dead-Click 18,1 %** (7T-Dashboard 13,87 %/100 Sess.), Rage 0,48 %, Quick-Back 2,38 %, Excessive-Scroll 0 %. Top-Browser Chrome/**Edge 53,54 % (386 Sess./7T, B2B-Signal)**/MobileSafari. **Traffic-Mix (Kanal 7T):** Organic 324 · Other 223 · Referral 108 · Direct 59 · **SEA/cpc 25** · **AIPlatform/LLM 13** · **Email/Outbound ~0** (eingeschlafen). **Conversion-Events 7T (Smart Events):** Formular absenden 10, Ausgehender Klick 8, pdf_download 6, lead 4, Herunterladen 4, danke_page_view 4, Kontaktieren Sie uns 3, booking_click 2, contact_form_submit 1, trainer_application_submit 1, roi_generator_ppt_success 1, **angebot_bruecke_click 1** (CTA-Brücke feuert). Custom-Tags konfigurator_submit/mail_click/phone_click = 0 → direkte Kontakt-/Lead-Conv. ≈17/721 = **~2,4 %**, kein 7e-Defekt. **Funnel „Lead-Reise" weiter 0 % E2E:** Stufe 1 397 (55,06 %) → Stufe 2 nur 3 (0,76 %) → Stufe 3 0. Goldene Pages (GSC×Clarity, organic): microsoft-copilot-lizenzen, claude-in-microsoft-copilot; ungenutztes Potential: copilot-in-excel-aktivieren. Kein neuer Pattern/Issue-Cron, kein Push. Phase 3 aktiv, DoD 4/8.)

<details><summary>Ältere Kopfzeile (26.08.)</summary>

**26. August 2026 (Monatsreview-Zusatzlauf 08/2026 — Bericht `docs/seo-monatsreview-2026-08-26.md`. **Clarity 30T (Chrome):** Sessions **2.823** (436 Bots, 2.728 Unique), Seiten/Sitzung 1,10, Scroll 39,16 %, aktive Zeit 1,5 Min, **Dead-Click 13,46 %** (380 Sess; API 3T 15,64 %), Rage 0,25 %, Quick-Back 0,89 %, Excessive-Scroll 0 %, **Käufe 0,43 %**. **Traffic-Mix (Kanal 30T):** OrganicSearch **1.623** · Other 716 · **PaidSearch/cpc 186 (+39 % M/M)** · Referral 156 (+37 %) · Direct 89 · **AIPlatform/LLM 60 (gehalten)** · **Email/Outbound 20 (−70 % M/M, eingebrochen)**. **Conversion-Events 30T (Smart Events):** Formular absenden 23, Ausgehender Klick 23, Kontaktieren Sie uns 21, sml_landing_page_visit 14, Bestellung erfolgreich 12, lead 11, Herunterladen 11 → direkte Kontakt-/Lead-/Order-Conv. ≈67/2.823 = **~2,4 %**, kein 7e-Defekt. **Funnel „Lead-Reise" weiter 0 % E2E:** Stufe 1 1.738 (61,57 %) → Stufe 2 nur 5 (0,29 %) → Stufe 3 0. **Neu:** CTA-Brücke live auf allen 4 Goldenen Pages (Commit 002098a) + feuert (1×/7T) — Wirkung auf Stufe-2 noch nicht in 30T sichtbar. **GSC 3M REKORD:** 1.960 Kl. / 156.000 Impr. / Pos. 8,5. **SSR 84/84 ✅** (curl-Vollprüfung). Goldene Pages: microsoft-copilot-lizenzen, copilot-tipps-tricks-produktivitaet, claude-in-microsoft-copilot. Neue Monats-Einträge unten: 1 Trend (SEA-Skalierung + Kosten/Lizenz-Schläfer-Synergie), 1 Issue (Outbound-Einbruch), 1 Pattern-Verifikation (CTA-Brücke live). Phase 3 aktiv, DoD 4/8, kein Push.)

</details>

<details><summary>Ältere Kopfzeile (24.08.)</summary>

**24. August 2026 (Wöchentlicher Audit — Montags-Lauf, alle Quellen zugänglich (Chrome + Clarity-API). **SSR 67/67 ✅** (0 🟡/🔴), Protected Pages 5/5 = 200. **GSC (Stand 21.08.):** Indexierung auf **verbindlicher Basis „eingereichte Seiten"** = **74 / 87** (bereinigt, ohne 6 Gated-PDFs) = **85,1 %** (20.08.-Referenz 83,9 % → **+1,2 pp**, Richtung Ziel 90 %). A6-Summe nicht-indexiert (submitted-Basis) **gecrawlt 5 + gefunden 14 = 19** (20.08.-Ref. 20 → **−1, A6 wirkt**). Kontext „alle bekannten Seiten" (KEIN KPI): 77 indexiert / 37 nicht; „Seite mit Weiterleitung" 10 (stabil, kein Alarm). **Leistung 3M REKORD:** Klicks **1.940** (+16,9 % vs 1.660), Impr. **155.000** (+16,5 %), CTR 1,2 %, **Pos. 8,5** (von 8,8). Top-Query „copilot in excel aktivieren" 77 Kl. **AlwaysData:** 24h **454**, August MTD **13.148** (Tag 24, Pace ~16,9k; −41,57 % ist MTD-Artefakt, Monat unvollständig; Juli 22.503). **Clarity 3T (API, 1 Call):** Sessions **175** (27 Bots, 199 Unique), Scroll 38,75 %, aktive Zeit 91 s, **Dead-Click 12,57 %** (7T Dashboard 13,69 %/88 Sess.), Rage 0 %, Quick-Back 0,57 %, Excessive-Scroll 0 %. Top-Browser Chrome 72 / **Edge 53 (30 %, B2B-Signal)** / MobileSafari 22. **Traffic-Mix (Kanal 7T):** Organic 370 · Other 178 · **SEA/cpc 46** · Referral 25 · Direct 23 · **AIPlatform/LLM 7** · **Email/Outbound 2** (Outbound quasi eingeschlafen). **Conversion-Events 7T (Chrome Smart Events):** Formular absenden 7, Ausgehender Klick 7, Kontaktieren Sie uns 4, lead 4, Bestellung erfolgreich 3, Herunterladen 3, pdf_download 3, danke_page_view 3, sml_landing_page_visit 2, booking_click 1, roi_generator_ppt_success 1, **angebot_bruecke_click 1** (CTA-Brücke feuert). Custom-Tags contact_form_submit/trainer_application_submit/konfigurator_submit/mail_click/phone_click = 0 (nicht separat gefeuert), pdf_download 3 → direkte Kontakt-/Lead-/Order-Conv. ≈18/643 = **~2,8 %**, kein 7e-Defekt (kein Event ≥3→0). **Funnel „Lead-Reise" weiter 0 % E2E:** Stufe 1 434 (67,5 %) → Stufe 2 nur 1 (0,23 %) → Stufe 3 0. Goldene Pages (GSC×Clarity, organic): microsoft-copilot-lizenzen, copilot-in-outlook-nutzen-tipps. Phase 3 aktiv, DoD 4/8, kein Push.)

</details>

<details><summary>Ältere Kopfzeile (12.08.)</summary>

**12. August 2026 (Monatsreview 08/2026 — Bericht `docs/seo-monatsreview-2026-08.md`. Clarity 30T: Sessions **2.811** (358 Bots, 2.773 Unique), Seiten/Sitzung 1,04, Scroll 40,38 %, aktive Zeit 1,5 Min, Dead-Click **12,56 %** (3T API 9,39 %), Rage 0,25 %, Quick-Back 0,43 %. **Traffic-Mix (Kanal 30T):** OrganicSearch 1.542 · Other 817 · PaidSearch/cpc 134 · Referral 114 · Direct 91 · Email/Outbound 67 · **AIPlatform/LLM 61** (erstmals als eigener Kanal quantifiziert). **Conversion-Events 30T:** Formular absenden 25, Kontaktieren Sie uns 18, pdf_download 14, lead 13, Bestellung erfolgreich 8, Zitat anfordern 6, konfigurator_submit 5, sml_landing_page_visit 28, sml_jump_paid_click 8 → direkte Kontakt-/Angebots-Conv. ~63/2.811 = **~2,2 %**, kein 7e-Defekt. **Funnel „Lead-Reise":** Stufe 1 1.621 (57,67 %) → Stufe 2 nur 3 (0,19 %) → **0 % E2E** (Content→Angebot-Bruch unverändert). GSC 3M Rekord: 1.660 Kl./134.000 Impr./Pos. 8,8. Neue Einträge des Monats unten: 1 Pattern (Goldene Pages CTA-Transfer), 1 Issue (Bremse microsoft-copilot-lizenzen), 2 Trends (AIPlatform-LLM-Traffic, Kosten/Preis-Schläfer). Phase 3 aktiv, DoD 4/8, kein Push.)

</details>

<details><summary>Ältere Kopfzeile (10.08.)</summary>

**10. August 2026 (Wöchentlicher Audit — Montags-Lauf. Chrome-Extension war zunächst offline (5a/SSR/Protected zuerst API-/curl-basiert erfasst), kam dann **nach User-Meldung online** → GSC, AlwaysData, Conversion-Events (5b) und cpc/email-Split (5c) vollständig nachgeholt. **SSR 67/67 ✅** (0 🟡/🔴), Protected Pages 5/5 = 200. **GSC (frisch, 07.08./vor 4,5 h):** Indexierung **72/111 = 64,9 %** (04.08. 72/109 = 66,1 %); A6-Summe nicht-indexiert **28** (gecrawlt 12 + gefunden 16) — von 25, **+3 W/W → Issue-Schwelle erreicht**. Leistung 3M: **Klicks 1.660** (+7,8 % vs 1.540), Impr. **133.000** (+7,3 %), CTR 1,2 %, **Pos. 8,8** (von 9,0, verbessert); Top-Query „copilot in excel aktivieren" 67 Kl./Pos 3,0. **AlwaysData:** 24h **399**, August MTD **4.981** (10 Tage, Pace ~15k, Juli war 22.503). **Clarity 7T (Dashboard):** 491 Sess. (62 Bots, 468 Unique), Dead-Click **13,03 %**, Scroll 39,32 %, aktive Zeit 1,6 Min, Rage 0,2 %, Quick-Back 1,22 %. API 3T Dead-Click 15,6 % (oberes Bandende). **5c:** cpc **17 Sess.** (Dead-Click **0 %** → Treiber Dead-Click eindeutig organisch, ArticlePopup), email **3 Sess.** (0 s aktive Zeit, 0 Conv.), Rest organic/direct ~471. **Conversions 7T:** Formular absenden 4, Kontaktieren Sie uns 3, Zitat anfordern 3, Bestellung erfolgreich 2, lead 2, konfigurator_submit 2, pdf_download 1, Ausgehender Klick 5 → direkte Kontakt-/Lead-Conv. ≈16/491 = **~3,3 %**; 7e-Defekt-Check: kein Event ≥3→0, kein Defekt. Funnel „Lead-Reise" weiter **0 % E2E** (Stufe 1 66,4 %, Stufe 2 nur 0,92 %). Phase 3 aktiv, DoD 4/8, kein Push.)

</details>

<details><summary>Ältere Kopfzeile (04.08.)</summary>

**4. August 2026 (Wöchentlicher Audit — **Di-Nachlauf, nur 1 Tag nach dem Montags-Audit 03.08.**, W/W ≈ Tag-über-Tag-Rauschen. Alle Quellen zugänglich. GSC: Klicks 1.520→**1.540/3M** (+1,3 %), Impr. 122k→**124k**, Pos. 8,9→**9,0**; Indexierung **72/109 = 66,1 %** (unverändert), Summe nicht-indexiert **25** (unverändert; gecrawlt 10 / gefunden 15). **Dead-Click zurück über Schwelle: API 3T 12,92 %** (von 9,52 %; Dashboard 7T 11,26 %) — cpc 2,13 % / email ~0 % → Treiber weiter **organisch** (ArticlePopup), bekanntes Zickzack-Muster. Conversions **weiter gesund**: Formular absenden 6, Kontaktieren Sie uns 6 u. a. → Conversion-Rate ~2,7–3,2 %. Traffic-Mix 7T: Organic ~603 / SEA 47 / Outbound 7; SEA erstmals **1 cpc-Conversion**, 0/47 auf /wissen/ (keine Drift). Outbound-LP weiter ~0 Conv. Goldene Pages: Lizenzen, claude-in-microsoft-copilot, Outlook-Tipps, Produktivitäts-Tipps. Vorwoche 03.08.: Dead-Click 9,52 %, A6 66,1 %/Summe 25.)

</details>

<details><summary>Ältere Kopfzeile (03.08.)</summary>

**3. August 2026 (Wöchentlicher Audit — **alle Dashboards nach 2 Wochen wieder zugänglich**: GSC frisch (Klicks 1.320→1.520/3M +15,2 %, Impr. 106k→122k, Pos. 9,1→8,9; Indexierung 72/109 = 66,1 %, Summe nicht-indexiert 23→25). Dead-Click entspannt: API 3T 9,52 % (von 14,95 %; cpc 2,08 %/email 0 % → Treiber organisch). Kontakt-Conversions wieder sichtbar (~1,4 %). Traffic-Mix 7T: Organic ~591 / SEA 48 / Outbound 8.)

</details>

<details><summary>Ältere Kopfzeile (27.07.)</summary>

**27. Juli 2026 (Wöchentlicher Audit — **zweite Woche in Folge ohne 5b/5c/AlwaysData**: diesmal ist Chrome verbunden, aber alle drei Dashboards sind konto-blockiert (GSC: martin@yellow-boat.com ohne Property-Zugriff; AlwaysData: kein Login; Clarity-Dashboard: Konto nicht für Projekt wxppg5394j berechtigt). Standard-Clarity via API OK (2 Calls, 1× 502-Retry). Dead-Click **weiter eskaliert auf 14,95 % API-3T** (Vorwoche 13,95 %) — dritte Messung im Anstieg (8,62 → 13,95 → 14,95), Treiber präsumtiv organisch (ArticlePopup), 5c-Gegenprüfung mangels Dashboard nicht möglich. GSC (Snapshot 24.07., eingefroren): Klicks 1250→1320, Impr. 101k→106k, Pos. 9,1 flat. **A6-Coverage stagniert >3 Wochen bei 62,8 % / Summe 23** → Issue. Goldene Pages: Lizenzen + Claude-in-Copilot. Vorwoche: SEA 59→82 Sess. (+39 %), Outbound 38→36 (flat, 0 Conv.))

</details>

---

## Zweck

Clarity zeigt uns drei Arten von Erkenntnissen, die ohne dieses Dokument nach jedem Cron-Lauf wieder vergessen würden:

1. **Best-Practice-Patterns** — Pages mit hoher Conversion-Rate: Was machen die richtig? CTA-Position? Inhaltslänge? FAQ-Style? Diese Pattern auf andere Pages übertragen.
2. **Anti-Patterns** — Pages mit viel Traffic, aber niedriger Conversion: Was geht da schief? Heatmap, Session-Recording, Drop-Off-Analyse.
3. **UX-Probleme** — Rage-Clicks, Dead-Clicks, Quick-Backs: konkrete Stellen, an denen Besucher frustriert sind und die Site verlassen.

---

## Schema der Einträge

### Pattern-Eintrag (Best-Practice)

```markdown
### YYYY-MM-DD — Pattern: <kurzer Name>
**Quelle:** Cron-Lauf YYYY-MM-DD (weekly | monthly)
**Beobachtete Page:** /wissen/<slug> — Conversion-Rate <X>%, Sessions <n>
**Pattern:** Was an dieser Page funktioniert (CTA oben, FAQ am Ende, Schnellantwort-Block, …)
**Empfehlung:** Auf welche Pages übertragen? Mit welcher Methode?
**Status:** identifiziert | übertragen | verworfen
```

### Issue-Eintrag (Anti-Pattern oder UX-Problem)

```markdown
### YYYY-MM-DD — Issue: <kurzer Name>
**Quelle:** Cron-Lauf YYYY-MM-DD (weekly | monthly)
**Betroffene Page:** /<slug>
**Symptom:** Z.B. „Rage-Click auf Element X", „Drop-Off nach Y%", „Conversion-Rate <0,5% trotz N Sessions"
**Hypothese:** Was könnte die Ursache sein?
**Empfohlene Maßnahme:** Konkreter Code-/Content-Fix
**Status:** identifiziert | fixed | beobachten | verworfen
```

### Trend-Eintrag (über mehrere Wochen)

```markdown
### YYYY-MM-DD — Trend: <kurzer Name>
**Beobachtungs-Zeitraum:** YYYY-MM-DD bis YYYY-MM-DD
**Event:** <Conversion-Event-Name>
**Trend:** Sessions/Conversions <X>% gewachsen/gefallen
**Ursache (vermutet):** SEO-Push? Neuer Content? Saisonal?
**Handlung:** Verstärken | Beobachten | Gegensteuern
```

---

## Initial-Erkenntnisse (Stand 27. Mai 2026)

### 2026-05-27 — Initial-Datenlage

**AlwaysData-Server-Stats (vor Clarity-Setup verfügbar):**
- 30.429 Unique Visits in 2026
- Wachstum: Jan 1.084 → Mai 11.276 (+10×)
- Trend: +49% Mai vs. April

**GSC-Top-Klick-Bringer (3 Monate):**
1. „copilot in excel aktivieren" — 8 Klicks/797 Impr. (Pos 8.2)
2. „excel copilot aktivieren" — 7 Klicks/305 Impr. (Pos 7.8)
3. „ki-halluzinationen vermeiden" — 2 Klicks/21 Impr. (Pos 9.7)

→ Top-Klick-Bringer-URLs: `/wissen/copilot-in-excel-aktivieren`, `/wissen/copilot-fuer-excel`, `/wissen/ki-halluzinationen-vermeiden`. **Diese sollten beim ersten echten Clarity-Audit als Vergleichsbasis dienen — sind die High-Performer auch High-Converter?**

**Clarity-Status:** heute eingerichtet. Erste Daten erwartet 28.05. ab 9:00. Dashboard schaltet frei sobald genügend Sessions verarbeitet wurden (laut Microsoft FAQ: bis zu 2 Stunden, max. 24 Stunden bei neuem Projekt).

---

## Aktive Funnels in Clarity (5 Stück, Stand 29.05.2026)

Vier Pfade, die parallel laufen — jeder beleuchtet einen anderen Conversion-Weg:

### 1. Lead-Reise: SEO → Angebot → Kontakt (3-Step)
**Angelegt:** 27. Mai 2026
**Pfad:** `/wissen/` (enthält) → `/trainings` (enthält) → `/kontakt` (enthält)
**Hypothese:** Klassischer SEO-Funnel — Lead findet uns über Google auf einem Fachartikel, schaut sich Angebot an, fragt an.

### 2. Direkt-Conversion: Homepage → /kontakt (2-Step)
**Angelegt:** 29. Mai 2026 (umgewidmet aus Default-Trichter „Homepage direkt")
**Pfad:** Homepage (Seitenbesuch) → `/kontakt` (enthält)
**Hypothese:** Lead kennt die Marke (Direct-Type, Empfehlung, Visitenkarte), springt direkt zur Anfrage. Kurzer Pfad, hohe Intent.

### 3. Direkt-Reise: Homepage → Trainings → Kontakt (3-Step)
**Angelegt:** 29. Mai 2026
**Pfad:** `https://copilotenschule.de/` (ist genau) → `/trainings` (enthält) → `/kontakt` (enthält)
**Hypothese:** Direkter Einstieg, Lead informiert sich über Angebot vor Anfrage. Vergleich mit Lead-Reise (Funnel #1) zeigt, ob SEO-Traffic anders konvertiert als Direct-Type-Traffic.

### 4. HR-Tipps → Kontakt (2-Step)
**Angelegt:** 29. Mai 2026
**Pfad:** `https://copilotenschule.de/sml/hr-tipps_2026` (ist genau) → `/kontakt` (enthält)
**Hypothese:** Lead-Magnet für HR-Zielgruppe → führt zu Anfrage-Intent über die Kontaktseite.

### 5. HR-Tipps → Kontakt-Klick (Smart-Event-Conversion, 2-Step)
**Angelegt:** 29. Mai 2026
**Pfad:** `https://copilotenschule.de/sml/hr-tipps_2026` (ist genau) → Smart Event „Kontaktieren Sie uns" (Button-/Link-Klick)
**Hypothese:** Misst eine andere Conversion-Stufe als Funnel #4 — der direkte Klick auf einen Kontakt-/Termin-Element auf der HR-Seite, ohne dass /kontakt zwingend aufgerufen werden muss (z.B. wenn der Button auf mailto:, Calendly oder Anker führt).

---

## Auswertungs-Fragen für Cron-Jobs (Monthly-Review)

**Funnel-Vergleich Lead-Reise vs. Direkt-Reise (#1 vs. #3):**
- Wer konvertiert besser? SEO-Lead oder Direct-Type-Lead?
- Wenn SEO besser → Content-Investment lohnt, Wissensartikel ausbauen
- Wenn Direkt besser → Markenbekanntheit ist der Hebel, Performance/Trust-Signale stärken

**Funnel-Vergleich Direct kurz vs. Direct lang (#2 vs. #3):**
- Wer kürzer konvertiert (`/` → `/kontakt`) hat höhere Intent
- Wer länger braucht (`/` → `/trainings` → `/kontakt`) ist evaluierender — braucht stärkere Trust-Signale auf /trainings

**HR-Funnel-Vergleich (#4 vs. #5):**
- Wenn #4 (Kontaktseite) deutlich konvertiert, #5 (Klick) aber nicht → HR-Leads bevorzugen Formular
- Wenn #5 (Klick) konvertiert, #4 nicht → HR-Leads bevorzugen direkte Aktion (Terminbuchung), Formular wirkt als Friction

**Wo bricht die Mehrheit ab? (gilt für alle Funnels):**
- Step 1→2: Schwaches Angebot-Signal? Schwacher CTA? Visitor versteht nicht, was wir machen?
- Step 2→3: Schwaches Trust-Signal? Preise/Bedingungen abschreckend? CTA fehlt?

**Branchenschnitt:** SaaS-B2B 2-5% End-to-End-Conversion ist üblich.

**Hinweis Smart-Event-Conversion (#5):** Funktioniert erst, wenn der "Kontaktieren Sie uns"-Button auf der HR-Seite tatsächlich angeklickt wird. Auto-detected Smart Event greift bei deutschsprachigen Button-Texten "Kontaktieren Sie uns" zuverlässig. Falls auf /sml/hr-tipps_2026 ein Calendly- oder Termin-Link existiert, der NICHT "Kontaktieren" heißt, müsste ein separates Custom-Smart-Event angelegt werden (Setting → Intelligente Ereignisse → „Neues intelligentes Ereignis").

---

### Smartlead HR-Kampagne 2026: E-Mail → Landingpage → Buchung
**Angelegt:** 29. Mai 2026 (manuell — vor Kampagnenstart)
**Zweck:** Misst ob und wie Smartlead-E-Mail-Empfänger auf der Landingpage konvertieren.
Dieser Funnel ist bewusst von SEO-Traffic isoliert: Nur `/sml/`-Traffic wird erfasst.
So kann die Performance der ersten Smartlead-Kampagne sauber bewertet werden.

**Funnel-Steps (in Clarity Dashboard anlegen):**
1. **Landingpage besucht** — URL ist `/sml/hr-tipps_2026`
   - Clarity-Event: `sml_landing_page_visit`
   - Hier ankommen = E-Mail wurde geöffnet und Link geklickt
2. **Conversion-Absicht signalisiert** — Clarity-Event `sml_booking_click` ODER `sml_contact_click`
   - Hier ankommen = Besucher wollte aktiv werden
3. **Buchung abgeschlossen** — URL enthält `outlook.office.com/book` oder `/kontakt`
   - Entspricht einer tatsächlichen Conversion-Handlung

**Alternative: Funnel mit Session-Tag-Filter**
Clarity erlaubt auch Funnel-Auswertung mit Custom-Tag-Filter:
- Filter: `visitor_type = "smartlead_campaign"`
- Dann normaler Funnel: `/sml/hr-tipps_2026` → `/kontakt` oder Booking-URL

**Clarity-Dashboard-Setup (einmalig manuell):**
```
Clarity → Funnels → Neuer Funnel "Smartlead HR 2026"
Step 1: URL contains "/sml/hr-tipps_2026"
Step 2: Custom Event "sml_booking_click" OR "sml_contact_click"
Step 3: URL contains "outlook.office.com/book" OR URL contains "/kontakt"
```

**Sekundäre Conversion-Events (für Tag-Filter-Auswertung):**
| Event                  | Bedeutung                                        |
|------------------------|--------------------------------------------------|
| `sml_landing_page_visit` | Seite geladen (UTM-Source = smartlead)         |
| `sml_booking_click`    | Termin-Buchen-Button geklickt (prim. Conversion) |
| `sml_contact_click`    | Kontaktformular-Link geklickt (prim. Conversion) |
| `sml_offers_click`     | Angebote-Seite besucht (sek. Conversion)         |
| `sml_article_click`    | HR-Wissensartikel geklickt (sek. Conversion)     |
| `sml_home_click`       | Startseite geklickt (nachrangig)                 |

**Session Tags für Filter:**
| Tag                  | Wert                   | Wozu                            |
|----------------------|------------------------|---------------------------------|
| `visitor_type`       | `smartlead_campaign`   | Gesamten Kampagnen-Traffic trennen |
| `campaign_name`      | `hr-tipps-2026`        | Kampagnen-ID                    |
| `campaign_mail`      | `mail1`…`mail4`        | Welche Mail hat konvertiert?    |

**Auswertungs-Fragen nach Kampagnenstart:**
- Wie hoch ist die E2E-Conversion-Rate (Step 1 → Step 3)?
- Welche Mail (mail1–mail4) bringt die meisten Klicks auf die LP?
- Welche Mail (mail1–mail4) konvertiert am stärksten (Buchung/Kontakt)?
- Wie lange verweilen Besucher auf der Seite? (Session-Dauer in Clarity-Recordings)
- Wo scrollen Besucher ab / brechen ab? (Scroll-Heatmap)
- Gibt es Rage-Clicks oder Dead-Clicks auf CTAs?

**Benchmark-Erwartungen (erste Kampagne, kalt):**
- E-Mail Open Rate: ~30–40% (Zielwert B2B kalt DE)
- Klick-auf-LP-Rate: ~5–15% der Öffner
- LP-zu-Conversion: ~5–15% (Ziel: mindestens 1 Buchung pro 50 LP-Besuche)
- E2E-Rate (Mail → Buchung): ~0,5–2% ist für Kalt-B2B realistisch

**Hinweis für Cron-Jobs:**
Dieser Funnel kann nicht automatisch aus der Clarity-API ausgewertet werden,
da Clarity keine Funnel-Export-API hat. Manuelle Auswertung im Clarity-Dashboard
nach ca. 2 Wochen Laufzeit empfohlen.

---

## Logs (neueste oben — automatisch von Cron-Jobs gepflegt)

### 2026-11-30 — Pattern (Kanal): Bing Ads erstmals seit 10 Wochen frisch — real ~200 €/Monat Spend bei kaputtem UET
**Quelle:** Wöchentlicher Audit 30.11.2026 — Microsoft Advertising `ui.ads.microsoft.com` (interner Browser-Login nach OAuth prompt=none wieder funktionsfähig; Datumsbereich „Dieser Monat")
**Befund:** Die seit 22.09. übernommene stale Zahl (28,16 € / 8 Kl. / 0 Conv.) suggerierte einen eingeschlafenen Pilot. Frisch gelesen: **MTD November 204,18 € / 97 Kl. / 2.876 Impr. / CTR 3,37 % / Ø-CPC 2,10 € / 1 Conv.** Die Kampagne „MS Ads Bing_Search-1" (15 €/Tag) läuft also real mit ~200 €/Monat — über 10 Wochen blind berichtet.
**Tracking:** UET-Conversion-Verfolgung **weiter defekt** (Diagnose „Keine Conversions in 7 Tagen", Auslieferung „Eingeschränkte Reichweite"). Die 1 MTD-Conversion ist nicht belastbar; Spend fließt ohne valide Conversion-Attribution.
**Handlung:** 11.11.-Empfehlung bestätigt — **Bing pausieren bis UET repariert** ODER UET zügig fixen (Konto-Diagnose „Beheben in 30 Minuten"). Interner-Browser-Login persistiert vorerst → künftige Weeklies sollten frische Bing-Zahlen ziehen, solange die Session hält.
**Status:** identifiziert → User-Handlung (UET-Fix / Pause-Entscheidung); kein Cron (user-/konto-gebunden)

### 2026-11-11 — Pattern: Guideline-Download ist die einzige funktionierende Brücke aus dem Ratgeber
**Quelle:** Monatsreview 11.11.2026 (monthly), Clarity-Seitenfilter 30T
**Beobachtete Pages:** /guidelines (150 Sess., Formular 31, lead 30, ~20 %) vs. /wissen/copilot-in-outlook-nutzen-tipps (331, 0 Events), /wissen/copilot-tipps-tricks-produktivitaet (335, ~1), /wissen/microsoft-copilot-lizenzen (289, 0), /wissen/copilot-in-excel-aktivieren (243, 0)
**Pattern:** Ratgeber-Leser nehmen keinen Angebots-CTA (Brücke 2×/30T), aber ein kostenloses, themenpassendes PDF. Die vorhandenen Guideline-Links stehen nur am Rand und werden nicht geklickt.
**Empfehlung:** Themenpassende Downloadbox im Fließtext (nach Schnellantwort + vor FAQ). Lizenzen = Protected Page, nur additiv.
**Status:** identifiziert → Folge-Crons (18.11./25.11.) vorgesehen, Anlage vom Scheduler abgelehnt, User-Freigabe nötig

### 2026-11-11 — Trend (Korrektur): „Leads +115 %" war Download-Wachstum
**Beobachtungs-Zeitraum:** 12.10.–11.11.2026
**Event:** lead / Formular absenden
**Trend:** 31 von 46 Formular-Absendungen und 30 von 30 lead-Events entstehen in Sitzungen mit /guidelines. Echte Trainingsanfragen (contact_form_submit + konfigurator_submit) = 12 Sess./30T (0,33 %).
**Handlung:** Reporting trennen: Download-Leads vs. Trainingsanfragen.

### 2026-11-11 — Pattern (Kanal): Paid erstmals trennbar, schlechteste Conversion
**Beobachtungs-Zeitraum:** 12.10.–11.11.2026
**Trend:** PaidSearch 195 Sess. = Google ~175 / Bing ~10 (Referrer im Segment). 189 landen auf der Startseite, 31 s aktive Zeit, 1× Kontaktieren, 0 Formulare (~0,5 %). Other/Direkt 775 Sess. mit 5,3 % am besten, Organic 2,4 %.
**Handlung:** Google Ads auf Anbieter-Begriffe + /trainings als Zielseite testen; Bing pausieren bis UET repariert.

### 2026-11-11 — Trend (verstärken): Sichtbarkeit in Googles KI-Funktionen
**Quelle:** neuer GSC-Bericht „Auf generativer KI basierende Funktionen" (Beta)
**Trend:** 72.498 Impr./3M (≈32 % aller Google-Impressionen), Tageswert ~600 → >1.500 seit August. Lizenzen 34.591, Excel 13.946, Claude 4.489. Keine Trainingsseite in den Top 10.
**Handlung:** GSC-KI-Bericht als GEO-Primärquelle in Weekly/Monthly aufnehmen.


<!-- ab hier ergänzen Cron-Jobs ihre Befunde -->

---

### 2026-09-02 — Trend (Verstärken): LLM/AIPlatform-Traffic + Edge-Browser-Anteil steigen (B2B-Signal)
**Beobachtungs-Zeitraum:** 2026-08-24 bis 2026-09-02 (7T-Kanal + 3T-Browser)
**Event:** Kanal AIPlatform (LLM) + Browser-Mix
**Trend:** AIPlatform/LLM-Sessions 7 (24.08.) → **17** (+143 % W/W). Edge-Browser-Anteil ~30 % (24.08.) → **~44 %** (7T-Dashboard 43,62 %; 3T-API 146/314). Beides zeigt in dieselbe Richtung: mehr Entscheider-/Firmen-Traffic (Edge = Unternehmens-Standardbrowser) und wachsende GEO-Sichtbarkeit (LLM-Referrals).
**Ursache (vermutet):** GEO zahlt weiter (DoD #4), Firmen-Zielgruppe wird stärker erreicht. Kein Kampagnen-Artefakt (Organic dominiert, SEA cpc nur 50, Outbound ~0).
**Handlung:** Verstärken — GEO-freundliche, zitierbare Antwortblöcke auf den Goldenen Pages beibehalten/ausbauen; Edge-/B2B-Signal als Argument für Entscheider-Content dokumentieren.
**Status:** identifiziert

### 2026-09-02 — Issue-Update: Dead-Click 14,33 % (API 3T) — bekanntes organisches ArticlePopup-Muster
**Quelle:** Cron-Lauf 2026-09-02 (weekly)
**Betroffene Page:** global (ArticlePopup-Komponente), Top-Page microsoft-copilot-lizenzen
**Symptom:** Dead-Click-Rate 14,33 % (API 3T) / 13,14 % (7T-Dashboard, 69 Sessions) — über 10 %-Schwelle, im bekannten Zickzack-Band (10.08. 15,6 % → 24.08. 12,57 % → heute 14,33 %). Rage 0,32 %, keine Häufung.
**Hypothese:** Treiber unverändert organisch (globales ArticlePopup, nicht Kampagne) — 5c-Gegenprüfung historisch cpc ≈ 0 %.
**Empfohlene Maßnahme:** Fix-Draft ArticlePopup existiert seit 17.06., wartet auf User-Push. Kein neuer Cron (Draft fertig, user-gebunden).
**Status:** beobachten

### 2026-08-26 — Trend (Verstärken): SEA-Skalierung × Kosten/Lizenz-Schläfer-Synergie
**Quelle:** Cron-Lauf 2026-08-26 (monthly)
**Beobachtung:** cpc-Kanal 134→186 Sessions/30T (+39 % M/M), Zielseiten sauber (0 auf /wissen/). Die SEA-Kern-Keywords (kosten, lizenz, training) erscheinen parallel in GSC als organische Schläfer mit hohen Impressionen (kosten 1.819, training 1.532, lizenz 1.439) und schwacher CTR.
**Ableitung:** Die bezahlte Nachfrage bestätigt organisches Potenzial, das die SERP-CTR nicht abschöpft. Snippet-/Title-Entstauung auf dem Kosten-/Lizenz-Cluster (Draft `protected-page-diff-microsoft-copilot-lizenzen-2026-08-12.md`) ist der naheliegendste Content-Hebel — SEA-Daten als SEO-Recherchequelle.
**Status:** identifiziert (Draft vorhanden, wartet auf User-Push)

### 2026-08-26 — Issue (neu): Outbound-Segment eingebrochen (Email 67→20/30T, −70 %)
**Quelle:** Cron-Lauf 2026-08-26 (monthly)
**Betroffen:** Outbound-LP `/sml/hr-tipps_2026`
**Symptom:** Email-Kanal von 67 auf 20 Sessions/30T gefallen, weiter 0 Conversions; sml_landing_page_visit 14, übrige sml_*-Events minimal.
**Hypothese:** Versandvolumen gedrosselt und/oder LP-Wirkung erschöpft.
**Empfohlene Maßnahme:** LP-Copy überarbeiten (klarer Nutzen + Form-Kürzung) oder Kampagne sauber deaktivieren, damit der Kanal-Mix nicht verzerrt wird. User-Entscheidung.

### 2026-08-26 — Pattern-Verifikation: Angebots-CTA-Brücke live + feuert (Wirkungsmessung läuft)
**Quelle:** Cron-Lauf 2026-08-26 (monthly)
**Beobachtete Pages:** alle 4 Goldenen Pages (Commit 002098a, 12.08.)
**Pattern:** Additive `<aside>`-CTA-Brücke nach dem 1. Sinnabschnitt; erster `angebot_bruecke_click` im Weekly 24.08. gemessen (1×/7T).
**Empfehlung:** Keine erneute Übertragung nötig (bereits überall live). Stufe-2-Rate (0,29 %) über 4 Wochen im Weekly-Audit tracken; bei Stagnation zweiten Touchpoint (TrainingCTA vor FAQ) in `CopilotLicenses.tsx` + `CopilotTippsTricks.tsx` ausrollen.
**Status:** übertragen (live), Wirkung in Beobachtung

---

### 2026-08-26 — Pattern-Update: Angebots-CTA-Brücke bereits auf allen 4 Goldenen Pages live — Lücke war der 2. Touchpoint, nicht die Brücke selbst
**Quelle:** Cron-Lauf 2026-08-26 (`copilotenschule-pattern-transfer-2026-08-26`)
**Beobachtete Pages:** `/wissen/microsoft-copilot-lizenzen` (Protected), `/wissen/claude-in-microsoft-copilot`, `/wissen/copilot-in-outlook-nutzen-tipps`, `/wissen/copilot-tipps-tricks-produktivitaet`
**Pattern:** `AngebotsBruecke.tsx` (additive `<aside>`-Komponente, Event `angebot_bruecke_click`) wurde bereits am 12.08. (Commit `002098a`) in alle 4 Pages nach dem jeweils ersten Inhaltsabschnitt eingebaut und ist live auf `main`/`origin/main`. Erste Klick-Daten liegen vor (1× im 7T-Fenster des 24.08.-Audits). Der ursprünglich für diesen Cron erwartete Auftrag war damit bereits erledigt — Stand im Monatsreview/Skill-Kontext war zum Zeitpunkt der Cron-Anlage (12.08.) veraltet.
**Empfehlung:** Zwei der vier Seiten (`microsoft-copilot-lizenzen`, `copilot-tipps-tricks-produktivitaet`) haben nur den ersten Touchpoint, nicht den zweiten (kurz vor FAQ), den die anderen beiden Seiten bereits haben. Diff-Entwurf für den fehlenden zweiten `<TrainingCTA>` liegt in `docs/drafts/pattern-transfer-goldene-pages-2026-08-26.md` (Protected-Page-Sorgfaltspflicht für `microsoft-copilot-lizenzen` dort dokumentiert). Nächster Schritt: User-Review + Einbau + Push, danach `angebot_bruecke_click` vs. `content_cta_click` je Seite vergleichen, um zu sehen, ob der zweite Touchpoint zusätzlich zieht oder kannibalisiert.
**Status:** identifiziert — Kern-Pattern übertragen (bereits vor diesem Cron), Rest-Lücke (2. Touchpoint auf 2 Seiten) als Draft dokumentiert, wartet auf User-Umsetzung.

---

### 2026-08-17 — Methoden-Notiz: Chrome durchgehend offline — Fallback über Tages-Health-Check
**Quelle:** Cron-Lauf 2026-08-17 (weekly)
**Beobachtung:** Claude-in-Chrome-Extension diesen Lauf **nicht verbunden** (2× Retry, `list_connected_browsers` = []). Dashboard-gebundene Schritte (GSC-Live, AlwaysData, Clarity-Conversion-Events 5b, cpc/email-Split 5c) daher nicht direkt abrufbar. Fallback: der **tägliche Health-Check von heute** (`website-health-check/reports/2026-08-17.md`, selbst Chrome-offline) mit GSC-Snapshot Stand 14.08. + GA4-Traffic-Mix 28T. Direkt gelaufen: Clarity-Standard via API (5a, 2/10 Calls), SSR-Audit + Protected-Pages via curl.
**Konsequenz:** Audit inhaltlich vollständig für SSR/Clarity-Standard/Protected/GSC-Trend; **Lücke bei AlwaysData-24h und Clarity-Conversion-Events (5b/5c)** diesen Lauf. Die Chrome-Verbindung bleibt der Single Point of Failure (wiederkehrend: 27.07. blockiert, 10.08. zeitweise, 17.08. offline) → in Notification an User gespiegelt.

---

### 2026-08-17 — Issue-Update: Dead-Click 20,83 % (API 3T) — oberes Ende des Zickzack-Bandes
**Quelle:** Cron-Lauf 2026-08-17 (weekly) — Clarity API 3T (20,83 %, 144 Sess., 37 Bots, 181 Unique)
**Symptom:** Dead-Click **API 3T 20,83 %** (Vorlauf 10.08. API 15,6 %) → über der 10 %-Schwelle (Schritt 7c) und **höchster Wert des dokumentierten Bandes** (…9,52 → 12,92 → 15,6 → **20,83 %**). Der Tages-Health-Check misst konsistent 19,9 % (3T-Fenster). Rage 0 %, Quick-Back 2,78 %, Excessive-Scroll 0 % — sonst ruhig. Scrolltiefe 40,35 %, aktive Zeit 96 s.
**5c-Gegenprüfung:** diesen Lauf **nicht möglich** (Clarity-Dashboard-Segmentierung Chrome-gebunden, Extension offline). Aus Muster + Vorwochen (cpc-Segment stets 0–2 % Dead-Click) und Top-Pages (microsoft-copilot-lizenzen, copilot-tipps-tricks-produktivitaet — Wissensseiten mit globalem `ArticlePopup`) präsumtiv weiter **organisch** getrieben, kein Code-Defekt-Indiz. Der leichte Aufwärtsschub passt zur Wochen-Mischung (mehr Wissensartikel-Traffic).
**Bewertung:** Bekanntes mix-getriebenes Grenzwert-Issue am oberen Bandende. Kein neuer Cron — Anti-Pattern-Fix-Cron `copilotenschule-clarity-fix-microsoft-copilot-lizenzen` feuert bereits 19.08., Fix-Draft `docs/drafts/clarity-fix-copilot-in-outlook-nutzen-tipps.md` (seit 17.06.) bleibt optionale strukturelle Absicherung (user-gebunden). Beim nächsten Lauf mit Dashboard: 5c-Gegenprüfung nachholen, ob organisch bestätigt.
**Status:** identifiziert — erhöht (Bandhoch), Treiber präsumtiv organisch, 5c-Verifikation offen bis Dashboard-Zugang.

---

### 2026-08-17 — Trend (positiv): Organik +4,8 % W/W — GSC 3M Klicks 1.660 → 1.740
**Beobachtungs-Zeitraum:** 10.08. – 17.08.2026 (GSC 3M, Snapshot 14.08., rein organisch)
**Event:** Organischer Suchtraffic (GSC, kampagnen-unberührt)
**Trend:** GSC 3M Klicks **1.660 → 1.740 (+4,8 %)**, Impr. **133.000 → 140.000 (+5,3 %)**, Pos. **8,8 → 8,7** (minimal verbessert). Unter der +25 %-„Verstärken"-Schwelle, aber weiter stetig aufwärts — organischer Kern gesund. Excel-Aktivieren-Cluster bleibt stärkster Query-Bringer („copilot in excel aktivieren" 72 Kl./Pos 2,8).
**Ursache (vermutet):** Anhaltender Content-/GEO-Sog, keine Einzelmaßnahme. Indexierung stagniert parallel bei 64,9 % (Deckel für weiteres Wachstum).
**Handlung:** Beobachten. Hebel unverändert: (1) A6-Index-Coverage nachschärfen (Deckel lösen), (2) Excel-Aktivieren-Cluster On-Site aktivieren (GSC-#1, Clarity-schwach).

---

### 2026-08-10 — Methoden-Notiz: Chrome zunächst offline, nach User-Meldung nachgeholt
**Quelle:** Cron-Lauf 2026-08-10 (weekly)
**Beobachtung:** Zu Lauf-Beginn war die Claude-in-Chrome-Extension nicht verbunden → GSC (3), AlwaysData (4), Conversion-Events (5b) und cpc/email-Split (5c) zunächst nicht abrufbar; 5a (Clarity-API, 2/10 Calls), SSR und Protected-Pages liefen sofort durch. Nach User-Meldung „Chrome ist online" wurden alle vier dashboard-gebundenen Schritte **vollständig nachgeholt** — kein Datenverlust in diesem Lauf.
**Konsequenz:** Audit vollständig. Kein Eskalationsgrund. Für künftige autonome Läufe bleibt die Extension-Verbindung der Single Point of Failure für 5b/5c/GSC/AlwaysData.

---

### 2026-08-10 — Issue-Update: Dead-Click erhöht — 5c bestätigt organisch (cpc 0 %)
**Quelle:** Cron-Lauf 2026-08-10 (weekly) — Clarity API 3T (15,6 %, 109 Sess.) + Dashboard 7T (13,03 %, 491 Sess., 64 betroffen)
**Symptom:** Dead-Click **API 3T 15,6 %** / **Dashboard 7T 13,03 %** (Vorlauf 04.08. API 12,92 %) → über der 10 %-Schwelle (Schritt 7c), oberes Ende des dokumentierten Zickzack-Bandes. Rage 0,2 %, Quick-Back 1,22 %, Excessive-Scroll 0 % — sonst ruhig. Scrolltiefe 39,32 %, aktive Zeit 1,6 Min.
**5c-Gegenprüfung (durchgeführt):** cpc-Segment Dead-Click **0 %** (17 Sess.), email 0 % (3 Sess.) → Treiber **eindeutig organisch** (globales `ArticlePopup` via `ContentLayout.tsx`), NICHT Kampagne. Bestätigt das Muster (…8,62 → 13,95 → 14,95 → 9,52 → 12,92 → **15,6 %**). Kein Code-Defekt-Indiz.
**Top-Page-Ableitung (PopularPages):** `microsoft-copilot-lizenzen`, `/`, `copilot-tipps-tricks-produktivitaet`, `trainings`, `copilot-roi-berechnen` — Wissensseiten mit ArticlePopup.
**Bewertung:** Bekanntes mix-getriebenes Grenzwert-Issue, 5c-bestätigt organisch. Kein neuer Cron. Fix-Draft `docs/drafts/clarity-fix-copilot-in-outlook-nutzen-tipps.md` (seit 17.06.) bleibt optionale strukturelle Absicherung, user-gebunden.
**Status:** identifiziert — erhöht im Mix, Treiber organisch bestätigt, Fix-Draft optional.

---

### 2026-08-10 — Issue-Update: A6-Index-Coverage — Quote 64,9 %, Summe nicht-indexiert 28 (+3 W/W)
**Quelle:** Cron-Lauf 2026-08-10 (weekly) — GSC frisch (Index-Report Stand 07.08.)
**Betroffene Ebene:** Index-Coverage gesamt (Maßnahme A6)
**Symptom:** Indexierung **72/111 = 64,9 %** (04.08. 72/109 = 66,1 %) — indexierte Seiten flat bei 72, Gesamt-URLs +2 → Quote leicht gesunken. Summe nicht-indexiert (gecrawlt **12** + gefunden **16**) = **28** (04.08. 25) → **+3 W/W**, erreicht die Schwelle „≥3 W/W steigend → Issue" (Schritt 8). Weiter deutlich unter DoD-Ziel 90 %. Quote-Rückgang 1,2 pp < 5-pp-Risikoschwelle → kein Indexierungs-Risiko-Flag. Auffällig: „gefunden-nicht-indexiert" 15 → 16, „gecrawlt-nicht-indexiert" 10 → 12 (beide steigend).
**Hypothese:** Neue Sitemap-URLs werden entdeckt/gecrawlt, aber nicht indexiert — internes Linkgewicht auf die Nachzügler weiter zu dünn.
**Empfohlene Maßnahme:** A6-Draft `docs/drafts/index-coverage-interne-verlinkung-2026-06-16.md` nachschärfen — zusätzliche additive Links auf die „gecrawlt/gefunden-nicht-indexiert"-Seiten aus Top-Performern (claude-in-microsoft-copilot, copilot-in-excel-aktivieren), dann IndexNow-Resubmit. Rein additiv, Protected Pages ausgespart. Kein Push durch Cron.
**Status:** identifiziert — Summe steigt (+3), Stagnations-/Anstiegs-Issue, wartet auf User-Umsetzung (Draft-Nachschärfung + Push).

---

### 2026-08-10 — Cross-Korrelation: Goldene Pages (GSC × Clarity, frisch)
**Quelle:** Cron-Lauf 2026-08-10 (weekly) — GSC Top-Klick-Bringer 3M (frisch) × Clarity Top-Pages 3T (API)
**Goldene Pages (in beiden stark):**
- `/wissen/microsoft-copilot-lizenzen` (GSC Kosten/Lizenz-Cluster: copilot kosten 11 + lizenz kosten 7 + lizenz 6; Clarity-**#1**, 23 Visits) — Dauergewinner
- `/wissen/copilot-tipps-tricks-produktivitaet` (Clarity 15 Visits)
- `/wissen/copilot-roi-berechnen` (Protected Page; Clarity 9 Visits) — zieht On-Site-Traffic
- `/trainings` (Clarity 13 Visits) — Angebots-Seite direkt in Top-Pages, gutes Funnel-Signal
**Ungenutztes Potential (unverändert):** GSC-Top-Cluster `/wissen/copilot-in-excel-aktivieren` („copilot … excel aktivieren" 67+25+17 = **109 Kl./3M**, stärkster Query-Cluster) + `/wissen/claude-in-microsoft-copilot` (Query „copilot claude" 8 + „copilot cowork claude" 6) tauchen **weiter nicht** in den Clarity-Top-5 auf — Dauer-Lücke: hohe Such-Sichtbarkeit, geringe On-Site-Präsenz.
**Handlung:** Beim nächsten CTA-Welle-/Verlinkungsschritt Excel-Aktivieren- + claude-in-microsoft-copilot-Seite priorisieren (Such-Traffic On-Site aktivieren).

---

### 2026-08-10 — Beobachtung (positiv): Conversion-Basis gesund (~3,3 %), Funnel-Brücke weiter offen
**Quelle:** Cron-Lauf 2026-08-10 (weekly) — Clarity Smart Events 7T (491 Sess.)
**Beobachtung:** Kontakt-/Lead-Conversions klar positiv: Formular absenden **4**, Kontaktieren Sie uns **3**, Zitat anfordern 3, Bestellung erfolgreich 2, lead 2, konfigurator_submit 2, pdf_download 1, roi_generator_ppt_success 1, Ausgehender Klick 5, Herunterladen 1, danke_page_view 2, sml_landing_page_visit 2. Direkte Kontakt-/Lead-Conv. ≈ **16 / 491 → ~3,3 %** (04.08. ~2,7–3,2 %). **7e-Defekt-Check:** kein Event ≥3→0 (Formular absenden 6→4, stabil >0) → kein Defekt. **6 getrackte Custom-Events:** contact_form_submit (≈„Formular absenden") 4, trainer_application_submit 0, konfigurator_submit 2, mail_click 0, phone_click 0, pdf_download 1.
**Aber:** Funnel „Lead-Reise SEO→Angebot→Kontakt" weiter **0 % E2E** — Stufe 1 „Wissens-Artikel besucht" 326/491 = 66,4 %, Stufe 2 „Angebot angeschaut" nur 3 Sess. (0,92 %) → die Content→Angebot-Brücke bleibt der Bruch. Outbound (email) nur **3 Sess./7T**, LP `/sml/hr-tipps_2026` weiter 0 Buchung/Kontakt (>6 Wochen).
**Handlung:** Positiv verbuchen. Hebel unverändert: (1) CTA-Brücke Content→Angebot ausbauen (Stufe 1→2 = 0,92 %), (2) Outbound-LP above-the-fold überarbeiten (user-gebunden).
**Status:** identifiziert — Conversion-Basis gesund, Funnel-Brücke + Outbound-LP offen.

---

### 2026-08-04 — Issue-Update: Dead-Click zurück über 10 % — API 3T 12,92 % (Mix-Effekt, organisch)
**Quelle:** Cron-Lauf 2026-08-04 (weekly) — Clarity API 3T (12,92 %, 209 Sess., 30 Bots, 242 Unique) + Dashboard 7T (11,26 %, 74 Sess.)
**Symptom:** Dead-Click API 3T **12,92 %** (Vorlauf 03.08. 9,52 %) → wieder über der 10 %-Schwelle (Schritt 7c). Rage 0 %, Quick-Back 0,96 %, Excessive-Scroll 0 %, ScriptError 0 % — sonst ruhig. Scrolltiefe 42,41 %, aktive Zeit 81 s.
**5c-Gegenprüfung (möglich, Dashboard zugänglich):** cpc-Segment Dead-Click **2,13 %** (1 Sess.), email ~0 % → Treiber eindeutig **organisch** (globales `ArticlePopup` via `ContentLayout.tsx`), NICHT Kampagne. Bestätigt das dokumentierte Zickzack-Muster (…8,62 → 13,95 → 14,95 → 9,52 → **12,92 %**), abhängig von der Wochen-Mischung Wissensartikel-Traffic. Kein Code-Defekt-Indiz.
**Bewertung:** Bekanntes mix-getriebenes Grenzwert-Issue. Nur 1 Tag nach 03.08. → im Rahmen des Zickzacks. Keine Eskalation, kein neuer Cron. Fix-Draft `docs/drafts/clarity-fix-copilot-in-outlook-nutzen-tipps.md` (seit 17.06.) bleibt optionale strukturelle Absicherung, wartet auf User-Push.
**Status:** identifiziert — wieder grenzwertig, Treiber organisch, Fix-Draft optional/user-gebunden.

---

### 2026-08-04 — Beobachtung (positiv): Conversion-Basis gesund + erste SEA-Conversion
**Quelle:** Cron-Lauf 2026-08-04 (weekly) — Clarity Smart Events 7T (657 Sess.)
**Beobachtung:** Kontakt-/Lead-Conversions weiter klar positiv: Formular absenden **6**, Kontaktieren Sie uns **6**, Bestellung erfolgreich 4, Zitat anfordern 2, konfigurator_submit 2, pdf_download 2, booking_click 1, Ausgehender Klick 6, Herunterladen 3, sml_landing_page_visit 3. Direkte Kontakt-/Lead-Conversions ≈ **18–21 / 657 Sess. → ~2,7–3,2 %** (03.08.: ~1,4 %). **7e-Defekt-Check:** kein Event ≥3→0 (Formular absenden stabil 6) → kein Defekt. **Neu:** das cpc-Segment liefert erstmals **1 „Kontaktieren Sie uns"-Conversion** (bislang stets 0 cpc-Conversions) — kleiner, aber erster SEA-Conversion-Nachweis.
**Aber:** Funnel „Lead-Reise SEO→Angebot→Kontakt" weiter **0 % E2E** (Stufe 1 = 352/657 = 53,6 %) — Content→Angebot-Brücke bleibt der Bruch. Outbound (email) nur 7 Sess./7T, LP `/sml/hr-tipps_2026` weiter 0 Buchung/Kontakt (>5 Wochen).
**Handlung:** Positiv verbuchen. Hebel unverändert: (1) CTA-Brücke Content→Angebot ausbauen, (2) Outbound-LP above-the-fold überarbeiten (user-gebunden).
**Status:** identifiziert — Conversion-Basis gesund, Funnel-Brücke + Outbound-LP offen.

---

### 2026-08-04 — Issue-Update: A6-Index-Coverage flat bei 66,1 % / Summe 25 (unverändert ggü. 03.08.)
**Quelle:** Cron-Lauf 2026-08-04 (weekly) — GSC frischer Property-Zugriff
**Betroffene Ebene:** Index-Coverage gesamt (Maßnahme A6)
**Symptom:** Indexierung **72/109 = 66,1 %** (identisch 03.08.). Summe nicht-indexiert (gecrawlt **10** + gefunden **15**) = **25** (identisch 03.08.). 1-Tages-Fenster → keine neue Bewegung erwartbar. Weiter deutlich unter DoD-Ziel 90 %. Nicht ≥3 W/W steigend, nicht ≥5 pp unter 7-T-Schnitt → kein Indexierungs-Risiko-Flag, aber Stagnations-Issue bleibt offen.
**Empfohlene Maßnahme:** unverändert — A6-Draft `docs/drafts/index-coverage-interne-verlinkung-2026-06-16.md` nachschärfen (zusätzliche additive Links auf die 15 „gefunden-nicht-indexiert"-Seiten aus Top-Performern claude-in-microsoft-copilot 249 Kl. / copilot-in-excel-aktivieren 202 Kl.), dann IndexNow-Resubmit. Rein additiv, Protected Pages ausgespart. Kein Push durch Cron.
**Status:** identifiziert — wartet auf User-Umsetzung (Draft-Nachschärfung + Push).

---

### 2026-08-04 — Cross-Korrelation: Goldene Pages (GSC × Clarity, präsumtiv organic)
**Quelle:** Cron-Lauf 2026-08-04 (weekly) — GSC Top-Klick-Bringer-Seiten 3M (frisch) × Clarity Top-Pages 3T (API)
**Goldene Pages (in beiden stark):**
- `/wissen/microsoft-copilot-lizenzen` (GSC 161 Kl./3M; Clarity 18 Visits)
- `/wissen/claude-in-microsoft-copilot` (GSC-**#1** 249 Kl./3M; Clarity 15 Visits) — **wieder in Clarity-Top-6** (03.08. war es ungenutzt)
- `/wissen/copilot-in-outlook-nutzen-tipps` (GSC 105 Kl.; Clarity 19)
- `/wissen/copilot-tipps-tricks-produktivitaet` (GSC 57 Kl.; Clarity 19)
**Ungenutztes Potential:** `/wissen/copilot-in-excel-aktivieren` (GSC-**#2** 202 Kl./3M, stärkster Query-Cluster „copilot … excel aktivieren" 62+25+16) taucht **weiter nicht** in den Clarity-Top-Pages auf — Dauer-Lücke. Ebenso `/wissen/ki-halluzinationen-vermeiden` (GSC 181 Kl., nicht in Clarity-Top).
**Handlung:** Beim nächsten CTA-Welle-/Verlinkungsschritt Excel-Aktivieren-Seite priorisieren (Such-Traffic On-Site aktivieren).

---

### 2026-08-03 — Methoden-Notiz (positiv): Dashboards nach 2 Wochen wieder vollständig zugänglich
**Quelle:** Cron-Lauf 2026-08-03 (weekly)
**Beobachtung:** Chrome-Extension verbunden UND alle drei zuvor blockierten Quellen wieder offen: **GSC** (martin@yellow-boat.com hat wieder Property-Zugriff, Leistung 3M frisch vor 4,5 h aktualisiert), **AlwaysData** (Login aktiv), **Clarity-Dashboard** (Konto für Projekt `wxppg5394j` berechtigt — Smart Events + Medium-Segmentierung wieder abrufbar). Damit sind 5b (Conversion-Events), 5c (cpc/email-Split) und Schritt 4 (AlwaysData) erstmals seit 13.07. wieder vollständig erfasst.
**Konsequenz:** Die in den Läufen 20.07. + 27.07. ausgesetzten Segmente sind nachgeholt. Conversion-Tracking + Kampagnen-Segmentierung wieder funktionsfähig.
**Handlung:** Keine Eskalation nötig. Falls die Blockade wiederkehrt: Ursache war wechselnd (Extension offline bzw. Konto-Berechtigung) → beim nächsten Ausfall erneut Chrome-Login + Clarity-/GSC-Kontozuordnung prüfen.

---

### 2026-08-03 — Trend (positiv): Dead-Click entspannt — API 3T 9,52 % (erstmals seit 3 Wochen unter Schwelle)
**Beobachtungs-Zeitraum:** 27.07. – 03.08.2026 (Clarity API 3T, 168 Sess.) + Dashboard 7T (10,66 %, 69 Sess.)
**Event:** Dead-Click-Rate (Tote Klicks)
**Trend:** API 3T **9,52 %** (Vorwoche 14,95 %, davor 13,95 %) → deutlicher Rückgang, **unter der 10 %-Schwelle** (Schritt 7c). Dashboard 7T 10,66 % (knapp über 10 %, aber stark gefallen). Rage 0 %, Quick-Back 0 %, Excessive-Scroll 0 %, Übermäßige Klicks 0,15 % — sonst ruhig. Scrolltiefe 44,8 %, aktive Zeit 67 s.
**5c-Gegenprüfung (wieder möglich):** cpc-Segment Dead-Click **2,08 %** (1 Sess.), email 0 % → Treiber bleibt eindeutig **organisch** (globales `ArticlePopup` via `ContentLayout.tsx`), NICHT Kampagne. Bestätigt das dokumentierte Zickzack-Mix-Muster (21,4 → 8,65 → 17 → 8,62 → 13,95 → 14,95 → **9,52 %**), das von der Wochen-Mischung Wissensartikel-Traffic abhängt.
**Bewertung:** Keine Eskalation (Leitwert API-3T unter Schwelle). Kein neuer Cron. Fix-Draft `docs/drafts/clarity-fix-copilot-in-outlook-nutzen-tipps.md` (seit 17.06.) bleibt als optionale strukturelle Absicherung liegen, ist aber nicht dringlich.
**Status:** identifiziert — entspannt, weiter grenzwertig im 7T-Fenster; Fix-Draft optional.

---

### 2026-08-03 — Trend (positiv): Organik +15 % W/W — GSC 3M Klicks 1.320 → 1.520
**Beobachtungs-Zeitraum:** 27.07. – 03.08.2026 (GSC 3M, rein organisch, frisch aktualisiert vor 4,5 h)
**Event:** Organischer Suchtraffic (GSC, kampagnen-unberührt)
**Trend:** GSC 3M Klicks **1.320 → 1.520 (+15,2 %)**, Impr. **106.000 → 122.000 (+15,1 %)**, Pos. **9,1 → 8,9** (verbessert). Stärkste W/W-Bewegung seit Wochen, knapp unter der +25 %-„Verstärken"-Schwelle. Clarity-3T-Referrer bestätigen organische Dominanz: Direct 76, Google 69, Bing 3, Ecosia/Teams-CDN im Rest. Traffic-Mix 7T: Organic ~591 (91 %), cpc 48, email 8.
**Handlung:** Beobachten/Verstärken — organischer Kern gesund, GEO-/Content-Sog hält an. Excel-Aktivieren-Cluster bleibt stärkster Query-Bringer (copilot in excel aktivieren 61 Kl./3M).

---

### 2026-08-03 — Beobachtung (positiv): Kontakt-Conversions wieder sichtbar — Conversion-Rate ~1,4 %
**Quelle:** Cron-Lauf 2026-08-03 (weekly) — Clarity Smart Events 7T (Dashboard wieder zugänglich)
**Beobachtung:** Nach 2 Wochen ohne Dashboard-Zugang sind die Kontakt-Conversions wieder messbar und **klar positiv**: Formular absenden **6**, Kontaktieren Sie uns 1, Zitat anfordern 1, Bestellung erfolgreich 1, lead 4, roi_generator_ppt_success 2, pdf_download 2, Herunterladen 3, Ausgehender Klick 2, sml_landing_page_visit 4. Direkte Kontakt-Conversions ≈ **9** / 647 Sess. → **~1,4 %** (bzw. ~2,0 % inkl. lead) — deutlich über den ~0,42 % von Mitte Juli. **Defekt-Check 7e:** kein Event von ≥3 auf 0 gefallen → kein Code-Defekt.
**Aber:** Funnel „Lead-Reise SEO→Angebot→Kontakt" weiter 0 % E2E — die Content→Angebot-Brücke (Stufe 1→2) bleibt der Bruch. Outbound-Segment nur **8 Sess./7T** (Vorwochen 36), `sml_landing_page_visit` feuert 4×, weiter **0** `sml_booking_click`/`sml_contact_click` → Outbound-LP `/sml/hr-tipps_2026` konvertiert kumuliert >5 Wochen bei 0 (überfällige manuelle Überarbeitung).
**Handlung:** Positiv verbuchen (Kontakt-Tracking intakt & konvertiert). Hebel bleiben: (1) CTA-Brücke Content→Angebot ausbauen, (2) Outbound-LP above-the-fold überarbeiten.
**Status:** identifiziert — Conversion-Basis gesund, Funnel-Brücke + Outbound-LP offen (user-gebunden).

---

### 2026-08-03 — Issue-Update: A6-Index-Coverage — Quote 66,1 % (bestes im Band), Summe nicht-indexiert 25
**Quelle:** Cron-Lauf 2026-08-03 (weekly) — GSC frischer Property-Zugriff
**Betroffene Ebene:** Index-Coverage gesamt (Maßnahme A6)
**Symptom:** Indexierung **72/109 = 66,1 %** — bestes im dokumentierten Band (62,8–66,1 %), +3,3 pp ggü. 27.07. Aber Summe nicht-indexiert (gecrawlt **10** + gefunden **15**) = **25** (vs. 23 am 27.07., +2, unter der 3-W/W-Eskalationsschwelle). Auffällig: **gefunden-nicht-indexiert springt 11 → 15** (neu entdeckte URLs noch nicht gecrawlt), gecrawlt-nicht-indexiert sinkt 12 → 10. Weit vom DoD-Ziel 90 %. Regel Schritt 8: „stagniert > 3 Wochen → Issue" greift weiter.
**Hypothese:** Neue Sitemap-URLs werden entdeckt, aber nicht zeitnah gecrawlt/indexiert — internes Linkgewicht auf die Nachzügler weiter zu dünn. Die 01.07. gebauten 16 additiven Links wirken (9/13 Zielseiten indexiert, Quote steigt), reichen aber für die „gefunden"-Neuzugänge nicht.
**Empfohlene Maßnahme:** A6-Draft `docs/drafts/index-coverage-interne-verlinkung-2026-06-16.md` nachschärfen — zusätzliche additive Links auf die 15 „gefunden-nicht-indexiert"-Seiten aus Top-Performern (claude-in-microsoft-copilot 248 Kl., copilot-in-excel-aktivieren 201 Kl.), dann IndexNow-Resubmit. Rein additiv, Protected Pages ausgespart. Kein Push durch Cron.
**Status:** identifiziert — Quote verbessert, Summe stagniert; wartet auf User-Umsetzung (Draft-Nachschärfung + Push).

---

### 2026-08-03 — Cross-Korrelation: Goldene Pages (GSC × Clarity, präsumtiv organic)
**Quelle:** Cron-Lauf 2026-08-03 (weekly) — GSC Top-Klick-Bringer-Seiten 3M (frisch) × Clarity Top-Pages 3T (API)
**Goldene Pages (in beiden stark):**
- `/wissen/microsoft-copilot-lizenzen` (GSC 160 Kl./3M, Lizenz/Kosten-Cluster; Clarity 13 Visits)
- `/wissen/copilot-cowork-abrechnung-copilot-credits` (GSC 123 Kl./3M + Query „copilot cowork kosten" 10; Clarity **#3**, 13 Visits) — **neu aufgestiegen**, zieht organischen Such-Traffic UND wird real besucht → idealer CTA-Brücke-Kandidat.
**Ungenutztes Potential:** Die GSC-**#1-Seite** `/wissen/claude-in-microsoft-copilot` (**248 Kl./3M**) taucht diese Woche **nicht** in den Clarity-Top-5 auf — hohe Such-Sichtbarkeit, geringe On-Site-Präsenz. Ebenso `/wissen/copilot-in-excel-aktivieren` (201 Kl., Excel-Cluster 102 Kl./3M) — unveränderte Dauer-Lücke.
**Handlung:** Beim nächsten CTA-Welle-Schritt claude-in-microsoft-copilot + Excel-Aktivieren-Seite priorisieren (interne Verlinkung + CTA-Brücke), um den Such-Traffic On-Site zu aktivieren.

---

### 📌 KAMPAGNEN-STATUS (persistent — für Schritt 5c jeden Lauf prüfen)
**Stand 26.06.2026:**
- **Outbound-Cold-Mail:** ✅ **LIVE seit 25.06.2026**, läuft **wochentags**. Versanddomain `copiloten-schule.de` (separat, Reputationsschutz). Landingpages unter `/sml/` (z. B. `/sml/hr-tipps_2026`). → Ab Audit 29.06.: Outbound-Traffic (utm_medium=email bzw. Referrer/Direct aus Mailklicks) vom Organic-Segment **trennen**; `sml_*`-Events + Funnel „Smartlead HR 2026" auswerten.
- **SEA (Google Ads):** ✅ **LIVE (erstmals gemessen 06.07.2026)** — 6 cpc-Sessions/7T + `sml_jump_paid_click` 14. Zielseiten-Check 06.07.: 0/6 auf /wissen/ → korrekt auf Trainings/Konfigurator/LPs. Ab jetzt utm_medium=cpc jede Woche separat segmentieren + Zielseiten-Drift-Check (SEA darf nicht auf /wissen/ landen).
- **CTA-Brücke (`TrainingCTA`, Custom-Tag `content_cta_click`):** ✅ live seit 12.06. **Tracking am 26.06. verifiziert** (Runtime-Test: Klick feuert `clarity('set','content_cta_click',href)` korrekt). 0 Firings in 7T = **keine echten Klicks** (Funnel-Problem), KEIN Bug. Hebel = CTA sichtbarer/attraktiver machen.

> ⚠️ **METHODEN-FIX für Schritt 5b (wichtig):** Die Conversion-Events sind **Custom Tags** (`Clarity.setTag`), NICHT Smart Events. Sie erscheinen NUR unter **Filter → „Benutzerdefinierte Filter" → „Benutzerdefinierte Kategorien" → Dropdown „Tag auswählen"** — NICHT im „Intelligente Ereignisse"-Dropdown. Frühere Läufe prüften nur Smart Events → systematische Untererfassung. **Ab sofort beide Filter prüfen.** Verfügbare Custom-Tags (Stand 26.06.): `booking_click, campaign_mail, campaign_medium, campaign_name, campaign_source, claude_verify_tag, contact_form_submit, danke_page_view, sml_landing_page_visit, visitor_type`. (`content_cta_click`, `mail_click`, `phone_click`, `pdf_download`, `trainer_application_submit` = 0 Firings → tauchen nicht auf, bis sie gefeuert werden.) Outbound-Segmentierung (5c) über `campaign_medium`/`campaign_source`.

*Hinweis: Der ursprüngliche Skill-Kontext „SEA + Outbound ab KW 25" war verfrüht. Maßgeblich ist dieser Status-Block.*

---

### 2026-07-27 — Issue-Update: Dead-Click steigt weiter — API 3T 14,95 % (3. Messung im Anstieg)
**Quelle:** Cron-Lauf 2026-07-27 (weekly) — Clarity API 3T (14,95 %, 107 Sess., 23 Bots, 133 Unique)
**Symptom:** Dead-Click API 3T **14,95 %** (Vorwoche 13,95 %, davor 8,62 %) → dritte Messung mit steigendem Trend, klar über der 10 %-Schwelle (Schritt 7c). Rage-Click 0,93 % (~1 Sess., < 5-Sessions-Schwelle), Quick-Back 0 %, Excessive-Scroll 0 % — sonst ruhig. Scrolltiefe 43,59 %, aktive Zeit 102 s (beide besser als Vorwoche).
**5c-Gegenprüfung NICHT möglich:** Das Clarity-Dashboard war diesen Lauf konto-blockiert (Microsoft-Konto nicht für Projekt wxppg5394j berechtigt) → cpc-/email-Segment-Dead-Click konnte nicht gegengeprüft werden. Treiber bleibt **präsumtiv organisch** (globales `ArticlePopup` via `ContentLayout.tsx`) — konsistent mit dem Zickzack-Muster (21,4 → 8,65 → 17 → 8,62 → 13,95 → 14,95 %), das stark von der Wochen-Mischung Wissensartikel-Traffic abhängt. Kein Code-Defekt-Indiz (ScriptError 0 %, Rage/Quick-Back ruhig).
**Top-Page-Ableitung (PopularPages 3T):** `microsoft-copilot-lizenzen` (13), `claude-in-microsoft-copilot` (12), `/` (12), `eu-ai-act-mitarbeiter-schulung-august-2026` (11), `ki-schulung-mitarbeiter-pflicht` (10) — die Wissensseiten tragen ArticlePopup.
**Bewertung:** Bekanntes, mix-getriebenes Grenzwert-Issue, jetzt am oberen Rand des dokumentierten Bandes. Kein neuer Cron — Fix-Draft `docs/drafts/clarity-fix-copilot-in-outlook-nutzen-tipps.md` (seit 17.06.) liegt vor, Engpass bleibt der User-Push. 5c-Bestätigung nachholen, sobald ein Konto mit Dashboard-Zugang verfügbar ist.
**Status:** identifiziert — weiter eskaliert (Mix-Effekt), Fix-Draft wartet auf User-Push.

---

### 2026-07-27 — Issue (neu): A6-Index-Coverage stagniert >3 Wochen bei 62,8 %
**Quelle:** Cron-Lauf 2026-07-27 (weekly) — GSC-Snapshot 24.07. (kein frischer Zugriff, Konto ohne Property)
**Betroffene Ebene:** Index-Coverage gesamt (Maßnahme A6)
**Symptom:** Indexierung **59/89 = 62,8 %** — seit Wochen im Band 62,8–64,5 %, kein Aufwärtstrend Richtung DoD-Ziel 90 %. Summe nicht-indexiert (gecrawlt 12 + gefunden 11) = **23**, praktisch unverändert (13.07. = 21). **Gecrawlt-nicht-indexiert steigt 10 → 12** seit 13.07. → Google crawlt, bewertet aber weiter als nicht indexierungswürdig (Linkgewicht). Regel Schritt 8: „stagniert > 3 Wochen → Issue-Eintrag".
**Hypothese:** Die am 01.07. gebauten 16 additiven In-Body-Links (Commit `e5902c8`) haben 9/13 A6-Zielseiten indexiert, aber die verbleibenden Nachzügler + neu „gecrawlt-nicht-indexiert"-Seiten brauchen mehr internes Linkgewicht als bisher gesetzt.
**Empfohlene Maßnahme:** A6-Draft `docs/drafts/index-coverage-interne-verlinkung-2026-06-16.md` nachschärfen — zusätzliche additive Links auf die 12 „gecrawlt-nicht-indexiert"-Seiten (aus Top-Performern wie microsoft-copilot-lizenzen, claude-in-microsoft-copilot), dann IndexNow-Resubmit. Rein additiv, Protected Pages ausgespart. Kein Push durch Cron.
**Status:** identifiziert — wartet auf User-Umsetzung (Draft-Nachschärfung + Push).

---

### 2026-07-27 — Cross-Korrelation: Goldene Pages (GSC × Clarity, präsumtiv organic)
**Quelle:** Cron-Lauf 2026-07-27 (weekly) — GSC Top-Klick-Bringer 3M (Snapshot 24.07.) × Clarity Top-Pages 3T (API)
**Goldene Pages (in beiden stark):**
- `/wissen/microsoft-copilot-lizenzen` (GSC: „copilot kosten" 8 + „copilot lizenz kosten" 4 + „copilot preise" 4 + „copilot premium kosten" 4-Cluster; Clarity Top-Page **#1**, 13 Visits)
- `/wissen/claude-in-microsoft-copilot` (GSC „copilot claude" 7; Clarity **#2**, 12 Visits)
→ beide ziehen organischen Such-Traffic UND werden real besucht → ideale CTA-Brücke-Kandidaten. **Neu aufsteigend in Clarity:** `eu-ai-act-mitarbeiter-schulung-august-2026` (#4, 11) + `ki-schulung-mitarbeiter-pflicht` (#5, 10) — der EU-AI-Act-Cluster gewinnt On-Site-Präsenz (zeitkritisch, Deadline 02.08.).
**Ungenutztes Potential (unverändert):** GSC-Top-Cluster `/wissen/copilot-in-excel-aktivieren` („copilot … excel aktivieren" 54+20+13 = 87 Kl./3M) taucht **nicht** in den Clarity-Top-5 auf — hohe Such-Sichtbarkeit, geringe On-Site-Präsenz. Weiter Top-Kandidat für interne Verlinkung + CTA-Brücke.
**Handlung:** Beim nächsten CTA-Welle-Schritt Excel-Aktivieren-Seite priorisieren; EU-AI-Act-Seite vor der 02.08.-Deadline mit CTA-Brücke bestücken.

---

### 2026-07-27 — Methoden-Notiz: Dashboards konto-blockiert → 5b/5c/AlwaysData 2. Woche in Folge nicht erfasst
**Quelle:** Cron-Lauf 2026-07-27 (weekly)
**Beobachtung:** Chrome-Extension war diesmal verbunden, aber alle drei dashboard-gebundenen Quellen sind konto-blockiert: **GSC** (martin@yellow-boat.com ohne Zugriff auf `sc-domain:copilotenschule.de` → „Du hast leider keinen Zugriff auf diese Property"), **AlwaysData** (kein aktiver Login; Zugangsdaten werden regelkonform nicht eingegeben), **Clarity-Dashboard** (Konto nicht für Projekt `wxppg5394j` berechtigt → „nicht vorhanden oder nicht berechtigt"). Der Clarity-API-Token in `website-health-check/.env` funktioniert unabhängig davon (Standard-Metriken 5a OK).
**Konsequenz:** Conversion-Events (5b), Paid/Outbound-Split (5c), Zielseiten-Drift-Check und Defekt-Erkennung (7e) ausgesetzt — **zweite Woche in Folge** (Vorwoche: Extension offline; diese Woche: Konto-Berechtigung). Organische Kern-KPIs (SSR, Protected Pages, GSC-Snapshot, Clarity-API) unberührt.
**Handlung:** In Notification eskaliert — dauerhafte Behebung nötig: (1) Google-Konto mit GSC-Zugriff im Chrome-Profil, (2) Clarity-Projektzugriff für das eingeloggte Microsoft-Konto (oder anderes Konto), (3) AlwaysData-Login. Ohne diese bleiben Conversion-Tracking + Kampagnen-Segmentierung blind.

---

### 2026-07-20 — Issue-Update (Re-Eskalation): Dead-Click zurück über 10 % — API 3T 13,95 %
**Quelle:** Cron-Lauf 2026-07-20 (weekly) — Clarity API 3T (13,95 %, 129 Sess., 16 Bots, 147 Unique)
**Symptom:** Dead-Click API 3T **13,95 %** (Vorwoche 8,62 %) → **wieder klar über der 10 %-Schwelle** (Schritt 7c). Rage-Click 0,78 % (< 5-Sessions-Schwelle), Quick-Back 0 %, Excessive-Scroll 0 % — sonst ruhig. Scrolltiefe 36,79 %, aktive Zeit 90 s.
**5c-Gegenprüfung NICHT möglich:** Die Chrome-Extension war diesen Lauf offline → cpc-/email-Segment-Dead-Click konnte nicht gegengeprüft werden. Der Treiber bleibt **präsumtiv organisch** (globales `ArticlePopup` via `ContentLayout.tsx`) — konsistent mit dem dokumentierten Zickzack-Muster (21,4 % → 8,65 % → 17 % → 8,62 % → 13,95 %), das stark von der Wochen-Mischung Wissensartikel-Traffic abhängt. Kein Code-Defekt-Indiz (keine JS-Fehler, Rage/Quick-Back ruhig).
**Bewertung:** Bekanntes, mix-getriebenes Grenzwert-Issue. Kein neuer Cron — Fix-Draft `docs/drafts/clarity-fix-copilot-in-outlook-nutzen-tipps.md` (seit 17.06.) liegt vor, Engpass ist der User-Push. Top-Page-Ableitung (PopularPages 3T): `microsoft-copilot-lizenzen` (20), `claude-in-microsoft-copilot` (17), `ki-halluzinationen-vermeiden` (14), `copilot-in-outlook-nutzen-tipps` (12) — alle Wissensseiten mit ArticlePopup.
**Status:** identifiziert — re-eskaliert (Mix-Effekt), Fix-Draft wartet auf User-Push. 5c-Bestätigung im nächsten Lauf mit funktionierender Chrome-Extension nachholen.

---

### 2026-07-20 — Trend (positiv): Organik wächst weiter — GSC 3M Klicks +12,6 % W/W
**Beobachtungs-Zeitraum:** 13.07. – 20.07.2026 (GSC 3M, rein organisch, Stand 19.07. aus Daily-Health-Check)
**Event:** Organischer Suchtraffic (GSC, kampagnen-unberührt)
**Trend:** GSC 3M Klicks **1110 → 1250 (+12,6 %)**, Impr. **90.600 → 101.000 (+11,5 %)**, Pos. **9,3 → 9,1** (verbessert). Unter der +25 %-„Verstärken"-Schwelle, aber die stärkste W/W-Bewegung seit Wochen und stetig. Clarity-API-3T-Referrer bestätigen organische Dominanz: Google 69, Direct 39, Bing 11, Ecosia 2.
**Caveat:** Clarity-Organic-Segment und AlwaysData konnten diesen Lauf mangels Chrome nicht sauber segmentiert werden (5c). GSC ist rein organisch und unberührt → der Organik-Trend ist valide.
**Handlung:** Beobachten — organischer Kern gesund, GEO-/Content-Sog hält an. Excel-Aktivieren-Cluster bleibt stärkster Klick-Bringer (copilot in excel aktivieren 53 Kl./3M).

---

### 2026-07-20 — Cross-Korrelation: Goldene Pages (GSC × Clarity, präsumtiv organic)
**Quelle:** Cron-Lauf 2026-07-20 (weekly) — GSC Top-Klick-Bringer-Pages 3M (Stand 19.07.) × Clarity Top-Pages 3T (API)
**Goldene Pages (in beiden stark):** drei statt zwei diese Woche —
- `/wissen/microsoft-copilot-lizenzen` (GSC 116 Kl./3M; Clarity Top-Page **#1**, 20 Visits)
- `/wissen/claude-in-microsoft-copilot` (GSC **#1-Page** mit 224 Kl./3M; Clarity **#2**, 17 Visits)
- `/wissen/ki-halluzinationen-vermeiden` (GSC 161 Kl./3M; Clarity **#3**, 14 Visits) — neu wieder in beiden Top-3
→ alle drei ziehen organischen Such-Traffic UND werden real besucht → ideale CTA-Brücke-Kandidaten.
**Ungenutztes Potential (unverändert):** GSC-#2-Page `/wissen/copilot-in-excel-aktivieren` (165 Kl./3M, stärkster Query-Cluster „copilot … excel aktivieren" 53+19+11 Kl.) taucht **nicht** in den Clarity-Top-5 auf — hohe Such-Sichtbarkeit, geringe On-Site-Präsenz. Weiter Top-Kandidat für interne Verlinkung + CTA-Brücke.
**Handlung:** Beim nächsten CTA-Welle-Schritt Excel-Aktivieren-Seite priorisieren.

---

### 2026-07-20 — Methoden-Notiz: Chrome-Extension offline → 5b/5c/AlwaysData nicht erfasst
**Quelle:** Cron-Lauf 2026-07-20 (weekly)
**Beobachtung:** Die Claude-in-Chrome-Extension war während des Laufs nicht verbunden. Betroffen: **Schritt 4 (AlwaysData-Visits)**, **5b (Conversion-Events / Custom Tags)** und **5c (Paid/Outbound-Segmentierung cpc/email)** — alle drei benötigen das Clarity-/AlwaysData-Dashboard via Chrome. Standard-Clarity-Metriken (5a, API) und GSC (Fallback über Daily-Health-Check-Snapshot 19.07.) sowie SSR + Protected Pages liefen normal.
**Konsequenz für Trends:** Conversion-Rate + cpc/email-Split diese Woche nicht messbar → Defekt-Erkennung (7e) und Zielseiten-Drift-Check (5c) ausgesetzt. Kein Datenverlust für organische Kern-KPIs (GSC/SSR unberührt).
**Handlung:** In Notification an User gespiegelt (Extension bei nächstem Lauf verbinden). Fehlende Segmente im Lauf 27.07. nachholen.

---

### 2026-07-13 — Trend (verstärken/beobachten): SEA (cpc) skaliert 59 → 82 Sessions/7T (+39 %)
**Beobachtungs-Zeitraum:** 06.07. – 13.07.2026 (Clarity Dashboard 7T, Filter `Mittel=cpc`)
**Event:** Bezahlter Suchtraffic (utm_medium=cpc)
**Trend:** cpc-Segment wächst weiter: **59 (10.07.) → 82 Sessions/7T** (+39 %), jetzt ~11,4 % des Gesamt-Traffics (720). Engagement Anlaufphase-typisch: 1,0 Seiten/Sitzung, 35,11 % Scroll, 32 s aktiv. Dead-Click im cpc-Segment nur **4,88 %** (4 Sess.) → SEA weiterhin NICHT der Dead-Click-Treiber.
**5c-Zielseiten-Check:** Lead-Reise-Funnel im cpc-Segment: **0 von 82 Sessions** erreichen Stufe 1 „/wissen/-Artikel" → SEA landet **korrekt NICHT** auf Wissensartikeln. Top-Einstiegsseiten cpc: `/` (76), `/wissen`-Übersicht (5), `/trainings` (1) — kein `/wissen/`-Artikel-Drift. Kein ⚠️.
**Handlung:** Verstärken/Beobachten — Volumen wächst gesund, aber weiter **0 direkte Conversions** aus cpc (Smart Events im cpc-Segment: „Keine Daten"). Nächster Lauf: cpc auf echte Conversion (booking/contact) prüfen.

---

### 2026-07-13 — Beobachtung: Outbound (email) 38 → 36 Sessions/7T (flat), weiter 0 Conversions
**Quelle:** Cron-Lauf 2026-07-13 (weekly) — Clarity Dashboard 7T, Filter `Mittel=email`
**Beobachtung:** Outbound-Segment praktisch unverändert: **38 (10.07.) → 36 Sessions/7T** (~5,0 %). Engagement Kalt-Mail-schwach: 12,56 % Scroll, 15 s aktiv, 1,0 Seiten/Sitzung, Dead-Click 0 %. `sml_landing_page_visit` feuert 10×, aber weiter **kein `sml_booking_click`/`sml_contact_click` mit Daten → 0 Outbound-Conversions**. Alle 36 Einstiege auf `/sml/hr-tipps_2026`, sofortiger Bounce.
**Bewertung:** Jetzt >3 Wochen Laufzeit, kumuliert deutlich >100 LP-Sessions bei 0 Buchungs-/Kontaktklicks. Das Fenster für die manuelle LP-Überarbeitung ist überfällig.
**Handlung:** Gegensteuern (manuell, User) — Above-the-fold/CTA von `/sml/hr-tipps_2026` per Scroll-Heatmap + Recording überarbeiten. Sofortiger Wert/Terminbuchung above the fold. Tracking ist intakt (LP-Visit feuert), Hebel liegt auf der LP selbst.

---

### 2026-07-13 — Issue-Update: Dead-Click entspannt — API 3T 8,62 % (unter Schwelle), Dashboard 7T 10,97 %
**Quelle:** Cron-Lauf 2026-07-13 (weekly) — Clarity API 3T (8,62 %, 174 Sess.) + Dashboard 7T (10,97 %, 79 Sess.)
**Symptom:** Dead-Click API 3T **8,62 %** (Vorwoche 11,11 %) → **erstmals seit Wochen wieder unter der 10 %-Schwelle**. Dashboard 7T **10,97 %** (Vorwoche 12,48 %) → gefallen, aber knapp über 10 %. Rage 0 %, Quick-Back 0 %, Excessive-Scroll 0,14 %, JS-Fehler 0 % — sonst ruhig.
**Caveat (Messfenster):** Die API-3T-Fenster endet Mo-früh = Fr/Sa/So (Wochenende, weniger B2B-/Wissensartikel-Traffic → weniger ArticlePopup-Exposition). Der Rückgang ist teils Mix-Effekt, nicht zwingend struktureller Fix. Dashboard 7T (stabileres Fenster) bleibt grenzwertig.
**5c-Gegenprüfung:** cpc 4,88 %, email 0 % → Treiber bleibt eindeutig **organisch** (globales `ArticlePopup` via `ContentLayout.tsx`), NICHT Kampagne.
**Bewertung:** Keine neue Eskalation (API-3T-Leitwert unter Schwelle), kein neuer Cron. Bekannter Fix-Draft `docs/drafts/clarity-fix-copilot-in-outlook-nutzen-tipps.md` (seit 17.06.) weiter unverpusst.
**Status:** identifiziert — entspannt, aber grenzwertig; Fix-Draft wartet auf User-Push.

---

### 2026-07-13 — Cross-Korrelation: Goldene Pages (GSC × Clarity, organic)
**Quelle:** Cron-Lauf 2026-07-13 (weekly) — GSC Top-Klick-Bringer 3M × Clarity Top-Pages 7T
**Goldene Pages (in beiden stark):** `/wissen/microsoft-copilot-lizenzen` (GSC: „copilot kosten"/„copilot lizenz"/„copilot lizenz kosten"-Cluster ~10 Kl.; Clarity Top-Page #3 mit 42 Visits/7T) und `/wissen/claude-in-microsoft-copilot` (GSC: „copilot claude" 5 + „copilot claude aktivieren" 4; Clarity #2 mit 48 Visits/7T). Beide ziehen organischen Such-Traffic UND werden real besucht → ideale CTA-Brücke-Kandidaten.
**Ungenutztes Potential (unverändert):** GSC-#1-Klick-Bringer `/wissen/copilot-in-excel-aktivieren` (Excel-aktivieren-Cluster **46+19+11+6 = 82 Kl./3M**) ist in Clarity nur **#12 (23 Visits/7T)** — hohe Such-Sichtbarkeit, geringe On-Site-Präsenz. Weiter Top-Kandidat für interne Verlinkung + CTA-Brücke, um den Such-Traffic zu aktivieren.
**Handlung:** Beim nächsten CTA-Welle-Schritt Excel-Aktivieren-Seite priorisieren.

---

### 2026-07-13 — Trend (positiv): Organic wächst weiter (+9 % W/W Clarity, GSC 3M Klicks/Impr +7-8 %)
**Beobachtungs-Zeitraum:** 06.07. – 13.07.2026
**Event:** Organischer Traffic (5c-Segment = Gesamt minus cpc minus email)
**Trend:** Organic/Direct-Segment ~552 → **~602 Sessions/7T (+9 %)** — unter der +25 %-„Verstärken"-Schwelle, aber stetig. GSC 3M rein organisch weiter stark: Klicks **1030 → 1110** (+7,8 %), Impr. **84.600 → 90.600** (+7,1 %), Pos. **9,4 → 9,3**. Neue Referrer-Notiz: LinkedIn erstmals sichtbar (8 Sess./7T), LLM-Referrer aktiv (ChatGPT 2, Copilot 2, DuckDuckGo 4).
**Caveat:** AlwaysData-Gesamt (24h 445, 30T rollierend 5.713) liegt deutlich unter Vorwoche (1085 / 8594) — **nicht organisch-vergleichbar** (enthält Paid/Outbound + Wochenend-Messfenster). GSC (rein organisch) und Clarity-Organic-Segment steigen beide → der AlwaysData-Rückgang ist Kampagnen-Pacing/Messfenster, kein Organic-Problem.
**Handlung:** Beobachten — organischer Kern gesund, GEO-/Content-Sog hält an.
**Beobachtungs-Zeitraum:** 03.07. – 10.07.2026 (Clarity Dashboard 7T, Filter `Mittel=cpc`)
**Event:** Bezahlter Suchtraffic (utm_medium=cpc)
**Trend:** cpc-Segment springt von **6 (06.07.) auf 59 Sessions/7T** — ~10×, jetzt ~9,1 % des Gesamt-Traffics (649). Engagement Anlaufphase-typisch niedrig: 1,0 Seiten/Sitzung, 31,75 % Scroll, 19 s aktiv. `sml_jump_paid_click` feuert 6× (Paid-Jump). Dead-Click im cpc-Segment nur 5,08 % (3 Sess.) → SEA-Traffic ist NICHT der Dead-Click-Treiber.
**5c-Zielseiten-Check:** Keine Hinweise auf /wissen/-Drift — Paid-Jump-Event + Top-Pages (Trainings/Konfigurator/LP) konsistent mit korrekter Zielseiten-Steuerung (wie 06.07. 0/6). Vollständige cpc-Funnel-Neuverifikation diesen Lauf nicht gezogen; kein ⚠️.
**Handlung:** Verstärken/Beobachten — Volumen jetzt bewertbar. Nächster Lauf: cpc-Segment auf echte Conversion prüfen (sml_jump_paid_click → booking/contact) und Zielseiten-Drift erneut gegenprüfen. Noch 0 direkte Conversions aus cpc.

---

### 2026-07-10 — Beobachtung: Outbound (email) 55 → 38 Sessions/7T, weiter 0 Conversions
**Quelle:** Cron-Lauf 2026-07-10 (weekly) — Clarity Dashboard 7T, Filter `Mittel=email`
**Beobachtung:** Outbound-Segment fällt von **55 (06.07.) auf 38 Sessions/7T (~5,9 %)** — Rückgang im rollierenden 7T-Fenster (weniger Versand/Klicks in der Woche). Engagement unverändert Kalt-Mail-schwach: 14,79 % Scroll, 21 s aktiv, 1,0 Seiten/Sitzung, Dead-Click 2,63 %. `sml_landing_page_visit` feuert 11×, aber weiter **kein `sml_booking_click`/`sml_contact_click` mit Daten → 0 Outbound-Conversions**.
**Bewertung:** LP `/sml/hr-tipps_2026` bleibt #2 der Top-Pages (38 Visits/3T), aber sofortiger Bounce. Nach >2 Wochen Laufzeit ist das Fenster für die LP-Heatmap-Prüfung erreicht.
**Handlung:** Beobachten — bei anhaltend 0 `sml_booking_click`/`sml_contact_click` trotz kumuliert >100 LP-Sessions: Above-the-fold/CTA von `/sml/hr-tipps_2026` per Scroll-Heatmap + Recording überarbeiten (manuell).

---

### 2026-07-10 — Issue-Update: Dead-Click weiter ≥10 % (12,48 % 7T / 11,11 % API 3T), Treiber organisch
**Quelle:** Cron-Lauf 2026-07-10 (weekly) — Clarity API 3T (11,11 %, 513 Sess.) + Dashboard 7T (12,48 %, 81 Sess.)
**Symptom:** Dead-Click API 3T **11,11 %** (Vorwoche 13,33 %, leicht rückläufig), Dashboard 7T **12,48 %** (Vorwoche 10,27 %, leicht gestiegen). Beide über der 10 %-Schwelle. Rage 0,39 % (2–3 Sess., < 5-Schwelle), Quick-Back 0 %, Excessive-Scroll 0 % / 0,46 % — sonst ruhig.
**5c-Gegenprüfung:** cpc-Segment 5,08 %, email-Segment 2,63 % → beide klar unter Gesamtwert. Der Treiber bleibt eindeutig **organisch** (globales `ArticlePopup` via `ContentLayout.tsx`), NICHT Kampagne.
**Bewertung:** Seit Wochen im Zickzack um die Schwelle (Mix-Effekt: Anteil Wissensartikel-Traffic). Kein Code-Defekt, bekannter Fix-Draft `docs/drafts/clarity-fix-copilot-in-outlook-nutzen-tipps.md` (seit 17.06.) unverpusht. Kein neuer Cron.
**Status:** identifiziert — dauerhaft grenzwertig, Fix-Draft wartet auf User-Push (in Notification gespiegelt).

---

### 2026-07-10 — Beobachtung: Edge-Browser-Anteil zurück auf ~29 % (mögliches B2B-/SEA-Signal)
**Quelle:** Cron-Lauf 2026-07-10 (weekly) — Clarity API 3T (513 Sess.)
**Beobachtung:** Edge steigt auf **149 Sess. (~29 %)** — Vorwochen 14 % (29.06.) bzw. 24 % (22.06.). Chrome 226 (~44 %), MobileSafari 59, ChromeMobile 33, Firefox 18. Anstieg ~+15 pp W/W — **unter** der 20-pp-Alarmschwelle, aber auffällig.
**Bewertung:** Passt zur B2B-Copilot-Zielgruppe (Microsoft-Enterprise nutzt überdurchschnittlich Edge) und zum Hochlauf von SEA (59 cpc-Sess.) + Outbound. Wahrscheinlich Mix aus organischem B2B-Shift und Paid-Zufluss.
**Handlung:** Beobachten — kein Handlungsbedarf. Bei erneutem Anstieg > 20 pp neu bewerten und gegen cpc-Browserverteilung gegenprüfen.

---

### 2026-07-10 — Cross-Korrelation: Goldene Pages (GSC × Clarity, überwiegend organic)
**Quelle:** Cron-Lauf 2026-07-10 (weekly) — GSC Top-Klick-Bringer 3M × Clarity PopularPages 3T
**Goldene Pages (in beiden stark):** `/wissen/microsoft-copilot-lizenzen` (GSC: rankt für „copilot kosten"/Lizenz-Cluster; Clarity #4 mit 34 Visits) und `/wissen/claude-in-microsoft-copilot` (GSC: „claude in microsoft copilot" 3 Kl./„copilot claude" 4 Kl.; Clarity #6 mit 32 Visits). Beide ziehen organischen Such-Traffic UND werden real besucht → ideale CTA-Brücke-Kandidaten (falls noch nicht Welle 1/2).
**Ungenutztes Potential:** Der GSC-#1-Klick-Bringer `/wissen/copilot-in-excel-aktivieren` (Excel-aktivieren-Cluster: 44+18+9+6 Kl./3M) taucht **nicht** in den Clarity-Top-6 auf — hohe Such-Sichtbarkeit, aber geringe On-Site-Sichtbarkeit/Verweil. Kandidat für interne Verlinkung + CTA-Brücke, um den Such-Traffic zu aktivieren.
**Handlung:** Beobachten/Verstärken — beim nächsten CTA-Welle-Schritt Excel-Aktivieren-Seite priorisieren.

---

### 2026-07-06 — Trend (NEU): SEA (Google Ads / cpc) gestartet — erste Messung
**Beobachtungs-Zeitraum:** 29.06. – 06.07.2026 (Clarity Dashboard 7T, Filter `Mittel=cpc`)
**Event:** Bezahlter Suchtraffic (utm_medium=cpc)
**Trend:** Erstmals cpc-Sessions messbar: **6/7T** (Vorwochen 0). Zusätzlich neues Smart-Event `sml_jump_paid_click` mit **14 Sessions** (Paid-Jump-Klick). Engagement des cpc-Segments: 1,0 Seiten/Sitzung, 41,83 % Scroll, 9 s aktiv — noch sehr klein, Anlaufphase.
**5c-Zielseiten-Check:** Lead-Reise-Funnel im cpc-Segment: **0 von 6 Sessions** erreichen Stufe 1 „/wissen/-Artikel besucht" → SEA landet **korrekt NICHT** auf Wissensseiten, sondern auf Trainings/Konfigurator/LPs. Kein ⚠️ (Regel Schritt 5c erfüllt).
**Ursache:** SEA-Kampagne live geschaltet (Stand 26.06. noch „nicht gestartet"; `VITE_GOOGLE_ADS_ID` inzwischen aktiv).
**Handlung:** Beobachten — Volumen noch zu klein für Bewertung. Ab nächstem Lauf cpc-Segment separat auf Conversion prüfen (sml_jump_paid_click → booking/contact). Zielseiten-Check jede Woche wiederholen (SEA darf nicht auf /wissen/ driften).

---

### 2026-07-06 — Issue-Update: Dead-Click weiter ≥10 %, aber rückläufig
**Quelle:** Cron-Lauf 2026-07-06 (weekly) — Clarity API 3T (13,33 %) + Dashboard 7T (10,27 %, 61 Sess.)
**Symptom:** Dead-Click API 3T **13,33 %** (↓ von 17 % am 29.06.), Dashboard 7T **10,27 %** (↓ von 15,02 %). Zweiter Wert nur knapp über der 10 %-Schwelle. Rage/Quick-Back/Excessive-Scroll/ScriptError alle 0 %.
**5c-Gegenprüfung:** Outbound-Segment (email, 55 Sess.) = **0 % Dead-Click**; cpc = 0 %. → Treiber unverändert **organisch** (globales `ArticlePopup` via `ContentLayout.tsx`), NICHT Kampagne.
**Bewertung:** Klarer Rückgang zweite Woche, aber weiter über Schwelle → Issue bleibt formal offen. Bekannter Fix-Draft `docs/drafts/clarity-fix-copilot-in-outlook-nutzen-tipps.md` (seit 17.06.) unverpusht. Kein neuer Cron.
**Status:** identifiziert — rückläufig, Fix-Draft wartet auf User-Push (in Notification gespiegelt).

---

### 2026-07-06 — Beobachtung: Outbound-Segment skaliert (21 → 55 Sessions), weiter 0 Conversions
**Quelle:** Cron-Lauf 2026-07-06 (weekly) — Clarity Dashboard 7T, Filter `Mittel=email`
**Beobachtung:** Outbound-Cold-Mail wächst auf **55 Sessions/7T (~9,3 % von 594)** — mehr als verdoppelt ggü. 21 (29.06.). Engagement bleibt Kalt-Mail-typisch niedrig: 1,02 Seiten/Sitzung, 12,89 % Scrolltiefe, 16 s aktive Zeit. `sml_landing_page_visit` feuert (12), aber weiter **keine `sml_booking_click`/`sml_contact_click` mit Daten → 0 Outbound-Conversions**.
**Bewertung:** Volumen steigt (mehr Versand), Qualität/Engagement unverändert schwach. LP `/sml/hr-tipps_2026` ist #2 der Top-Pages (17/3T), aber sofortiger Bounce. Nach 2 Wochen Laufzeit (ab 25.06.) nähert sich das Fenster für die LP-Heatmap-Prüfung.
**Handlung:** Beobachten — bei anhaltend 0 `sml_booking_click`/`sml_contact_click` trotz jetzt >50 LP-Sessions: LP-Above-the-fold/CTA von `/sml/hr-tipps_2026` überarbeiten (manuelle Scroll-Heatmap + Recording).

---

### 2026-06-29 — Issue (Re-Eskalation): Dead-Click zurück über 10 %-Schwelle
**Quelle:** Cron-Lauf 2026-06-29 (weekly) — Clarity API 3T (17 %) + Dashboard 7T (15,02 %, 67 Sess.) + Dashboard 3T (10,29 %, 7 Sess.)
**Betroffene Page (Ableitung aus PopularPages):** organische /wissen-Seiten via globales `ArticlePopup` (über `ContentLayout.tsx`). Top-organische Page 3T: `/wissen/ki-halluzinationen-vermeiden` (21), dann `/` (14), `copilot-cowork-abrechnung-credits` (13), `claude-in-microsoft-copilot` (8).
**Symptom:** Dead-Click-Rate API 3T springt von 8,65 % (22.06.) auf **17 %** — fast verdoppelt, klar über der 10 %-Schwelle (Schritt 7c). Dashboard 7T 15,02 %. Rage 1 %, Quick-Back/Excessive-Scroll/ScriptError 0 % (sonst alles ruhig).
**5c-Gegenprüfung (Kampagnen-Segment):** Outbound-Segment (`campaign_medium=email`, 21 Sess.) zeigt **0 % Dead-Click** → die Eskalation kommt **nicht** aus der Outbound-Kampagne, sondern aus dem organischen Traffic. SEA ist nicht live. Damit ist der bekannte Treiber bestätigt: `ArticlePopup` (lucide-x-Icon ohne `pointer-events-none` + 300-ms-Fade + ~32-px-Hit-Area), site-weit auf Wissensseiten.
**Hypothese (Schwankungs-Ursache):** Der 3T-Wert reagiert stark auf die Page-Mischung. In Wochen mit hohem Anteil Wissensartikel-Traffic (Popup feuert nach 20 s) steigt Dead-Click; sinkt der Anteil, fällt er (vgl. 21,4 % → 8,65 % → 17 % Zickzack). Der niedrige Wert der Vorwochen war also kein nachhaltiger Fix, nur Mix-Effekt — der eigentliche Code-Treiber besteht weiter.
**Empfohlene Maßnahme:** Den **bereits erstellten** Fix-Draft pushen — `docs/drafts/clarity-fix-copilot-in-outlook-nutzen-tipps.md` (Overlay-Wrapper im Closing `pointer-events-none`, Backdrop dismissibel + `cursor-pointer`, X-Button 44×44 px + `<X pointer-events-none>`), plus optional sessionStorage-Frequency-Cap. Scope: `ArticlePopup` ist geteilt → wirkt site-weit (bewusst freigeben). Kein neuer Cron — Fix liegt vor, Engpass ist der Push.
**Status:** identifiziert — re-eskaliert (Fix-Draft seit 17.06. unverpusht; an User gespiegelt)

---

### 2026-06-29 — Beobachtung (Erstmessung): Outbound-Segment klein & sehr niedrig-engagiert
**Quelle:** Cron-Lauf 2026-06-29 (weekly) — Clarity Dashboard 7T, Filter `campaign_medium=email`
**Beobachtung:** Outbound-Cold-Mail (seit 25.06. live) erzeugt **21 Sessions/7T (~4,7 % von 446)**. Engagement extrem niedrig: **13 s aktive Zeit, 10,4 % Scrolltiefe, 1,0 Seiten/Sitzung, 0 % Dead-Click**. Conversion-seitig: `sml_landing_page_visit` feuert (LP-Besuche), aber **`sml_booking_click`/`sml_contact_click`/`sml_offers_click` tauchen NICHT in den Custom-Tags-mit-Daten auf → 0 Outbound-Conversions** bisher. Die eine echte Conversion der Woche (`contact_form_submit`, Wert „direct") stammt **nicht** aus dem email-Segment.
**Bewertung:** Für eine erste Kalt-B2B-Woche erwartbar (Benchmark E2E 0,5–2 %, hier noch 0). Die LP `/sml/hr-tipps_2026` ist bereits #2 der Top-Pages (17 Visits/3T), aber Besucher bouncen sofort (13 s, 1 Seite). Hebel liegt auf der LP selbst (sofortiger Wert/CTA above the fold), nicht im Tracking.
**Handlung:** Beobachten — 2 Wochen Laufzeit abwarten, dann LP-Scroll-Heatmap + Recording von `/sml/hr-tipps_2026` prüfen (manuell). Bei weiterhin 0 `sml_booking_click`/`sml_contact_click` trotz ≥50 LP-Sessions: LP-CTA/Above-the-fold überarbeiten.

---

### 2026-06-29 — Trend (Reversal): Edge-Browser-Shift zurückgebildet
**Beobachtungs-Zeitraum:** 22.06. – 29.06.2026 (Clarity API 3T, 100 Sessions)
**Event:** Browser-Verteilung
**Trend:** Edge fällt auf **14 Sessions (~14 %)** — Vorwoche 25 (~24 %). Chrome 55 (~55 %), ChromeMobile 11, MobileSafari 11. Der am 22.06. notierte Edge-Anstieg (mögliches B2B-Signal) hat sich damit **zurückgebildet** (~ -10 pp, unter der 20-pp-Alarmschwelle).
**Ursache (vermutet):** Der Edge-Peak der Vorwoche war wahrscheinlich Wochen-Rauschen, kein struktureller B2B-Shift. Outbound-Traffic (seit 25.06.) bringt eher Mobile/Chrome-Mix (mehr Mobile diese Woche: 19 vs. 12).
**Handlung:** Beobachten — kein Handlungsbedarf. Edge-Anteil als normales Schwanken werten; nur bei erneutem, anhaltendem Anstieg > 20 pp neu bewerten.

---

### 2026-06-22 — Trend (verstärken): Neuer organischer Cluster „Copilot Cowork Abrechnung / Credits"
**Beobachtungs-Zeitraum:** 19.06. – 22.06.2026 (3T-API)
**Event:** Organischer/interner Traffic auf neu aufgestiegene Themen-Seite
**Trend:** `/wissen/copilot-cowork-abrechnung-copilot-credits` ist erstmals **#2 der Top-Pages (16 Visits/3T)** — direkt hinter der Homepage (21) und vor `/workshops` (8), `microsoft-copilot-lizenzen` (7) und `ki-halluzinationen-vermeiden` (7). Die Seite taucht zugleich als **stärkster interner Referrer (13)** auf — sie verteilt also auch Traffic weiter. PageTitle „Copilot Cowork Abrechnung: Copilot Credits ab Juli 2026" bestätigt die Zuordnung.
**Ursache (vermutet):** Aktuelles, zeitgebundenes Thema (Copilot-Credits-Abrechnung ab Juli 2026) trifft Suchintention kurz vor Inkrafttreten. Passt ins GEO-/Aktualitäts-Muster (vgl. Outlook-Tipps- und Claude-in-Copilot-Cluster). **GSC bestätigt** (3M, frisch 22.06.): Query „copilot cowork kosten" ist mit **7 Klicks / 28 Impr.** neu auf Platz #3 der Klick-Bringer — d. h. die Seite zieht echten organischen Such-Traffic, nicht nur internen. CTR auffällig hoch (7/28 = 25 %), aber niedrige Impressionen → Keyword-Set noch ausbaufähig. **Hinweis:** Genau diese TSX (`CopilotCoworkAbrechnungCredits.tsx`) hatte am 17.06. uncommittete lokale Änderungen — Traffic läuft auf der Live-Version.
**Handlung:** Verstärken — (1) Keyword-Breite erhöhen (verwandte Fragen rund um Copilot-Credits/Abrechnung/Preis ab Juli 2026, um die niedrigen Impressionen zu heben); (2) CTA-Brücke (TrainingCTA) auf dieser Seite ergänzen, sobald sie Teil der nächsten Welle wird — sie ist bereits stärkster interner Referrer (13) und damit ein guter Funnel-Einstieg.

---

### 2026-06-22 — Trend (positiv): Dead-Click bleibt unter Schwelle, weiter sinkend
**Beobachtungs-Zeitraum:** 2026-06-15 bis 2026-06-22
**Event:** Dead-Click-Rate (3T-API)
**Trend:** 21,4 % (10.06.) → 9,33 % (15.06.) → **8,65 % (22.06. 3T)** — zweite Woche in Folge unter der 10 %-Eskalationsschwelle, leicht weiter gefallen. Rage-Click, Quick-Back, Excessive-Scroll alle **0 %**. ScriptError-Rate **0 %** (Vorwoche 0,35 % React-Hydration-Fehler) → ebenfalls entspannt.
**Ursache (vermutet):** Der 11.06.-Deploy (CTA-Brücke ohne X-Icon/Overlay) + abnehmendes Gewicht der alten Dead-Click-Treiber-Seite. Der site-weite ArticlePopup-Fix (Draft 17.06.) ist noch **nicht** gepusht — die Entspannung kommt also (noch) nicht von dort.
**Handlung:** Beobachten — kein Eskalations-Cron nötig. ArticlePopup-Fix-Draft bleibt für User-Review offen (kann Dead-Click weiter senken, ist aber nicht mehr dringend).

---

### 2026-06-22 — Beobachtung: Browser-Mix verschiebt sich Richtung Edge (mögliches B2B-/SEA-Signal)
**Quelle:** Cron-Lauf 2026-06-22 (weekly) — Clarity API 3T (104 Sessions)
**Beobachtung:** Edge steigt auf **25 Sessions (~24 %)** — Vorwoche 12 % (9 Sess.). Chrome fällt auf ~40 % (42), Safari 21 % (22). Device PC 91 / Mobile 12, OS Windows 59 / macOS 31. Länder: Deutschland 90 von 104.
**Bewertung:** Edge-Anstieg ist **unter** der 20-pp-Alarmschwelle (Schritt 7d), aber auffällig. Microsoft-Enterprise-Umgebungen nutzen überdurchschnittlich Edge — passt zur B2B-Copilot-Zielgruppe. **Rein organisch:** SEA/Outbound sind (Stand 22.06., lt. User) noch **nicht** gestartet (verzögert), also kein Paid-Effekt. Wahrscheinlich ein organischer B2B-Mix-Shift.
**Handlung:** Beobachten. Sobald SEA tatsächlich startet, gegen die UTM-cpc-Verteilung gegenprüfen — bis dahin als organisches Signal werten.

---

### 2026-06-17 — Issue-Update: Dead-Click-Treiber lokalisiert → Fix vorgeschlagen
**Quelle:** Cron-Lauf 2026-06-17 (`copilotenschule-seo-clarity-fix-copilot-in-outlook-nutzen-tipps`) — Code-Diagnose im Repo (kein Push)
**Betroffene Page:** `/wissen/copilot-in-outlook-nutzen-tipps` (Treiber-Element ist aber **global**)
**Befund:** Die Elemente `svg.lucide.lucide-x[1]` und `DIV.absolute.backdrop-blur-sm[1]` stammen **nicht** aus dem Artikel-TSX, sondern aus der globalen Komponente `src/components/ArticlePopup.tsx` (Lead-Gen-Popup, nach 20 s, via `ContentLayout.tsx:238` auf allen Wissensseiten).
**Korrektur der Hypothese vom 10.06.:** X-Icon **und** Backdrop haben einen funktionierenden `onClick={handleClose}` — das Popup schließt korrekt. Sie sind also **keine** funktionslosen Dead-Ends. Reale Ursachen: (1) das `<X>`-SVG hat kein `pointer-events-none` → Clarity protokolliert den Klick auf dem SVG statt auf dem Button-mit-Handler; (2) 300-ms-Fade in `handleClose` wirkt wie Nicht-Reaktion → Dead-Click-Heuristik + Mehrfachklicks; (3) ~32-px-Hit-Area (unter 44 px); (4) eigentliches Anti-Pattern: auf der Top-Seite ist „Popup schließen" die #1-Aktion (22,86 %).
**Empfohlene Maßnahme:** Code-Diff in `docs/drafts/clarity-fix-copilot-in-outlook-nutzen-tipps.md` — (A) Overlay-Wrapper im Closing `pointer-events-none`; (B) Backdrop dismissibel lassen + `cursor-pointer`/`aria-hidden` (NICHT `pointer-events-none`); (C) X-Button 44×44 px + `<X pointer-events-none>`. Strategisch (separat): sessionStorage-Frequency-Cap + sanfterer Trigger.
**Scope-Warnung:** `ArticlePopup` ist geteilt → Fix wirkt site-weit. Bewusst freigeben.
**Status:** **fix vorgeschlagen** (Draft erstellt, kein Push) — wartet auf User-Review/Umsetzung via GitHub Desktop.

---

### 2026-06-15 — Trend (positiv): Dead-Click unter Schwelle gefallen
**Beobachtungs-Zeitraum:** 2026-06-01 bis 2026-06-15
**Event:** Dead-Click-Rate (3T-API)
**Trend:** 11 % (01.06.) → 19,35 % (09.06.) → 21,4 % (10.06.) → **9,33 % (15.06. 3T)** — erstmals unter 10 %-Schwelle. Dashboard 7T zeigt 15,38 % (44 von 286 Sessions), was den älteren Hochpunkt einschließt.
**Ursache (vermutet):** Der 11.06.-Deploy (Kannibalisierungs-Fix live, CTA-Brücke in src/) hat vermutlich das X-Icon-/Backdrop-Problem auf `/wissen/copilot-in-outlook-nutzen-tipps` entschärft — oder diese Seite verliert Traffic und damit der Dead-Click-Treiber an Gewicht. Klärung: Heatmap-Cron 17.06. prüft.
**Handlung:** Beobachten — 3T-Wert liegt unter Schwelle, kein Eskalations-Cron nötig. Fix-Cron 17.06. (copilotenschule-seo-clarity-fix-copilot-in-outlook-nutzen-tipps) macht Heatmap-Drilldown und schreibt ggf. Fix-Diff oder schließt das Issue.

---

### 2026-06-15 — Issue-Update: Custom-Conversion-Tags jetzt sichtbar
**Quelle:** Cron-Lauf 2026-06-15 (weekly) — Clarity Dashboard 7T
**Vorheriger Status (09.06.):** Custom-Tags (außer trainer_application_submit) erschienen nicht unter ihrem technischen Namen. User-Verifikation empfohlen.
**Neuer Status:** `phone_click` (1), `pdf_download` (1), `mail_click` (1), `contact_form_submit` (1) erscheinen jetzt im Dashboard 7T. Zusätzlich Smart Events: „Kontaktieren Sie uns" (2), „Ausgehender Klick" (2), „Formular absenden" (1).
**Bewertung:** Entweder hat der Filter-Fehler (Smart statt Custom) jetzt korrekt gesetzt, oder echte Conversions sind passiert. Alle Events bei 1 Session — kein KRITISCH-Alarm (Schwelle ≥ 3 → 0). Custom-Tag-Tracking-System funktioniert.
**Status:** ✅ geschlossen — Custom-Tags sind messbar. Baseline für künftige Defekt-Erkennung: alle 6 Events ≥ 1.

---

### 2026-06-10 — Issue: Funnel-Bruch Content→Angebot (gesamtsystemisch)
**Quelle:** Cron-Lauf 2026-06-10 (monthly) — Clarity Dashboard 30T, Funnel „Lead-Reise: SEO → Angebot → Kontakt"
**Betroffene Pages:** alle High-Traffic-Wissensartikel (Top: `/wissen/copilot-in-outlook-nutzen-tipps` 73, `/wissen` 50, `/` 48, `/wissen/claude-in-microsoft-copilot` 36, `/wissen/ki-halluzinationen-vermeiden` 33)
**Symptom:** 297 Sessions (61,9 % von 480) erreichen Funnel-Stufe 1 (Wissensartikel), **0 %** gehen weiter zu Stufe 2 (Trainings/Konfigurator). Seiten/Sitzung = 1,0. Konversionsrate des Funnels 0 %. Funnel-Rate < 2 %-Schwelle massiv unterschritten.
**Hypothese:** SEO bringt Besucher auf einzelne Wissensartikel, aber es fehlt die kontextuelle Brücke zum Angebot — kein In-Content-CTA, kein „Passendes Training"-Block, schwache interne Verlinkung Artikel→Angebot. Besucher lesen genau einen Artikel und verlassen die Seite.
**Empfohlene Maßnahme:** Wiederverwendbare TSX-CTA-Komponente („Passendes Training zu diesem Thema") mittig + am Ende jedes Top-Wissensartikels. Pattern-Transfer.
**Status:** in Umsetzung — **Welle 1 live (24.06.)**, siehe Update unten.

---

### 2026-06-24 — Issue-Update: Funnel-Bruch Content→Angebot — Welle 1 live, erste Bewegung
**Quelle:** Verifikations-Cron `copilotenschule-seo-pattern-transfer-2026-06-24` — Clarity API 3T (198 Sess.) + SSR-Live-Check (Outlook) + Quellcode-Prüfung.
**Maßnahme umgesetzt:** `src/components/TrainingCTA.tsx` live auf den 3 Welle-1-Seiten (Outlook live verifiziert: 2× „Passendes Training" im SSR-HTML, Meta/H1/Canonical unverändert; Excel + Claude im committeten Quellcode an je 2 Touchpoints), zusätzlich auf `/wissen/copilot-cowork-abrechnung-credits`. Rein additiv (Protected-Pages-Regel eingehalten).
**Erste Wirkung:** Seiten/Sitzung **1,0 → 1,12**; Angebotsseiten erhalten Sessions (Trainings-Übersicht 26, Strategie-Workshop 9) → Funnel-Stufe 2 nicht mehr leer. **Custom-Tag `content_cta_click` ist über die Clarity-Export-API nicht abfragbar** → exakte Stufe-1→2-Rate nur im Dashboard-UI prüfbar; dort vor dem Welle-2-Push einmal verifizieren. Keine UX-Regression (Rage 1,01 %, Excessive-Scroll/ScriptError 0 %).
**Status:** beobachten — Welle 2 (5 Artikel inkl. 2 Protected Pages) freigeben; KPI-Ziele Seiten/Sitzung > 1,2 und Stufe 1→2 ≥ 5 % noch offen.

---

### 2026-06-10 — Issue-Update: Dead-Click 21,4 % — Heatmap lokalisiert die Treiber
**Quelle:** Cron-Lauf 2026-06-10 (monthly) — Clarity API 3T (21,37 %) + Dashboard 30T (15,42 %, 74 Sess.) + Heatmap-Drilldown
**Betroffene Page:** `/wissen/copilot-in-outlook-nutzen-tipps` (Top-Seite, 73 Visits/30T; Heatmap 48 Pageviews / 35 Klicks)
**Symptom:** Dead-Click-Rate eskaliert weiter (11,1 → 11 → 19,4 → **21,4 %** 3T). Heatmap-Klickverteilung: **#1 `svg.lucide.lucide-x[1]` = 8 Klicks (22,86 %)**, #2 Textlink „Für die Basic-Funktionen…" 2 (5,71 %), **#3 `DIV.absolute.backdrop-blur-sm[1]` 2 (5,71 %)**.
**Hypothese (jetzt belegt):** Das meistgeklickte Element der Seite ist ein `lucide-x` (Schließen-Icon) ohne sinnvolle Funktion + ein `backdrop-blur`-Overlay-Div, das Klicks abfängt. Beides klassische Nicht-Navigations-Ziele. Eskalation korreliert zeitlich mit dem Aufstieg dieser Seite auf #1.
**Empfohlene Maßnahme:** TSX prüfen — X-Icon funktional machen/entfernen, Backdrop dismissibel machen oder `cursor-default`/`pointer-events-none`.
**Status:** identifiziert — Folge-Cron `copilotenschule-clarity-fix-copilot-in-outlook-nutzen-tipps` (+7 Tage) angelegt.

---

### 2026-06-10 — Trend (verstärken): Zwei neue organische Cluster
**Beobachtungs-Zeitraum:** 27.05. – 10.06.2026
**Event:** Organischer Traffic auf neu aufgestiegene Themen-Seiten
**Trend:** `/wissen/copilot-in-outlook-nutzen-tipps` von ~0 auf **73 Visits/30T (Top-Seite)** · `/wissen/claude-in-microsoft-copilot` auf **36 Visits/30T (#4)**. GSC bestätigt einen breiten „Claude in Copilot"-Long-Tail (Dutzende Varianten) + „Copilot in Outlook"-Queries. Clarity-LLM-Referrer aktiv (ChatGPT 1/3T; Vorwoche 9/7T).
**Ursache (vermutet):** GEO-/Content-Sog — Schnellantwort-Blöcke + kundenorientierte FAQ + aktuelle Themen (Claude-in-Copilot, Outlook-Praxis) werden organisch und von LLMs aufgegriffen.
**Handlung:** Verstärken — diese Cluster im Content-Block (B3) priorisieren UND zuerst die Conversion-Brücke einbauen (sonst verpufft der Traffic, siehe Funnel-Issue oben).

---

### 2026-06-09 — Issue-Update: Dead-Click-Rate eskaliert auf 19,4 %
**Quelle:** Cron-Lauf 2026-06-09 (weekly) — Clarity API 3T (19,35 %) + Dashboard 7T (19,38 %, 44 Sessions)
**Betroffene Page:** Top-Pages 7T — `/wissen/copilot-in-outlook-nutzen-tipps` (45 Visits, neu #1), `/` (21), `/wissen/ki-halluzinationen-vermeiden` (17)
**Symptom:** Dead-Click-Rate von 11 % (01.06.) auf 19,4 % gestiegen — fast verdoppelt, deutlich über Schwelle ≥ 10 %. In beiden Messquellen konsistent (API 3T = 19,35 %, Dashboard 7T = 19,38 %), also kein Messartefakt.
**Hypothese:** Die neu aufgestiegene Top-Page `/wissen/copilot-in-outlook-nutzen-tipps` (von ~0 auf 45 Visits) ist wahrscheinlicher Treiber des Anstiegs — vermutlich ein Element, das wie ein Link/Button aussieht, aber keiner ist (Icon, nicht-verlinktes Bild, CTA-Padding außerhalb des `<a>`-Tags). Bestehende Hypothese vom 01.06. (nicht-verlinkte Logos/Icons auf `/`) gilt weiter.
**Empfohlene Maßnahme:** Clarity-Heatmap für `/wissen/copilot-in-outlook-nutzen-tipps` und `/` öffnen, Dead-Click-Cluster lokalisieren, betroffenes TSX-Element fixen (Klick-Zone vergrößern oder Non-Link-Element als `cursor-default` markieren). Priorität erhöht — Wert nähert sich 20 %.
**Status:** identifiziert — eskaliert

---

### 2026-06-09 — Trend-Reversal: Google holt Top-Referrer-Position zurück
**Beobachtungs-Zeitraum:** 02.06. – 09.06.2026
**Event:** Organischer Suchmaschinen-Traffic (Referrer)
**Trend:** 7T-Referrer (Clarity): Google 120 (+ google.de 2 = 122), interner Traffic 30, Perplexity 6, NortonSafeSearch 4, Teams-CDN 3, ChatGPT 2, Bing 2, google.de 2, Claude.ai 1, Ecosia 1. **DuckDuckGo komplett aus der Top-Liste verschwunden** (Vorwoche noch #1 mit 40 Sessions). Google dominiert jetzt klar.
**Ursache (vermutet):** Der DuckDuckGo-Spike der Vorwoche war wahrscheinlich ein einmaliger Bing/IndexNow-Crawl-Effekt, kein Strukturtrend. Die DuckDuckGo-These vom 01.06. ist damit entkräftet. Google-Indexierung steigt langsam (44 % → 47 %) und liefert wieder den Großteil des organischen Traffics.
**Handlung:** Beobachten — keine Überreaktion auf einzelne Wochenwerte. Google bleibt strategischer Fokus, IndexNow weiter nach jedem Deploy.

---

### 2026-06-09 — Beobachtung: LLM-Referrer aktiv + Custom-Tag-Conversion-Lücke
**Quelle:** Cron-Lauf 2026-06-09 (weekly), Clarity Dashboard 7T
**Beobachtung 1 (positiv — GEO):** Erstmals messbarer LLM-Referrer-Traffic: Perplexity 6, ChatGPT 2, Claude.ai 1 = **9 Sessions/7T aus KI-Suchmaschinen**. Bestätigt die LLM-Sichtbarkeit (GEO-Score 82). → Verstärken: GEO-freundliche Bausteine (Schnellantwort-Blöcke, kundenorientierte FAQs) zahlen sich aus, beim Content-Block weiter einsetzen.
**Beobachtung 2 (Issue — Tracking):** Von 6 definierten Custom-Conversion-Tags feuert nur `trainer_application_submit` (1 Session). `contact_form_submit`, `konfigurator_submit`, `mail_click`, `phone_click`, `pdf_download` erscheinen NICHT unter ihrem technischen Namen im Dashboard. Clarity-Auto-Smart-Events zeigen dagegen „Kontaktieren Sie uns" (4) + „Formular absenden" (1) → Kontakt-Conversions passieren real, werden aber von den Custom-Tags nicht erfasst.
**Hypothese:** Custom-Event-Tags (außer `trainer_application_submit`) sind evtl. nicht korrekt deployt oder feuern nicht. KEIN automatischer Defekt-Alarm möglich, da dies die erste vollständige Conversion-Event-Messung ist (kein ≥ 3 → 0-Baseline vorhanden).
**Empfohlene Maßnahme:** User-Verifikation — Custom-Tag-Code auf `/kontakt` (Formular), Trainings-Konfigurator, `mailto:`/`tel:`-Links und PDF-Downloads prüfen. Tag-Implementierung ggf. nachziehen, damit künftige Conversion-Raten valide gemessen werden.
**Status:** identifiziert — User-Verifikation empfohlen

---

### 2026-06-01 — Issue: Dead-Click-Rate 11 % (persistent)
**Quelle:** Cron-Lauf 2026-06-01 (weekly)
**Betroffene Page:** Hauptsächlich Top-3-Pages (/, /wissen, /wissen/bessere-entscheidungen-mit-ki — zusammen 47 von 100 Sessions)
**Symptom:** Dead-Click-Rate 11 % (3T-Durschnitt via API) — liegt über Schwelle ≥ 10 %. Bereits am 28.05.2026 erste Messung: 11,11 %. Persistentes Problem, nicht einmalig.
**Hypothese:** Wahrscheinlichste Ursachen: (1) Navigationselemente die wie Links aussehen, aber keine sind (z.B. nicht-verlinkte Logos/Icons). (2) CTAs die optisch klickbar wirken, aber Dead-Zones haben (Padding außerhalb des `<a>`-Tags). (3) Scrollbar-Elemente die für klickbar gehalten werden. Top-Pages mit 15-16 Sessions sind `/` und `/wissen` — hier zuerst prüfen.
**Empfohlene Maßnahme:** Clarity Heatmap für `/` und `/wissen/bessere-entscheidungen-mit-ki` öffnen, Dead-Click-Clustering identifizieren. Dann: betroffenes Element in TSX-Datei finden, Klick-Zone vergrößern oder Non-Link-Element als `cursor-default` markieren.
**Status:** identifiziert

---

### 2026-06-01 — Trend: DuckDuckGo überholt Google als Top-Referrer
**Quelle:** Cron-Lauf 2026-06-01 (weekly), Clarity API 3T-Daten
**Beobachtungs-Zeitraum:** 29.05. – 01.06.2026 (erste Clarity-Langmessung)
**Event:** Organischer Suchmaschinen-Traffic
**Trend:** DuckDuckGo: 40 Sessions | Google: 18 Sessions | Direct: 23 Sessions
DuckDuckGo liefert 2,2× mehr Traffic als Google im gemessenen Zeitraum.
**Ursache (vermutet):** DuckDuckGo nutzt Bing-Index. IndexNow (bereits im Deploy aktiv per A5) hat Bing schneller gecrawlt als Google. Zielgruppe (B2B, IT-affin, datenschutzbewusst) bevorzugt möglicherweise DuckDuckGo/Edge. EdgeMobile mit 47 % ist dominanter Browser — passt zu Microsoft-Unternehmensumgebung.
**Handlung:** Verstärken — IndexNow-Pings weiterhin nach jedem Deploy. Bing Webmaster Tools beobachten. Google Indexierung bleibt strategisch wichtig (GSC Maßnahmen weiterführen).

---

### 2026-08-12 — Pattern: Angebots-CTA-Brücke auf Goldenen Pages fehlt
**Quelle:** Monatsreview 12.08.2026 (monthly)
**Beobachtete Pages:** /wissen/microsoft-copilot-lizenzen, /wissen/claude-in-microsoft-copilot, /wissen/copilot-in-outlook-nutzen-tipps, /wissen/copilot-tipps-tricks-produktivitaet (GSC-Top × Clarity-Traffic, organic — die vier „Goldenen Pages")
**Pattern:** Diese vier Seiten tragen gemeinsam den organischen Kern-Traffic UND das beste Engagement (Scroll/aktive Zeit). Was ihnen fehlt: eine prominente, kontextuelle Angebots-Brücke (CTA zu Trainings/Konfigurator) im Body nach dem ersten Sinnabschnitt — aktuell nur Footer-CTA. Der Clarity-Funnel belegt die Folge: Stufe 1 (Wissens-Artikel) 1.621 Sess. → Stufe 2 (Angebot) nur 3 (0,19 %).
**Empfehlung:** Wiederverwendbare, additive CTA-Brücken-Komponente (content_cta_click ist bereits als Event vorhanden) auf allen vier Goldenen Pages einbauen. microsoft-copilot-lizenzen ist Protected Page → nur additiv, PR-Regel beachten. Übertragung danach auf weitere Top-Wissensartikel.
**Status:** identifiziert → Folge-Cron `copilotenschule-pattern-transfer-2026-08-26` legt Code-Diff-Draft an

### 2026-08-12 — Issue: Bremse microsoft-copilot-lizenzen (CTR 0,6 %)
**Quelle:** Monatsreview 12.08.2026 (monthly)
**Betroffene Page:** /wissen/microsoft-copilot-lizenzen
**Symptom:** 34.542 Impressionen/3M, aber nur 204 Klicks = CTR **0,6 %** (Site-Schnitt 1,2 %). Gleichzeitig ist es Clarity-Top-2-Page (36 Visits/30T) und Goldene Page — der Traffic ist da, aber sowohl die SERP-CTR als auch die Weiterleitung ins Angebot (Funnel-Stufe 2 ~0) sind schwach. Größtes ungehobenes Volumen im kaufnahen Kosten-/Lizenz-/Preis-Cluster (Schläfer „copilot kosten" 1.414 Impr., „copilot lizenz" 1.305).
**Hypothese:** SERP-Snippet (Title/Meta) trifft die kaufnahen Kosten/Preis-Queries nicht scharf genug; oben fehlt eine klare Kosten-Antwortbox; kein kontextueller Angebots-CTA.
**Empfohlene Maßnahme:** (a) Title/Meta auf Kosten/Preis-Schläfer schärfen + Kosten-Antwortbox oben; (b) additiver Angebots-CTA. PROTECTED PAGE → jede Snippet-Änderung als Diff dokumentieren, reversibel testen, H1/Canonical/erste 100 Wörter unberührt.
**Status:** identifiziert → Folge-Cron `copilotenschule-clarity-fix-microsoft-copilot-lizenzen` (19.08.) legt Fix-Draft an

### 2026-08-12 — Trend: LLM-Traffic (AIPlatform) erstmals als eigener Kanal messbar
**Beobachtungs-Zeitraum:** 12.07.–12.08.2026
**Event:** Kanal „AIPlatform" (Clarity) + ChatGPT/Perplexity/Gemini-Referrer
**Trend:** AIPlatform 61 Sessions/30T, ChatGPT-Referrer 39–42, dazu Gemini/Perplexity vereinzelt. Erster Monat, in dem LLM-getriebener Traffic als eigenständiger, quantifizierbarer Kanal auftritt. Deckt sich mit dem Wettbewerbs-/LLM-Check: copilotenschule.de wird von ChatGPT/Perplexity/Suche durchgängig als erster spezialisierter Anbieter genannt (B2-Hub).
**Ursache (vermutet):** GEO-Strategie (Hub-Artikel + Zitierbarkeit) greift; B2-Hub rankt #1 für die Strategie-Abfrage.
**Handlung:** Verstärken — GEO-Content-Linie beibehalten, Zitierbarkeit der Hub-Artikel weiter ausbauen. Sobald Clarity „AI-Sichtbarkeit"-BETA im Projekt aktiviert ist: Citation-/Bot-Activity-Report als Primärquelle nutzen.

### 2026-08-12 — Trend: Kosten/Preis-Cluster als kaufnaher GSC-Schläfer
**Beobachtungs-Zeitraum:** 12.07.–12.08.2026
**Event:** GSC-Queries copilot kosten / copilot lizenz / copilot lizenz kosten / copilot preise / copilot training
**Trend:** Hohe Impressionen bei schwacher CTR/Position — „copilot kosten" 12 Kl./1.414 Impr., „copilot lizenz" 6/1.305, „copilot training" 5/1.324 (transaktional!). 28T-Bestätigung: „copilot preise" 4/293 neu aufgetaucht. SEA-korreliert (Kosten-Keywords konvertieren im cpc-Segment).
**Ursache (vermutet):** kaufnahe Intention, aber Seiten ranken (noch) nicht stark genug / Snippet trifft nicht.
**Handlung:** Verstärken — organisch bespielen (Snippet-/Content-Optimierung auf microsoft-copilot-lizenzen, siehe Issue oben), SEA-Daten als SEO-Recherchequelle nutzen. Verknüpfung mit laufendem A/B-Test „Preise auszeichnen" (Cron ab-test-preise-weekly-report).

### 2026-12-09 — Issue: Bremse claude-in-microsoft-copilot (Trend-Artikel ohne Brücke)
**Quelle:** Monatsreview 09.12.2026 (monthly), Clarity-Seitenfilter + Heatmap 30T, API 3T
**Betroffene Page:** /wissen/claude-in-microsoft-copilot
**Symptom:** 351 Sitzungen/30T, in den letzten 3 Tagen 151 von 582 Sitzungen (26 %). GSC 28T 126 Klicks / 8.085 Impr. / Pos. 5,8. Conversions: 1× angebot_bruecke_click, sonst null. Heatmap Desktop: Top-Klick (14,7 %) ist der Kasten „Update vom August", der inhaltlich hinter dem Artikelstand „November" zurückliegt; kein Trainings-/Download-Element in den Top 12. Wahrscheinlicher Treiber des Dead-Click-Sprungs auf 17,7 % (API 3T).
**Hypothese:** Leser suchen aktuelle Infos und klicken in den Update-Kasten; danach gibt es kein sichtbares nächstes Angebot.
**Empfohlene Maßnahme:** Update-Kasten aktualisieren und klickbar machen, Download-Box nach Schnellantwort, Brücke „Claude und Cowork im Unternehmen einführen". Rein additiv.
**Status:** identifiziert → Folge-Cron `copilotenschule-clarity-fix-claude-in-microsoft-copilot` (16.12.) vom Scheduler abgelehnt, manuell anzulegen

### 2026-12-09 — Pattern: Sichtbare Download-Möglichkeit wird genutzt
**Quelle:** Monatsreview 09.12.2026 (monthly), Clarity-Seitenfilter 30T
**Beobachtete Pages:** /guidelines (215 Sess., 32 Formular/lead ≈ 15 %), /wissen/copilot-in-excel-aktivieren (erstmals 3× Herunterladen, 1 lead), /wissen/copilot-betriebsrat (2× pdf_download)
**Pattern:** Wo ein Leitfaden sichtbar angeboten wird, laden Ratgeber-Leser ihn herunter. Ratgeber ohne Download-Angebot (Outlook 386, Tipps & Tricks 472, Claude 351) liefern 0 Leads.
**Übertragungs-Kandidaten:** copilot-in-outlook-nutzen-tipps, copilot-tipps-tricks-produktivitaet, claude-in-microsoft-copilot, microsoft-copilot-lizenzen (Protected, nur additiv)
**Status:** identifiziert → Folge-Cron `copilotenschule-pattern-transfer-2026-12-23` vom Scheduler abgelehnt, manuell anzulegen

### 2026-12-09 — Trend: Angebots-Brücke und Funnel-Stufe 2 ziehen an
**Beobachtungs-Zeitraum:** 09.11.–09.12.2026
**Event:** angebot_bruecke_click 2 → 6 Sitzungen/30T; organische Funnel-Stufe 2 von 2 auf 14 Sitzungen (0,12 % → 0,68 %). Stufe 3 weiter 0.
**Handlung:** Verstärken — Brücke auf Claude- und Outlook-Artikel ausrollen, Kombination mit Download-Box testen.

### 2026-12-09 — Trend (Kanal): Bing-Netzwerk im Paid-Segment, Zielgruppenanzeigen dominieren
**Beobachtungs-Zeitraum:** 09.11.–09.12.2026
**Event:** PaidSearch 195 → 274/30T. Referrer im Paid-Segment: google 147, bing 47, Yahoo 36, MSN 7, Outlook 3 → Bing-Netzwerk ~93 (November ~10). Bing-Ads MTD Dezember: 2.402 von 2.563 Impressionen aus Zielgruppenanzeigen (CTR 0,42 %), Suchanzeigen CTR 4,97 %. Paid gesamt: 2× Kontaktieren, 0 Formulare.
**Handlung:** Zielgruppenanzeigen abschalten, UET reparieren oder pausieren (User-Aufgabe).
