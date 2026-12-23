import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";

type Paragraph = { titel: string; punkte: string[] };

const PARAGRAPHEN: Paragraph[] = [
  {
    titel: "§ 1 Geltungsbereich",
    punkte: [
      "Diese AGB gelten für alle Verträge zwischen der Yellow-Boat GmbH („Anbieter“) und ihren Auftraggebern über Schulungen, Workshops, Lernreisen, Train-the-Trainer-Formate, Beratung und Coaching, online wie in Präsenz. Das gilt auch für Leistungen, die unter der Marke „Copilotenschule“ angeboten werden.",
      "Auftraggeber im Sinne dieser AGB sind ausschließlich Unternehmer nach § 14 BGB, juristische Personen des öffentlichen Rechts und öffentlich-rechtliche Sondervermögen. Mit Verbrauchern schließt der Anbieter keine Verträge.",
      "Abweichende, entgegenstehende oder ergänzende Bedingungen des Auftraggebers, insbesondere Einkaufsbedingungen, werden nur Vertragsbestandteil, wenn der Anbieter ihnen ausdrücklich in Textform zustimmt. Das gilt auch, wenn der Anbieter in Kenntnis solcher Bedingungen Leistungen erbringt.",
      "Individuelle Vereinbarungen haben Vorrang vor diesen AGB. Rangfolge bei Widersprüchen: erstens die schriftlich oder in Textform getroffene Einzelvereinbarung, zweitens das Angebot mit seinen Anlagen (insbesondere den Konditionen), drittens diese AGB.",
    ],
  },
  {
    titel: "§ 2 Vertragsschluss",
    punkte: [
      "Angebote des Anbieters sind freibleibend, soweit sie nicht ausdrücklich als verbindlich bezeichnet sind. Ein verbindliches Angebot gilt bis zu dem darin genannten Datum, ohne Datum vier Wochen ab Angebotsdatum.",
      "Der Vertrag kommt zustande, wenn der Auftraggeber das Angebot in Textform annimmt oder eine Bestellung erteilt und der Anbieter diese mit einer Auftragsbestätigung bestätigt. Weicht eine Bestellung vom Angebot ab, gilt sie erst mit der Bestätigung des Anbieters.",
      "Termine sind verbindlich, sobald der Anbieter sie in Textform bestätigt hat. Weitere Gruppen oder Termine zu einem bestehenden Angebot können in Textform zugebucht werden; sie gelten nach Bestätigung zu den Konditionen des Angebots.",
    ],
  },
  {
    titel: "§ 3 Leistungen, Trainerinnen und Trainer",
    punkte: [
      "Art, Umfang, Dauer, Format und Gruppengröße der Leistungen ergeben sich aus dem Angebot. Enthalten sind, soweit nicht anders vereinbart, Vorbereitung, Durchführung, Teilnehmendenunterlagen sowie Vor- und Nachbesprechungen mit dem Auftraggeber im üblichen Umfang.",
      "Der Anbieter erbringt Dienstleistungen. Geschuldet ist die fachgerechte Durchführung, nicht ein bestimmter Lern- oder Geschäftserfolg. Werkvertragliche Ergebnisse, etwa ein fertiger Agent oder ein Konzeptdokument, schuldet der Anbieter nur, wenn das Angebot sie ausdrücklich als Ergebnis benennt.",
      "Die empfohlene Gruppengröße bei Trainings liegt bei zwölf Teilnehmenden. Eine Überschreitung ist nach Abstimmung möglich; die individuelle Betreuung in den Übungsphasen nimmt mit wachsender Gruppe ab.",
      "Der Anbieter setzt eigene Mitarbeitende sowie freie Trainerinnen und Trainer ein, die vertraglich an Verschwiegenheit gebunden sind. Er kann eingesetzte Personen durch gleich qualifizierte Personen ersetzen, wenn der Auftraggeber dadurch keine Nachteile hat.",
      "Inhalte werden an den aktuellen Stand der Microsoft-Produkte angepasst. Ändert Microsoft Funktionen, Namen oder Lizenzbedingungen, darf der Anbieter Inhalte entsprechend aktualisieren, solange Ziel und Umfang der Leistung erhalten bleiben.",
    ],
  },
  {
    titel: "§ 4 Mitwirkung des Auftraggebers",
    punkte: [
      "Bei Präsenzterminen stellt der Auftraggeber geeignete Räume, Präsentationstechnik und einen stabilen Internetzugang bereit. Online-Termine finden über Microsoft Teams oder ein vereinbartes anderes Werkzeug statt.",
      "Der Auftraggeber sorgt dafür, dass die Teilnehmenden zum Termin über die nötigen Zugänge verfügen, insbesondere über aktivierte Microsoft-365-Copilot-Lizenzen, soweit das Training sie voraussetzt. Fehlen sie, führt der Anbieter den Termin so gut wie möglich durch; der Vergütungsanspruch bleibt bestehen.",
      "Soll der Anbieter Unterlagen, Richtlinien oder Anwendungsfälle des Auftraggebers einarbeiten, stellt der Auftraggeber diese spätestens zehn Arbeitstage vor dem Termin zur Verfügung. Was über die im Angebot beschriebene Anpassung hinausgeht, wird gesondert vergütet.",
      "Übungen finden an Beispieldaten des Anbieters statt. Bringt der Auftraggeber eigene Daten ein, ist er dafür verantwortlich, dass er sie in der Schulung verwenden darf.",
    ],
  },
  {
    titel: "§ 5 Vergütung, Reisekosten, Zahlung",
    punkte: [
      "Es gelten die im Angebot genannten Preise. Alle Preise verstehen sich netto zuzüglich der gesetzlichen Umsatzsteuer.",
      "Reisekosten bei Präsenzterminen werden nach der Regelung im Angebot berechnet, entweder als Pauschale je Termin oder nach tatsächlichem Aufwand mit vorheriger Abstimmung. Reisekosten weist der Anbieter in der Rechnung gesondert aus. Bei Workshops für Betriebsräte sind Reise und Material im Preis enthalten, sofern das Angebot nichts anderes sagt.",
      "Der Anbieter rechnet monatlich nach tatsächlich durchgeführten Terminen ab. Beratung und Coaching auf Stunden- oder Tagesbasis werden nach Aufwand monatlich abgerechnet, sofern kein Festpreis vereinbart ist.",
      "Rechnungen sind innerhalb von 14 Tagen nach Rechnungsdatum ohne Abzug zahlbar. Skonto wird nicht gewährt. Nach Ablauf der Frist gerät der Auftraggeber ohne Mahnung in Verzug; es gelten die gesetzlichen Verzugszinsen nach § 288 Abs. 2 BGB.",
    ],
  },
  {
    titel: "§ 6 Verschiebung, Absage, Ausfall",
    punkte: [
      "Verschiebungen und Absagen durch den Auftraggeber, die mindestens 14 Tage vor dem Termin in Textform angekündigt werden, sind kostenfrei. Der Anbieter bittet um möglichst frühe Information, damit er die Trainerin oder den Trainer rechtzeitig freigeben kann.",
      "Bei Verschiebungen und Absagen mit weniger als 14 Tagen Vorlauf berechnet der Anbieter 50 % des vereinbarten Preises für den betroffenen Termin, weil die Trainertage fest gebucht sind. Dem Auftraggeber bleibt der Nachweis offen, dass dem Anbieter kein oder ein geringerer Schaden entstanden ist.",
      "Unabhängig davon berechnet der Anbieter bei Präsenzterminen bereits angefallene, nicht stornierbare Reisekosten in tatsächlicher Höhe. Kopien der Buchungen erhält der Auftraggeber mit der Abrechnung.",
      "Eine Mindestteilnehmerzahl gibt es nicht, weil je Termin abgerechnet wird. Gruppenwechsel einzelner Teilnehmender sind kostenfrei.",
      "Fällt ein Termin durch den Anbieter aus, etwa durch Krankheit, stellt der Anbieter nach Möglichkeit eine gleichwertige Trainerin oder einen gleichwertigen Trainer zum vereinbarten Termin. Ist das nicht möglich, wird in Absprache ein Ersatztermin vereinbart. Dem Auftraggeber entstehen dabei keine Kosten, auch keine zusätzlichen Reisekosten. Weitergehende Ansprüche richten sich nach § 11.",
      "Höhere Gewalt, Streik, behördliche Anordnungen oder vergleichbare Ereignisse, die keine Partei zu vertreten hat, berechtigen beide Seiten, den Termin kostenfrei zu verschieben.",
    ],
  },
  {
    titel: "§ 7 Teilnahmezertifikate",
    punkte: [
      "Soweit im Angebot vereinbart, erhalten die Teilnehmenden ein personalisiertes Teilnahmezertifikat. Es dokumentiert Teilnahme und Inhalte, auch im Hinblick auf die KI-Kompetenz nach Artikel 4 der Verordnung (EU) 2024/1689 (KI-Verordnung).",
      "Das Zertifikat ist keine akkreditierte Zertifizierung und keine Rechtsberatung. Ob die Anforderungen der KI-Verordnung im Einzelfall erfüllt sind, beurteilt der Auftraggeber selbst. Eine Wissensabfrage oder Prüfung gehört nur zur Leistung, wenn das Angebot sie ausdrücklich nennt.",
    ],
  },
  {
    titel: "§ 8 Nutzungsrechte an Materialien, Aufzeichnung",
    punkte: [
      "Alle Schulungsunterlagen, Präsentationen, Übungsdateien, Leitfäden und sonstigen Materialien des Anbieters sind urheberrechtlich geschützt. Der Auftraggeber erhält daran ein einfaches, zeitlich unbefristetes, nicht übertragbares Nutzungsrecht für interne Lernzwecke seiner Beschäftigten.",
      "Weitergabe an Dritte, Veröffentlichung, kommerzielle Verwertung, Bearbeitung und der Einsatz in eigenen Schulungen des Auftraggebers sind nur mit vorheriger Zustimmung des Anbieters in Textform erlaubt. Weitergehende Rechte, etwa bei Train-the-Trainer-Formaten, regelt das Angebot.",
      "Der Anbieter darf Wissen, Methoden und allgemeine Erfahrungen aus den Aufträgen weiter nutzen, sofern dabei keine vertraulichen Informationen des Auftraggebers offengelegt werden.",
      "Ton- oder Bildaufzeichnungen von Terminen sind nur nach ausdrücklicher Vereinbarung erlaubt. Der Auftraggeber holt dafür die Einwilligung der Teilnehmenden ein. Aufzeichnungen dürfen nur intern wiedergegeben werden.",
    ],
  },
  {
    titel: "§ 9 KI-Werkzeuge und ihre Ergebnisse",
    punkte: [
      "Gegenstand der Leistungen ist der Umgang mit KI-Werkzeugen wie Microsoft 365 Copilot. Diese Werkzeuge werden vom jeweiligen Hersteller betrieben. Der Anbieter hat keinen Einfluss auf ihre Verfügbarkeit, ihren Funktionsumfang und ihre Lizenzbedingungen.",
      "KI-Werkzeuge können falsche, unvollständige oder veraltete Ergebnisse liefern. Ergebnisse, die in Trainings, Workshops oder Beratungen mit solchen Werkzeugen entstehen, muss der Auftraggeber vor einer Verwendung selbst prüfen.",
      "Hinweise zu Datenschutz, Mitbestimmung, Lizenzen oder der KI-Verordnung geben den Kenntnisstand des Anbieters wieder. Sie ersetzen keine Rechtsberatung.",
    ],
  },
  {
    titel: "§ 10 Vertraulichkeit, Datenschutz",
    punkte: [
      "Beide Parteien behandeln alle nicht öffentlichen Informationen der anderen Partei, die ihnen im Rahmen der Zusammenarbeit bekannt werden, vertraulich. Diese Pflicht gilt drei Jahre über das Vertragsende hinaus. Eine gesonderte Vertraulichkeitsvereinbarung ist auf Wunsch möglich.",
      "Beide Parteien beachten die Datenschutz-Grundverordnung und das Bundesdatenschutzgesetz. Verarbeitet der Anbieter personenbezogene Daten im Auftrag, etwa Teilnehmerlisten für Zertifikate, schließen die Parteien auf Anforderung einen Vertrag zur Auftragsverarbeitung nach Artikel 28 DSGVO.",
      "Der Anbieter darf den Auftraggeber mit Namen und Logo als Referenz nennen, wenn der Auftraggeber dem in Textform zugestimmt hat. Die Zustimmung kann jederzeit widerrufen werden.",
    ],
  },
  {
    titel: "§ 11 Haftung",
    punkte: [
      "Der Anbieter haftet unbeschränkt bei Vorsatz und grober Fahrlässigkeit, bei Verletzung von Leben, Körper oder Gesundheit, bei arglistig verschwiegenen Mängeln, aus einer übernommenen Garantie und nach dem Produkthaftungsgesetz.",
      "Bei leichter Fahrlässigkeit haftet der Anbieter nur für die Verletzung wesentlicher Vertragspflichten. Das sind Pflichten, deren Erfüllung die ordnungsgemäße Durchführung des Vertrags erst möglich macht und auf deren Einhaltung der Auftraggeber regelmäßig vertrauen darf. Die Haftung ist in diesem Fall auf den vertragstypischen, bei Vertragsschluss vorhersehbaren Schaden begrenzt.",
      "Im Übrigen ist die Haftung ausgeschlossen. Das gilt insbesondere für Schäden, die aus der Verwendung ungeprüfter KI-Ergebnisse nach § 9 entstehen.",
      "Die Haftungsbeschränkungen gelten auch zugunsten der Geschäftsführung, der Mitarbeitenden, der freien Trainerinnen und Trainer sowie sonstiger Erfüllungsgehilfen des Anbieters.",
    ],
  },
  {
    titel: "§ 12 Schlussbestimmungen",
    punkte: [
      "Änderungen und Ergänzungen des Vertrags bedürfen der Textform. Das gilt auch für den Verzicht auf dieses Formerfordernis.",
      "Der Anbieter kann diese AGB mit Wirkung für künftige Verträge ändern. Für laufende Verträge gilt die Fassung, die bei Vertragsschluss vereinbart war.",
      "Es gilt das Recht der Bundesrepublik Deutschland unter Ausschluss des UN-Kaufrechts.",
      "Erfüllungsort und ausschließlicher Gerichtsstand für alle Streitigkeiten aus diesem Vertrag ist Köln, soweit der Auftraggeber Kaufmann, juristische Person des öffentlichen Rechts oder öffentlich-rechtliches Sondervermögen ist. Präsenzleistungen werden am vereinbarten Durchführungsort erbracht.",
      "Ist eine Bestimmung dieser AGB unwirksam, bleibt die Wirksamkeit der übrigen Bestimmungen unberührt. An die Stelle der unwirksamen Bestimmung tritt die gesetzliche Regelung.",
    ],
  },
];

const AGB = () => {
  return (
    <div className="min-h-screen">
      <SEOHead
        title="Allgemeine Geschäftsbedingungen (AGB)"
        description="AGB der Yellow-Boat GmbH für Copilot-Schulungen, Workshops, Lernreisen, Beratung und Coaching der Copilotenschule. Gültig für Unternehmen ab 1. Februar 2027."
        canonicalUrl="https://copilotenschule.de/agb"
      />
      <Header />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-5xl lg:text-7xl font-semibold tracking-tight leading-[1.1] mb-8">
            Allgemeine Geschäftsbedingungen
          </h1>

          <div className="prose prose-slate max-w-none space-y-8">
            <section>
              <p className="text-lg">
                <strong>Yellow-Boat GmbH, auch unter der Marke „Copilotenschule“</strong>
                <br />
                Osterather Straße 7, 50739 Köln
                <br />
                Geschäftsführer: Martin Lang
                <br />
                E-Mail:{" "}
                <a href="mailto:info@copilotenschule.de" className="text-primary hover:underline">
                  info@copilotenschule.de
                </a>
              </p>
              <p>
                Diese Allgemeinen Geschäftsbedingungen gelten für Schulungen, Workshops, Lernreisen, Beratung
                und Coaching gegenüber Unternehmen. Sie gelten nicht gegenüber Verbrauchern.
              </p>
              <p className="text-muted-foreground">
                Stand: 1. Februar 2027 · gilt für Verträge, die ab dem 1. Februar 2027 geschlossen werden
              </p>
            </section>

            {PARAGRAPHEN.map((p) => (
              <section key={p.titel}>
                <h2 className="text-2xl font-bold mb-4">{p.titel}</h2>
                <ol className="list-decimal pl-6 space-y-3">
                  {p.punkte.map((punkt, i) => (
                    <li key={i}>{punkt}</li>
                  ))}
                </ol>
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AGB;
