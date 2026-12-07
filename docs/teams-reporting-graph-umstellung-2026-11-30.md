# Teams-Reporting: Umstellung Webhook → Graph-API (30.11.2026)

**Warum:** Der Workflows-/Power-Automate-Webhook (`TEAMS_WEBHOOK_MARKETING_SEA` in `website-health-check/.env`, Host `...powerplatform.com/powerautomate/...`) liefert seit 03.08.2026 dauerhaft **HTTP 401 `DirectApiAuthorizationRequired`** („The OAuth authorization scheme is required"). Der Trigger verlangt einen authentifizierten Aufruf; das Skript `scripts/post-report-to-teams.sh` postet aber anonym (nur SAS-Signatur in der URL). Microsoft hat anonyme Webhook-Trigger abgesichert. Das Payload-Format des Skripts (Adaptive Card) ist korrekt — nur der Endpunkt lehnt ab.

**Entscheidung (User, 30.11.2026):** Reporting auf die **Microsoft-Graph-API** umstellen (Post als Teams-Kanal-Nachricht über den M365-/Outlook-Login). Kein Webhook, kein Secret, nichts läuft ab.

**Kanal-Koordinaten (verifiziert 30.11.2026, Testpost erfolgreich):**
- Team „Yellow-Boat Consulting" → `teamId = 28ebb484-7a6d-4334-8361-e9b645bb52fb`
- Kanal „Marketing und SEA" → `channelId = 19:c6e7def3afaf4065bcd04ec261633b0e@thread.tacv2`

**Post via MCP-Tool** `mcp__ms365__teams_send_channel_message`:
- `teamId`, `channelId` (siehe oben)
- `subject`: "SEO-Audit copilotenschule.de — <YYYY-MM-DD>"
- `bodyType`: "html", `body`: HTML-Kurzfassung (`<p>`/`<ul>`/`<strong>`)

**Status Cron-Umstellung:** Der Weekly-Audit-Cron (`trig_015C5VqAomT3KVXpyDawUEbX`) konnte im autonomen Cron-Lauf 30.11. NICHT per `update_trigger` umgestellt werden (gerätegebundener Task → Prompt-Änderung braucht User-Freigabe, die im Skip-Approvals-Modus nicht einblendbar ist). **Noch anzuwenden:** In einer normalen (nicht-geplanten) Cowork-Unterhaltung „stell den SEO-Audit-Cron auf den Graph-Weg um" sagen — der neue Schritt-11-Text liegt unten bereit; die Änderung ersetzt nur Schritt 11, alles andere bleibt identisch.

## Neuer Schritt 11 (ersetzt den Webhook-Block)

Nach dem Status-Log (Schritt 9) den Bericht über `mcp__ms365__teams_send_channel_message` in den Kanal „Marketing und SEA" posten (teamId/channelId siehe oben), bodyType html. Kurzfassung ~15-25 Zeilen (SSR, GSC-Index bereinigt, GSC-Leistung, Traffic-Mix, Bing-Ads-MTD, Clarity-Kernmetriken, Conversion-Events+Rate, Goldene Pages, Protected Pages, Entscheidung, offene User-Handlungen). Zusätzlich Markdown nach `/tmp/seo-teams-report.md`. Erfolg → „Teams-Post: gepostet ✅ (via Graph-API)" im Log. Bei 429/Fehler: 30-60 s warten, 1× retry, sonst Notification; Audit nie abbrechen (additiv). Webhook-Skript nicht mehr aufrufen.
