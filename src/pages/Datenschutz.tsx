import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import { openConsentSettings } from "@/lib/consent";

/**
 * Datenschutzerklärung nach DSGVO (Art. 13/14), BDSG, TDDDG.
 *
 * Pflichtangaben gem. § 5 TMG / § 2 DDG sind im Impressum (Impressum.tsx).
 * Diese Seite behandelt ausschließlich Datenschutz.
 *
 * Letzter Stand: 09.12.2026
 * Wichtig: Diese Erklärung wurde nach bestem Wissen erstellt, ersetzt aber
 * keine anwaltliche Prüfung. Bei rechtlich kritischen Anwendungsfällen bitte
 * von Datenschutzanwalt/-anwältin gegenchecken lassen.
 *
 * 03.08.2026: Abschnitt 6b (Google Analytics 4) ergänzt — GA4 wurde über
 * den bestehenden Google-Tag (GT-WRFMDNVV, Consent Mode v2) aktiviert.
 * 18.09.2026: Abschnitt 6c (Microsoft Advertising UET) ergänzt.
 * 27.10.2026: Abschnitt 6d (Werbe-Klick-Kennungen und Kampagnenparameter) ergänzt.
 * 09.12.2026: Consent-Umbau. Neuer Abschnitt 5 (Einwilligung, Cookie-Einstellungen,
 *   localStorage consent-v2), Clarity jetzt Abschnitt 6 und nur mit Einwilligung,
 *   Google/UET laden erst nach Zustimmung.
 */

const SLUG = "datenschutz";
const PAGE_TITLE = "Datenschutzerklärung";

const Datenschutz = () => {
  return (
    <div className="min-h-screen">
      <SEOHead
        title={PAGE_TITLE}
        description="Datenschutzerklärung von copilotenschule.de — Welche Daten wir verarbeiten, warum, auf welcher Rechtsgrundlage und wie Sie Ihre Rechte geltend machen."
        canonicalUrl={`https://copilotenschule.de/${SLUG}`}
      />
      <Header />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-5xl lg:text-7xl font-semibold tracking-tight leading-[1.1] mb-4">
            Datenschutzerklärung
          </h1>
          <p className="text-muted-foreground mb-12">Stand: 9. Dezember 2026</p>

          <div className="prose prose-slate max-w-none space-y-10">
            {/* ====================================================== */}
            <section>
              <h2 className="text-2xl font-bold mb-3">1. Verantwortliche Stelle</h2>
              <p>
                Verantwortlich für die Datenverarbeitung auf dieser Website im Sinne der
                Datenschutz-Grundverordnung (DSGVO) ist:
              </p>
              <div className="bg-muted/40 border-l-4 border-primary p-5 rounded-r-lg my-4">
                <p className="font-semibold">Yellow-Boat Consulting, Martin Lang</p>
                <p>
                  Nussbaumerstrasse 26<br />
                  50823 Köln, Deutschland
                </p>
                <p className="mt-2">
                  E-Mail: <a href="mailto:martin@yellow-boat.com" className="text-primary hover:underline">martin@yellow-boat.com</a><br />
                  Telefon: <a href="tel:+4922195018774" className="text-primary hover:underline">+49 221 950 187 74</a>
                </p>
                <p className="text-sm text-muted-foreground mt-3">
                  „copilotenschule.de" ist eine Marke der Yellow-Boat Consulting.
                  Vollständige Anbieterangaben siehe <a href="/impressum" className="text-primary hover:underline">Impressum</a>.
                </p>
              </div>
              <p>
                Ein gesetzlich vorgeschriebener Datenschutzbeauftragter ist nicht bestellt,
                da die gesetzlichen Voraussetzungen hierfür (§ 38 BDSG) nicht erfüllt sind.
              </p>
            </section>

            {/* ====================================================== */}
            <section>
              <h2 className="text-2xl font-bold mb-3">2. Allgemeine Hinweise</h2>
              <p>
                Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend den
                gesetzlichen Datenschutzvorschriften (DSGVO, BDSG, TDDDG) sowie dieser
                Datenschutzerklärung. Die Nutzung unserer Website ist in der Regel ohne Angabe
                personenbezogener Daten möglich. Soweit auf unseren Seiten personenbezogene Daten
                (z. B. Name, Anschrift oder E-Mail-Adressen) erhoben werden, erfolgt dies stets
                freiwillig.
              </p>
              <p>
                Die Datenübertragung im Internet (z. B. bei der Kommunikation per E-Mail) kann
                Sicherheitslücken aufweisen. Ein lückenloser Schutz der Daten vor dem Zugriff
                durch Dritte ist nicht möglich. Die Übertragung dieser Website erfolgt jedoch
                ausschließlich verschlüsselt über HTTPS (TLS).
              </p>
            </section>

            {/* ====================================================== */}
            <section>
              <h2 className="text-2xl font-bold mb-3">3. Hosting und Server-Logfiles</h2>
              <p>
                Diese Website wird gehostet bei der <strong>alwaysdata SARL</strong>, 91 Rue
                du Faubourg Saint-Honoré, 75008 Paris, Frankreich. Die Server stehen in
                Frankreich (EU). Mit dem Hosting-Anbieter besteht ein Vertrag zur
                Auftragsverarbeitung gemäß Art. 28 DSGVO.
              </p>
              <p>
                Beim Aufruf der Website erhebt unser Server automatisch sogenannte Server-Logfiles:
              </p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Anonymisierte IP-Adresse</li>
                <li>Datum und Uhrzeit des Zugriffs</li>
                <li>Aufgerufene URL und HTTP-Statuscode</li>
                <li>Übertragene Datenmenge</li>
                <li>Referrer (zuvor besuchte Seite, falls übermittelt)</li>
                <li>Browser-Typ und -Version, Betriebssystem</li>
              </ul>
              <p>
                <strong>Zweck:</strong> Auslieferung der Website, Sicherstellung des Betriebs,
                Schutz vor Missbrauch und statistische Auswertung (siehe Abschnitt 4).
                <br />
                <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse
                am stabilen, sicheren Betrieb der Website).
                <br />
                <strong>Speicherdauer:</strong> Logfiles werden nach maximal 14 Tagen automatisch
                gelöscht oder anonymisiert weiter aggregiert.
              </p>
            </section>

            {/* ====================================================== */}
            <section>
              <h2 className="text-2xl font-bold mb-3">4. Reichweitenmessung durch AlwaysData Analytics</h2>
              <p>
                Unser Hosting-Anbieter alwaysdata stellt uns aggregierte Statistikdaten zur Verfügung,
                die ausschließlich aus den oben genannten Server-Logfiles abgeleitet werden:
              </p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Anzahl eindeutiger Besucher pro Tag/Monat</li>
                <li>Aufgerufene URLs (anonymisiert aggregiert)</li>
                <li>Verteilung von Browser, Land, Suchmaschinen-Bots</li>
              </ul>
              <p>
                Es werden <strong>keine Cookies</strong> gesetzt und keine personenbezogenen
                Profile gebildet. Die Auswertung erfolgt rein server-seitig auf den Logfiles
                des Hosters.
              </p>
              <p>
                <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse
                an statistischer Auswertung zur Verbesserung des Angebots).
              </p>
            </section>

            {/* ====================================================== */}
            <section>
              <h2 className="text-2xl font-bold mb-3">5. Einwilligung, Cookie-Einstellungen und Speicherung Ihrer Auswahl</h2>
              <p>
                Dienste, die Cookies setzen oder auf Ihr Endgerät zugreifen und dafür Ihre Einwilligung
                brauchen, starten auf dieser Website erst, nachdem Sie zugestimmt haben. Vor Ihrer
                Entscheidung wird keines der in den Abschnitten 6 bis 6d genannten Skripte geladen. Im
                Banner können Sie mit einem Klick alles akzeptieren oder alles ablehnen oder unter
                „Einstellungen“ getrennt entscheiden:
              </p>
              <ul className="list-disc pl-6 space-y-1">
                <li><strong>Statistik:</strong> Microsoft Clarity (Abschnitt 6) und Google Analytics 4 (Abschnitt 6b)</li>
                <li><strong>Marketing:</strong> Google Ads (Abschnitt 6a), Microsoft Advertising (Abschnitt 6c) und das Speichern von Werbe-Klick-Kennungen (Abschnitt 6d)</li>
              </ul>
              <p>
                <strong>Speicherung Ihrer Auswahl:</strong> Wenn Sie mindestens einer Kategorie
                zustimmen, speichern wir Ihre Auswahl im lokalen Speicher Ihres Browsers
                (localStorage, Schlüssel <code>consent-v2</code>) zusammen mit dem Zeitpunkt und einer
                Versionsnummer. Diese Angaben verlassen Ihr Gerät nicht. Nach 12 Monaten fragen wir
                erneut. Eine Ablehnung speichern wir nicht dauerhaft; der Banner erscheint deshalb beim
                nächsten Aufruf der Website wieder. Ein älterer Eintrag unter dem Schlüssel{" "}
                <code>consent-ads-v1</code> wird beim nächsten Speichern Ihrer Auswahl entfernt.
                Rechtsgrundlage für diesen Eintrag ist §&nbsp;25 Abs.&nbsp;2 Nr.&nbsp;2 TDDDG sowie
                Art.&nbsp;6 Abs.&nbsp;1 lit.&nbsp;f DSGVO (berechtigtes Interesse, Ihre Entscheidung
                zu beachten und nachzuweisen).
              </p>
              <p>
                <strong>Widerruf:</strong> Sie können Ihre Einwilligung jederzeit mit Wirkung für die
                Zukunft widerrufen oder ändern, über den Link „Cookie-Einstellungen“ am Ende jeder
                Seite oder hier:{" "}
                <button
                  type="button"
                  onClick={openConsentSettings}
                  className="text-primary underline hover:no-underline"
                >
                  Cookie-Einstellungen öffnen
                </button>
                . Beim Widerruf setzen wir die Einwilligungssignale der Dienste auf „abgelehnt“,
                löschen die Cookies der betroffenen Dienste auf dieser Domain und laden die Seite
                neu, damit keine bereits geladenen Skripte weiterlaufen.
              </p>
            </section>

            {/* ====================================================== */}
            <section>
              <h2 className="text-2xl font-bold mb-3">6. Microsoft Clarity (Statistik, einwilligungsbasiert)</h2>
              <p>
                Mit Ihrer Einwilligung in die Kategorie „Statistik“ nutzen wir{" "}
                <strong>Microsoft Clarity</strong>, einen Dienst der Microsoft Ireland Operations
                Limited, One Microsoft Place, South County Business Park, Leopardstown, Dublin 18,
                Irland („Microsoft“). Clarity zeigt uns, welche Seiten Besuchern weiterhelfen und wo
                sie hängen bleiben, zum Beispiel weil ein Element nicht anklickbar ist oder ein
                Abschnitt übersprungen wird. Danach verbessern wir unsere Inhalte.
              </p>
              <p>
                Ohne Ihre Einwilligung wird das Clarity-Skript nicht geladen; es findet dann keine
                Verarbeitung durch Clarity statt.
              </p>
              <p><strong>Was Clarity erhebt:</strong></p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Mausbewegungen, Klicks und Scroll-Verhalten (Heatmaps)</li>
                <li>Sitzungsaufzeichnungen als Nachbildung der Seitenansicht und Ihrer Interaktionen (kein Video)</li>
                <li>Aufgerufene URLs, Verweildauer, Klickpfade, Herkunftsseite</li>
                <li>Ereignisse bei Kontaktanfragen, Klicks auf E-Mail oder Telefon und PDF-Downloads (Liste siehe unten)</li>
                <li>Browser, Betriebssystem, Gerätetyp und ungefähres Land</li>
              </ul>
              <p>
                Ereignisse, die wir an Clarity melden: <code>contact_form_submit</code>,{" "}
                <code>trainer_application_submit</code>, <code>konfigurator_submit</code>,{" "}
                <code>mail_click</code>, <code>phone_click</code>, <code>pdf_download</code>. Sie
                enthalten keine Formularinhalte.
              </p>
              <p>
                <strong>Cookies:</strong> Clarity setzt mit Ihrer Einwilligung die Cookies{" "}
                <code>_clck</code> (pseudonyme Clarity-Nutzerkennung und Einstellungen für diese
                Website) und <code>_clsk</code> (fasst mehrere Seitenaufrufe zu einer Sitzung
                zusammen). <code>_clck</code> bleibt bis zu 12 Monate gespeichert, <code>_clsk</code>{" "}
                einen Tag (Prüfung im Browser am 9. Dezember 2026). Zusätzlich können Cookies auf
                Domains von Microsoft gesetzt werden (u.&nbsp;a. <code>MUID</code>, <code>CLID</code>,{" "}
                <code>ANONCHK</code>, <code>MR</code>, <code>SM</code>). Nur wenn Sie zusätzlich
                „Marketing“ zustimmen, teilt Clarity Daten mit Microsoft Advertising.
              </p>
              <p>
                <strong>Speicherdauer bei Microsoft:</strong> Laut Microsoft werden Daten zur
                Wiedergabe von Sitzungsaufzeichnungen 30 Tage gespeichert, Klick- und Heatmap-Daten
                sowie markierte Aufzeichnungen bis zu 9 Monate.
              </p>
              <p>
                <strong>Rollenverteilung und Drittland:</strong> Microsoft verarbeitet die über
                Clarity erhobenen Daten nach eigenen Angaben als eigener Verantwortlicher und nicht als
                unser Auftragsverarbeiter; maßgeblich ist dafür die Microsoft-Datenschutzerklärung.
                Laut Microsoft werden Clarity-Daten in Rechenzentren in den USA gespeichert und
                verarbeitet. Microsoft ist unter dem EU-US Data Privacy Framework zertifiziert.
              </p>
              <p>
                <strong>Rechtsgrundlage:</strong> Ihre Einwilligung nach Art.&nbsp;6 Abs.&nbsp;1
                lit.&nbsp;a DSGVO und §&nbsp;25 Abs.&nbsp;1 TDDDG. Widerruf jederzeit über
                „Cookie-Einstellungen“ (Abschnitt 5).
              </p>
              <p>
                Weitere Informationen:{" "}
                <a
                  href="https://privacy.microsoft.com/de-de/privacystatement"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  Microsoft-Datenschutzerklärung
                </a>
                .
              </p>
            </section>

            {/* ====================================================== */}
            <section>
              <h2 className="text-2xl font-bold mb-3">6a. Google Ads Conversion-Tracking (Marketing, einwilligungsbasiert)</h2>
              <p>
                Wir schalten Werbeanzeigen über Google Ads (Google Ireland Limited, Gordon House,
                Barrow Street, Dublin 4, Irland). Um zu messen, ob unsere Anzeigen zu Anfragen führen,
                nutzen wir das Google-Ads-Conversion-Tracking mit dem Consent Mode v2 von Google.
              </p>
              <p>
                <strong>Ohne Ihre Einwilligung</strong> in „Marketing“ wird das Google-Ads-Tag nicht
                ausgeführt. Haben Sie weder „Statistik“ noch „Marketing“ zugestimmt, lädt unsere
                Website überhaupt kein Google-Skript, und es werden keine Daten an Google übermittelt.
              </p>
              <p>
                <strong>Mit Ihrer Einwilligung</strong> setzt Google Cookies (z.&nbsp;B.{" "}
                <code>_gcl_au</code>), um Anzeigenklicks mit Aktionen auf unserer Website (z.&nbsp;B.
                dem Aufruf der Bestätigungsseite nach einer Anfrage) zu verknüpfen. Rechtsgrundlage
                ist Ihre Einwilligung nach Art.&nbsp;6 Abs.&nbsp;1 lit.&nbsp;a DSGVO sowie §&nbsp;25
                Abs.&nbsp;1 TDDDG. Dabei kann eine Übermittlung von Daten in die USA stattfinden;
                Google ist unter dem EU-US Data Privacy Framework zertifiziert.
              </p>
              <p>
                <strong>Widerruf:</strong> jederzeit über „Cookie-Einstellungen“ (Abschnitt 5).
                Weitere Informationen:{" "}
                <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">
                  Google-Datenschutzerklärung
                </a>
                .
              </p>
            </section>

            {/* ====================================================== */}
            <section>
              <h2 className="text-2xl font-bold mb-3">6b. Google Analytics 4 (Statistik, einwilligungsbasiert)</h2>
              <p>
                Mit Ihrer Einwilligung in „Statistik“ nutzen wir <strong>Google Analytics 4
                (GA4)</strong>, einen Webanalysedienst der Google Ireland Limited, Gordon House, Barrow
                Street, Dublin 4, Irland. Ohne diese Einwilligung wird GA4 nicht konfiguriert und
                setzt keine Cookies.
              </p>
              <p>
                <strong>Mit Ihrer Einwilligung</strong> setzt GA4 Cookies (z.&nbsp;B.{" "}
                <code>_ga</code>, <code>_ga_&lt;ID&gt;</code>) und erhebt pseudonymisierte
                Nutzungsdaten (z.&nbsp;B. besuchte Seiten, Verweildauer, grobe Standort- und
                Geräteinformationen, Herkunft des Zugriffs). GA4 speichert die IP-Adresse nach
                Angaben von Google nicht: Sie wird nur kurzzeitig zur groben Standortbestimmung
                verwendet und anschließend verworfen. Rechtsgrundlage ist Ihre Einwilligung nach
                Art.&nbsp;6 Abs.&nbsp;1 lit.&nbsp;a DSGVO sowie §&nbsp;25 Abs.&nbsp;1 TDDDG. Dabei kann
                eine Übermittlung von Daten in die USA stattfinden; Google ist unter dem EU-US Data
                Privacy Framework zertifiziert.
              </p>
              <p>
                Aufbewahrungsdauer in GA4: Ereignisdaten werden nach 2 Monaten gelöscht, Daten auf
                Nutzerebene nach 14 Monaten ohne neue Aktivität. Google-Signale (Verknüpfung mit
                angemeldeten Google-Konten) sind deaktiviert.
              </p>
              <p>
                <strong>Widerruf:</strong> jederzeit über „Cookie-Einstellungen“ (Abschnitt 5).
                Weitere Informationen:{" "}
                <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">
                  Google-Datenschutzerklärung
                </a>
                {" "}sowie{" "}
                <a href="https://support.google.com/analytics/answer/12017362" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">
                  Hinweise zu Google Analytics 4 und Datenschutz
                </a>
                .
              </p>
            </section>

            {/* ====================================================== */}
            <section>
              <h2 className="text-2xl font-bold mb-3">6c. Microsoft Advertising Conversion-Tracking (Marketing, einwilligungsbasiert)</h2>
              <p>
                Wir schalten Werbeanzeigen über Microsoft Advertising (Microsoft Ireland Operations
                Limited, One Microsoft Place, South County Business Park, Leopardstown, Dublin 18,
                Irland). Um zu messen, ob unsere Anzeigen zu Anfragen führen, nutzen wir{" "}
                <strong>Universal Event Tracking (UET)</strong>.
              </p>
              <p>
                <strong>Ohne Ihre Einwilligung</strong> in „Marketing“ wird das UET-Skript nicht
                geladen; es werden keine Daten an Microsoft Advertising übermittelt.
              </p>
              <p>
                Das UET-Tag lädt mit Ihrer Marketing-Einwilligung zusätzlich Microsoft Clarity, das
                Microsoft Advertising für die Messung von Conversions nutzt (u.&nbsp;a. Terminbuchung,
                Absenden eines Formulars). Für diese Verarbeitung gilt Abschnitt 6 entsprechend.
              </p>
              <p>
                <strong>Mit Ihrer Einwilligung</strong> setzt Microsoft Cookies (u.&nbsp;a.{" "}
                <code>_uetsid</code>, <code>_uetvid</code>), um Anzeigenklicks mit Aktionen auf
                unserer Website (z.&nbsp;B. dem Aufruf der Bestätigungsseite nach einer Anfrage) zu
                verknüpfen. Rechtsgrundlage ist Ihre Einwilligung nach Art.&nbsp;6 Abs.&nbsp;1
                lit.&nbsp;a DSGVO sowie §&nbsp;25 Abs.&nbsp;1 TDDDG. Dabei kann eine Übermittlung von
                Daten in die USA stattfinden; Microsoft ist unter dem EU-US Data Privacy Framework
                zertifiziert.
              </p>
              <p>
                <strong>Widerruf:</strong> jederzeit über „Cookie-Einstellungen“ (Abschnitt 5).
                Weitere Informationen:{" "}
                <a href="https://privacy.microsoft.com/de-de/privacystatement" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">
                  Microsoft-Datenschutzerklärung
                </a>
                .
              </p>
            </section>

            {/* ====================================================== */}
            <section>
              <h2 className="text-2xl font-bold mb-3">6d. Werbe-Klick-Kennungen und Kampagnenparameter (Marketing, einwilligungsbasiert)</h2>
              <p>
                Wenn Sie über eine Anzeige bei Google Ads oder Microsoft Advertising auf unsere
                Website gelangen, enthält die aufgerufene Adresse in der Regel eine Klick-Kennung
                (bei Google <code>gclid</code>, <code>gbraid</code> oder <code>wbraid</code>, bei
                Microsoft <code>msclkid</code>) und Kampagnenparameter (<code>utm_source</code>,{" "}
                <code>utm_medium</code>, <code>utm_campaign</code>, <code>utm_term</code>,{" "}
                <code>utm_content</code>). Zusätzlich halten wir fest, welche Seite unserer Website
                Sie zuerst aufgerufen haben und von welcher Domain Sie gekommen sind.
              </p>
              <p>
                <strong>Nur mit Ihrer Einwilligung</strong> in „Marketing“ speichern wir
                diese Angaben für 90 Tage in Ihrem Browser (localStorage, Schlüssel{" "}
                <code>attribution-v1</code>). Ohne Einwilligung wird nichts gespeichert; ein
                vorhandener Eintrag wird gelöscht. Wenn Sie die Website-Daten dieser Domain in
                Ihrem Browser entfernen, ist auch dieser Eintrag weg.
              </p>
              <p>
                Wenn Sie ein Kontaktformular absenden, übermitteln wir die gespeicherten Angaben
                zusammen mit Ihrer Anfrage an unseren Server und hängen sie an die interne
                Benachrichtigung an. Klicken Sie auf „Erstgespräch vereinbaren“, senden wir sie als
                Ereignis an Google Analytics 4. Zweck ist die Erfolgsmessung unserer Werbung: Wir
                sehen, welche Anzeige zu einer Anfrage oder Buchung geführt hat, und können diesen
                Erfolg über die Klick-Kennung an Google bzw. Microsoft zurückmelden
                (Offline-Conversion).
              </p>
              <p>
                Rechtsgrundlage ist Ihre Einwilligung nach Art.&nbsp;6 Abs.&nbsp;1 lit.&nbsp;a DSGVO
                sowie §&nbsp;25 Abs.&nbsp;1 TDDDG. Ihre Eingaben im Formular verarbeiten wir wie in
                Abschnitt 7 beschrieben.
              </p>
              <p>
                <strong>Widerruf:</strong> jederzeit über „Cookie-Einstellungen“ (Abschnitt 5). Beim
                Widerruf der Kategorie „Marketing“ löschen wir den Eintrag <code>attribution-v1</code>.
              </p>
            </section>

            {/* ====================================================== */}
            <section>
              <h2 className="text-2xl font-bold mb-3">7. Kontaktformulare</h2>
              <p>
                Auf dieser Website befinden sich mehrere Kontaktformulare (Hauptkontakt,
                Trainer-Bewerbung, Trainings-Konfigurator). Wenn Sie eines davon ausfüllen,
                werden die von Ihnen eingegebenen Daten (mindestens Name, E-Mail-Adresse,
                Nachricht; ggf. weitere von Ihnen freiwillig angegebene Felder wie Firma,
                Telefonnummer, Lebenslauf) per E-Mail an
                {" "}<a href="mailto:martin@yellow-boat.com" className="text-primary hover:underline">martin@yellow-boat.com</a>{" "}
                übermittelt und in unserem E-Mail-System gespeichert. Eine Speicherung in einer
                separaten Datenbank erfolgt nicht.
              </p>
              <p>
                Die Übertragung erfolgt verschlüsselt über HTTPS. Die E-Mail-Zustellung erfolgt
                über die Mailserver unseres Hosters AlwaysData (EU).
              </p>
              <p>
                <strong>Zweck:</strong> Bearbeitung Ihrer Anfrage, Kontaktaufnahme zur Klärung
                und ggf. Anbahnung eines Vertragsverhältnisses.
                <br />
                <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche
                Maßnahme oder Vertragserfüllung), bei rein informatorischen Anfragen Art. 6 Abs. 1
                lit. f DSGVO (berechtigtes Interesse an der Beantwortung von Anfragen).
                <br />
                <strong>Speicherdauer:</strong> Wir speichern Ihre Anfragedaten so lange, wie es
                für die Bearbeitung erforderlich ist, längstens jedoch bis zum Abschluss des
                Geschäftsvorgangs oder einer fortbestehenden Geschäftsbeziehung. Steuer- und
                handelsrechtliche Aufbewahrungspflichten (bis zu 10 Jahre, § 147 AO,
                § 257 HGB) bleiben unberührt.
              </p>
            </section>

            {/* ====================================================== */}
            <section>
              <h2 className="text-2xl font-bold mb-3">8. Suchmaschinen-Tools (passive Datenerhebung)</h2>
              <p>
                Wir nutzen <strong>Google Search Console</strong> und <strong>Bing Webmaster Tools</strong>{" "}
                zur Überprüfung der Auffindbarkeit unserer Website in den jeweiligen Suchmaschinen.
                Bei diesen Tools handelt es sich um Auswertungen, die <strong>ausschließlich
                serverseitig</strong> bei Google bzw. Microsoft erfolgen, auf Basis der Daten, die diese
                Suchmaschinen ohnehin bei ihrer Indexierung erheben. Auf unserer Website ist kein
                Code dieser Anbieter eingebunden, sodass beim Besuch unserer Website keine
                zusätzlichen Daten an Google oder Microsoft übermittelt werden.
              </p>
              <p>
                Zur beschleunigten Indexierung neuer Inhalte nutzen wir außerdem den Standard{" "}
                <strong>IndexNow</strong> (Bing, Yandex, Seznam). Auch IndexNow erfolgt rein
                serverseitig — wir teilen den Suchmaschinen lediglich die Liste unserer URLs mit.
                Es werden keine Daten unserer Besucher übermittelt.
              </p>
              <p>
                <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse
                an der Auffindbarkeit unserer Website in Suchmaschinen).
              </p>
            </section>

            {/* ====================================================== */}
            <section>
              <h2 className="text-2xl font-bold mb-3">9. Cookies und vergleichbare Technologien</h2>
              <p>
                Unsere Website verwendet folgende Cookies/Browserspeicher:
              </p>
              <ul className="list-disc pl-6 space-y-1">
                <li>
                  <strong>Technisch notwendige Cookies</strong> für die Funktion der Seite
                  (z. B. Routing, Spracherkennung). Diese werden nach Abschluss Ihres Besuchs
                  automatisch gelöscht. Rechtsgrundlage: § 25 Abs. 2 Nr. 2 TDDDG, Art. 6 Abs. 1
                  lit. f DSGVO.
                </li>
                <li>
                  <strong>Einwilligungsspeicher</strong> <code>consent-v2</code> (localStorage, siehe
                  Abschnitt 5): Ihre Auswahl im Cookie-Banner, 12 Monate.
                </li>
                <li>
                  <strong>Statistik</strong> (nur mit Einwilligung): Microsoft Clarity{" "}
                  (<code>_clck</code>, <code>_clsk</code>, Abschnitt 6) und Google Analytics 4{" "}
                  (<code>_ga</code>, <code>_ga_&lt;ID&gt;</code>, Abschnitt 6b).
                </li>
                <li>
                  <strong>Marketing</strong> (nur mit Einwilligung): Google Ads (<code>_gcl_au</code>,
                  Abschnitt 6a), Microsoft Advertising (<code>_uetsid</code>, <code>_uetvid</code>,
                  Abschnitt 6c) und der Browser-Eintrag <code>attribution-v1</code> (Abschnitt 6d).
                  Rechtsgrundlage: Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG.
                </li>
              </ul>
              <p>
                Sie können Cookies in den Einstellungen Ihres Browsers jederzeit löschen oder das
                Setzen weiterer Cookies blockieren. Hierdurch kann die Funktionalität dieser
                Website eingeschränkt sein.
              </p>
            </section>

            {/* ====================================================== */}
            <section>
              <h2 className="text-2xl font-bold mb-3">10. Externe Links</h2>
              <p>
                Unsere Website enthält Verlinkungen zu externen Websites (z. B. LinkedIn, Microsoft,
                Drittanbieter aus dem Wissens-Bereich). Bei Anklicken eines solchen Links verlassen
                Sie unsere Website. Auf die Datenverarbeitung dieser externen Anbieter haben wir
                keinen Einfluss. Bitte informieren Sie sich dort jeweils gesondert über deren
                Datenschutzbestimmungen.
              </p>
            </section>

            {/* ====================================================== */}
            <section>
              <h2 className="text-2xl font-bold mb-3">11. Ihre Rechte als betroffene Person</h2>
              <p>Sie haben jederzeit das Recht auf:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li><strong>Auskunft</strong> über die zu Ihrer Person gespeicherten Daten (Art. 15 DSGVO)</li>
                <li><strong>Berichtigung</strong> unrichtiger oder Vervollständigung unvollständiger Daten (Art. 16 DSGVO)</li>
                <li><strong>Löschung</strong> Ihrer bei uns gespeicherten Daten (Art. 17 DSGVO), sofern keine gesetzlichen Aufbewahrungspflichten oder andere überwiegende Gründe dagegenstehen</li>
                <li><strong>Einschränkung der Verarbeitung</strong> (Art. 18 DSGVO)</li>
                <li><strong>Datenübertragbarkeit</strong> (Art. 20 DSGVO)</li>
                <li>
                  <strong>Widerspruch</strong> gegen die Verarbeitung Ihrer Daten, soweit diese auf
                  Art. 6 Abs. 1 lit. e oder lit. f DSGVO beruht (Art. 21 DSGVO)
                </li>
                <li><strong>Widerruf einer erteilten Einwilligung</strong> mit Wirkung für die Zukunft (Art. 7 Abs. 3 DSGVO)</li>
              </ul>
              <p>
                Zur Geltendmachung dieser Rechte wenden Sie sich bitte formlos an{" "}
                <a href="mailto:martin@yellow-boat.com" className="text-primary hover:underline">martin@yellow-boat.com</a>.
                Die Bearbeitung erfolgt für Sie kostenfrei.
              </p>
            </section>

            {/* ====================================================== */}
            <section>
              <h2 className="text-2xl font-bold mb-3">12. Beschwerderecht bei einer Aufsichtsbehörde</h2>
              <p>
                Unbeschadet eines anderweitigen verwaltungsrechtlichen oder gerichtlichen
                Rechtsbehelfs haben Sie das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu
                beschweren, insbesondere in dem Mitgliedstaat ihres Aufenthaltsorts, ihres
                Arbeitsplatzes oder des Orts des mutmaßlichen Verstoßes (Art. 77 DSGVO).
              </p>
              <p>
                Für uns zuständige Aufsichtsbehörde:
              </p>
              <div className="bg-muted/40 border-l-4 border-muted-foreground p-5 rounded-r-lg my-3">
                <p>
                  <strong>Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen</strong>
                  <br />
                  Kavalleriestraße 2–4<br />
                  40213 Düsseldorf<br />
                  Telefon: 0211/38424-0<br />
                  E-Mail: <a href="mailto:poststelle@ldi.nrw.de" className="text-primary hover:underline">poststelle@ldi.nrw.de</a><br />
                  Web: <a href="https://www.ldi.nrw.de" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">https://www.ldi.nrw.de</a>
                </p>
              </div>
            </section>

            {/* ====================================================== */}
            <section>
              <h2 className="text-2xl font-bold mb-3">13. Aktualität und Änderungen dieser Datenschutzerklärung</h2>
              <p>
                Diese Datenschutzerklärung hat den Stand vom <strong>9. Dezember 2026</strong>.
                Durch die Weiterentwicklung unserer Website oder aufgrund geänderter gesetzlicher
                bzw. behördlicher Vorgaben kann es notwendig werden, diese Datenschutzerklärung zu
                ändern. Die jeweils aktuelle Version ist stets unter{" "}
                <a href="https://copilotenschule.de/datenschutz" className="text-primary hover:underline">
                  https://copilotenschule.de/datenschutz
                </a>{" "}
                abrufbar.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Datenschutz;
