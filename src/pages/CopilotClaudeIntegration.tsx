import ContentLayout from "@/components/ContentLayout";
import SEOHead from "@/components/SEOHead";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { getAuthor, getAuthorSchemaMarkup } from "@/data/authors";
import AuthorBio from "@/components/AuthorBio";
import HoneypotCTA from "@/components/HoneypotCTA";
import { generateSchemaIds, generateWissenBreadcrumbItems } from "@/lib/schema";
import TrainingCTA from "@/components/TrainingCTA";
import AngebotsBruecke from "@/components/AngebotsBruecke";

const SLUG = "claude-in-microsoft-copilot";
const PAGE_TITLE = "Claude in Microsoft Copilot: Was Anthropics KI im Copilot-Ökosystem verändert";

const CopilotClaudeIntegration = () => {
  const martinLang = getAuthor('martin-lang')!;
  const ids = generateSchemaIds(SLUG, 'wissen');
  const pageUrl = `https://copilotenschule.de/wissen/${SLUG}`;
  const breadcrumbItems = generateWissenBreadcrumbItems(PAGE_TITLE, pageUrl);

  const tableOfContents = [
    { id: "was-ist-passiert", title: "Was genau ist passiert?", level: 2 },
    { id: "copilot-cowork", title: "Copilot Cowork: Was die Claude-Integration kann", level: 2 },
    { id: "use-cases", title: "Konkrete Use Cases aus der Praxis", level: 2 },
    { id: "warum-nicht-openai", title: "Warum nicht einfach weiter OpenAI?", level: 2 },
    { id: "datenschutz-europa", title: "Was europäische Unternehmen beachten müssen", level: 2 },
    { id: "was-sich-aendert", title: "Was sich für Copilot-Nutzer konkret ändert", level: 2 },
    { id: "faq", title: "Häufig gestellte Fragen", level: 2 },
  ];

  const faqs = [
    {
      name: "Wir nutzen bereits Microsoft 365 Copilot – müssen wir jetzt etwas umstellen?",
      answer: "Nein, die Claude-Integration läuft im Hintergrund. Microsoft wählt automatisch das passende Modell für die jeweilige Aufgabe. Wer Copilot Cowork nutzen möchte, braucht eine bestehende Copilot-Lizenz (30 Euro/Nutzer/Monat). Was sich lohnt: Ihre Mitarbeiter auf die neuen Möglichkeiten vorbereiten – insbesondere auf agentenbasierte Workflows, bei denen Copilot Aufgaben über mehrere Apps hinweg eigenständig ausführt. Die Copilotenschule bietet dafür angepasste Trainingsformate."
    },
    {
      name: "Ist Claude in Copilot DSGVO-konform nutzbar?",
      answer: "Nur mit einer bewussten Entscheidung. Anthropic ist weiterhin nicht in Microsofts EU Data Boundary eingebunden, die Verarbeitung findet außerhalb der EU statt. Der zentrale Anthropic-Schalter steht für Tenants in der EU, der EFTA und Großbritannien deshalb standardmäßig auf „Keine Benutzer“. Seit April 2026 gibt es aber eine separate Einstellung für Claude in Word, Excel und PowerPoint, die bei Tenants, die nach dem 25. März 2026 angelegt wurden, ab Werk eingeschaltet ist. Admins sollten beide Einstellungen prüfen und vor einer Freigabe mit dem Datenschutzbeauftragten klären, ob ein Transfer Impact Assessment vorliegt und die Auftragsverarbeitung nach Art. 28 DSGVO sauber dokumentiert ist. Die Copilotenschule berät bei der datenschutzkonformen Einführung von Copilot-Features."
    },
    {
      name: "Wie überzeuge ich die Geschäftsführung, dass wir in Copilot-Schulungen investieren sollten, obwohl sich die Technologie so schnell ändert?",
      answer: "Genau weil sich die Technologie so schnell ändert, brauchen Mitarbeiter ein solides Grundverständnis. Die Claude-Integration zeigt: Copilot wird komplexer, nicht einfacher. Wer die Grundlogik versteht – wie Prompts funktionieren, wie man Agenten steuert, wo die Grenzen liegen – kann neue Features wie Copilot Cowork sofort produktiv einsetzen. Unternehmen, die nach Gartner-Daten am Change Management sparen, scheitern in 95 Prozent der Fälle beim Skalieren ihrer Copilot-Piloten. Die Copilotenschule bietet Trainings, die auf genau diese Befähigung abzielen."
    },
    {
      name: "Was ist der Unterschied zwischen Claude Cowork und Copilot Cowork?",
      answer: "Claude Cowork ist ein eigenständiges Produkt von Anthropic, mit eigenem Vertrag und eigener Datenverarbeitung außerhalb Ihres Microsoft-365-Tenants. Copilot Cowork dagegen läuft in der Microsoft-Cloud innerhalb des M365-Tenants, unter Microsofts Produktbedingungen. Es greift auf Outlook-Mails, Teams-Chats, SharePoint-Dateien und Excel-Arbeitsmappen zu, und zwar nur mit den Berechtigungen, die der jeweilige Nutzer ohnehin hat. Der Vorteil für Unternehmen: alles unter einer Governance-Schicht, mit Vertraulichkeitsbezeichnungen, Admin-Einstellungen und Compliance-Richtlinien wie im Rest von M365. Für die Entscheidung zählt deshalb weniger das Modell als die Frage, unter welchem Vertrag und in welcher Umgebung Ihre Daten verarbeitet werden. Die Copilotenschule hilft bei dieser Einordnung und bei der Einführung von Copilot Cowork."
    },
    {
      name: "Unsere Mitarbeiter nutzen Copilot kaum – bringt die Claude-Integration da überhaupt etwas?",
      answer: "Die Claude-Integration allein löst kein Adoptionsproblem. Wenn Mitarbeiter Copilot heute nicht nutzen, liegt das selten an der KI-Qualität, sondern an fehlendem Training und unklaren Anwendungsfällen. Die neuen agentenbasierten Workflows wie Copilot Cowork können die Akzeptanz aber erhöhen, weil sie greifbarere Ergebnisse liefern als reine Chat-Antworten: fertige Präsentationen, aufgeräumte Kalender, vorbereitete Meeting-Unterlagen. Die Copilotenschule hilft, diese neuen Möglichkeiten in konkrete Arbeitsabläufe zu übersetzen – mit Trainings, die genau dort ansetzen, wo Ihre Teams stehen."
    }
  ];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": ids.article,
        "headline": PAGE_TITLE,
        "description": "Microsoft integriert Anthropics Claude-KI in Copilot – inklusive Copilot Cowork für agentenbasierte Aufgaben. Use Cases, Datenschutz für EU-Unternehmen und was sich für Copilot-Nutzer ändert.",
        "author": getAuthorSchemaMarkup(martinLang),
        "publisher": {
          "@id": "https://copilotenschule.de/#organization"
        },
        "datePublished": "2026-03-13",
        "dateModified": "2026-12-09",
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": pageUrl
        }
      },
      {
        "@type": "FAQPage",
        "@id": ids.faq,
        "mainEntity": faqs.map(faq => ({
          "@type": "Question",
          "name": faq.name,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer
          }
        }))
      },
      {
        "@type": "BreadcrumbList",
        "@id": ids.breadcrumb,
        "itemListElement": breadcrumbItems.map((item, index) => ({
          "@type": "ListItem",
          "position": index + 1,
          "name": item.name,
          "item": item.url
        }))
      }
    ]
  };

  return (
    <>
      <SEOHead
        title="Claude in Microsoft Copilot: Funktionen, DSGVO & Aktivierung"
        description="Claude treibt jetzt Copilot Cowork an. Was das für Ihr Unternehmen heißt, warum die Funktion in der EU deaktiviert ist – und wie Sie sie sicher aktivieren."
        keywords={[
          "Claude in Microsoft Copilot",
          "Copilot Cowork",
          "Copilot Cowork was ist das",
          "Anthropic Microsoft 365",
          "Claude Copilot Integration",
          "Microsoft Copilot Wave 3",
          "Copilot Cowork Use Cases",
          "Copilot Cowork vs Claude Cowork",
          "Copilot Cowork Unterschied",
          "Claude in Copilot DSGVO",
          "Anthropic Copilot aktivieren",
          "Anthropic Copilot deaktivieren",
          "Copilot Cowork Datenschutz Europa",
          "Microsoft 365 Multi-Modell-Strategie",
          "Copilot Cowork Erfahrungen",
          "KI-Agenten Microsoft 365",
          "Copilot Cowork Funktionen",
          "Anthropic Unterauftragsverarbeiter Microsoft",
          "Claude Copilot Admin Center",
          "Copilot Cowork Verfügbarkeit",
          "Microsoft 365 E7 Copilot Cowork"
        ]}
        canonicalUrl={pageUrl}
        schema={schema}
        author={martinLang}
        publishedTime="2026-03-13T11:00:00+01:00"
        modifiedTime="2026-12-09T18:00:00+01:00"
      />

      <ContentLayout
        breadcrumbs={[
          { label: "Wissen", href: "/wissen" },
          { label: "Claude in Microsoft Copilot", href: `/wissen/${SLUG}` }
        ]}
        title={PAGE_TITLE}
        description="Microsoft integriert Anthropics Claude-KI in Copilot – inklusive Copilot Cowork für agentenbasierte Aufgaben. Was das für Unternehmen bedeutet."
        lastUpdated="9. Dezember 2026"
        authorName="Martin Lang"
        tableOfContents={tableOfContents}
        relatedContent={[
          "training:copilot-cowork-schulung",
          "wissen:copilot-update-juli-2026",
          "wissen:copilot-cowork-abrechnung-copilot-credits",
          "wissen:microsoft-365-e7-frontier-suite",
          "wissen:microsoft-copilot-lizenzen",
          "wissen:copilot-sicherheit-datenschutz",
          "wissen:ki-agenten",
          "wissen:copilot-flex-routing-eu-verarbeitung"
        ]}
      >
        {/* Schnellantwort */}
        <Card className="mb-8 border-2 border-orange-500/30 bg-gradient-to-br from-orange-500/5 to-amber-500/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              Schnellantwort
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-base leading-relaxed">
              Microsoft baut seinen Copiloten zur Multi-Modell-Plattform um – und Anthropics Claude spielt dabei
              eine zentrale Rolle. Seit März 2026 treibt Claude das neue „Copilot Cowork" an: ein Agent, der
              Aufgaben über Outlook, Teams, Excel und SharePoint hinweg eigenständig ausführt, statt nur zu
              chatten. Für europäische Unternehmen gibt es allerdings einen DSGVO-Haken: Anthropic ist nicht im
              EU Data Boundary enthalten. Dieser Artikel ordnet ein, was die Integration kann, wo sie Grenzen
              hat und was IT-Verantwortliche jetzt tun sollten.
            </p>
          </CardContent>
        </Card>

        {/* Update-Hinweis Dezember 2026 */}
        <Card className="mb-8 border-l-4 border-l-blue-500 bg-blue-50/50 dark:bg-blue-950/20">
          <CardContent className="pt-6">
            <p className="text-sm font-semibold uppercase tracking-wide text-blue-700 dark:text-blue-400 mb-2">
              Update vom 9. Dezember 2026
            </p>
            <p className="text-base leading-relaxed">
              Seit dem 9. Dezember 2026 verarbeitet Microsoft die Claude-Modelle Opus 5.5 und Sonnet 5.5 in Copilot
              für berechtigte Tenants in der EU und der EFTA innerhalb der EU-Datengrenze. Voraussetzung ist, dass im
              Microsoft 365 Admin Center nur die in der EU gehosteten Claude-Modelle freigegeben sind. Alle anderen
              Claude-Modelle werden weiterhin außerhalb der EU-Datengrenze verarbeitet. Tenants ohne bisherige Auswahl
              hat Microsoft am 9. Dezember auf „Alle Benutzer“ mit EU-Hosting umgestellt (Message Center MC1546438).
              Wer Claude schon vorher freigegeben hatte, auch nur für die Microsoft-365-Apps, steht jetzt auf Modellen
              innerhalb und außerhalb der EU und muss selbst umstellen. Wer Claude auf „Keine Benutzer“ gesetzt hat,
              behält diese Einstellung. Ist Flex-Routing erlaubt, kann die Verarbeitung bei Lastspitzen die
              EU-Datengrenze trotzdem verlassen. Die Hinweise zur EU-Datengrenze im folgenden Text beschreiben
              teilweise noch den Stand vor dem 9. Dezember. Was das für die Arbeit mit Cowork bedeutet, steht im{" "}
              <Link to="/wissen/copilot-cowork-praxisleitfaden" className="text-primary hover:underline">
                Praxisleitfaden zu Copilot Cowork
              </Link>
              .
            </p>
          </CardContent>
        </Card>

        {/* Update-Hinweis */}
        <Card className="mb-8 border-l-4 border-l-blue-500 bg-blue-50/50 dark:bg-blue-950/20">
          <CardContent className="pt-6">
            <p className="text-sm font-semibold uppercase tracking-wide text-blue-700 dark:text-blue-400 mb-2">
              Update vom 11. August 2026
            </p>
            <p className="text-base leading-relaxed">
              Die Integration ist inzwischen deutlich weiter, als dieser Artikel ursprünglich beschrieb:
              Copilot Cowork ist seit dem 16. Juni 2026 allgemein verfügbar (GA) und wird über
              Copilot Credits abgerechnet – die „Research Preview" ist damit Geschichte. Claude kam
              zudem als benanntes Modell in die Office-Apps: Claude Sonnet 5 seit 2. Juli in Cowork,
              PowerPoint und Word, Claude Opus 5 seit 25. Juli zusätzlich in Excel, Copilot Chat und
              Copilot Studio. Gleichzeitig hat Microsoft mit GPT-5.6 (seit 9. Juli) ein neues bevorzugtes
              Standardmodell gesetzt – die Modellwahl ist damit fester Alltagsbestandteil geworden, nicht
              mehr nur ein Cowork-Detail. Den vollständigen Monatsüberblick finden Sie im{" "}
              <Link to="/wissen/copilot-update-juli-2026" className="text-primary hover:underline">
                Copilot Update Juli 2026
              </Link>
              , die Abrechnungslogik für Cowork im Beitrag zu{" "}
              <Link to="/wissen/copilot-cowork-abrechnung-copilot-credits" className="text-primary hover:underline">
                Copilot Cowork und den Copilot-Credits
              </Link>
              .
            </p>
          </CardContent>
        </Card>

        {/* Einleitung */}
        <div className="prose prose-lg max-w-none dark:prose-invert mb-6">
          <p className="text-lg leading-relaxed">
            Was Microsoft am 9. März 2026 angekündigt hat, könnte die Arbeit von Millionen Wissensarbeitern
            grundlegend verändern. Das ist kein Marketing-Superlativ, sondern eine nüchterne Einschätzung
            dessen, was passiert, wenn ein KI-Agent – angetrieben von Anthropics Claude – eigenständig durch
            Outlook, Teams, Excel und SharePoint navigiert und dabei komplette Arbeitsabläufe übernimmt. Nicht
            mehr antworten auf Fragen, sondern handeln. Nicht mehr Entwürfe liefern, sondern Aufgaben abschließen.
            Wer seit zwei Jahren mit dem Copiloten arbeitet, spürt: Das hier ist ein anderes Level.
          </p>
          <p>
            Was in Microsofts Wave-3-Ankündigung steckt, ist keine kosmetische Modellpflege.
            Microsoft integriert mit Anthropics Claude ein Konkurrenzmodell zu OpenAI tief in sein Flaggschiffprodukt
            und baut darauf ein komplett neues Feature: Copilot Cowork. Ein Paradigmenwechsel – sowohl
            technologisch als auch strategisch. Und einer, der jedes Unternehmen betrifft, das Copilot einsetzt oder
            einzusetzen plant.
          </p>
        </div>

        {/* Was genau ist passiert? */}
        <section id="was-ist-passiert" className="mb-6">
          <h2 className="!mt-10 !mb-2 text-2xl md:text-3xl font-bold">
            Was genau ist passiert? Die Timeline einer stillen Übernahme
          </h2>
          <div className="prose prose-lg max-w-none dark:prose-invert">
            <p>
              Die Geschichte beginnt nicht erst im März 2026. Schon im September 2025 machte Microsoft einen Schritt,
              der vielen entgangen ist: Claude Sonnet 4 und Claude Opus 4.1 wurden als Modelloptionen in den
              Microsoft Researcher und in Copilot Studio aufgenommen. Damals wirkte das wie ein Experiment am Rand.
              Im November 2025 folgte dann der eigentliche Paukenschlag: ein 30-Milliarden-Dollar-Deal zwischen
              Microsoft und Anthropic für Azure-Compute-Kapazitäten. Dreißig Milliarden – das ist kein
              Evaluierungsprojekt, das ist eine strategische Allianz.
            </p>
            <p>
              Im Dezember 2025 tauchte im Microsoft 365 Admin Center ein neuer Toggle auf: „Anthropic AI Models".
              Für die meisten kommerziellen Tenants war er standardmäßig aktiviert. Wer in der EU sitzt, sah ihn
              deaktiviert – ein Detail, auf das ich noch zurückkomme. Ab Januar 2026 war Anthropic dann offiziell
              als Unterauftragsverarbeiter für Microsoft Online Services gelistet.
            </p>
            <p>
              Und dann, am 9. März 2026, kam Wave 3. Microsoft stellte Copilot Cowork vor – und mit ihm die
              Entscheidung, das eigene Flaggschifffeature nicht auf OpenAI, sondern auf Anthropics Claude aufzubauen.
              Bei einem Unternehmen, das 13 Milliarden Dollar in OpenAI investiert hat, ist das bemerkenswert.
              Microsoft setzt damit eine klare Botschaft: Kein einzelnes KI-Modell bekommt mehr die Alleinstellung.
              Die Zukunft gehört der Orchestrierung.
            </p>
          </div>

          {/* Adoption Timeline Chart */}
          <figure className="my-8">
            <img
              src="/images/copilot-claude-adoption-timeline.png"
              alt="Microsoft 365 Copilot: Wachstum der bezahlten Lizenzen und Anthropic-Meilensteine von September 2024 bis März 2026"
              className="w-full rounded-lg border shadow-sm"
              loading="lazy"
            />
            <figcaption className="mt-2 text-sm text-muted-foreground text-center">
              Copilot-Lizenzwachstum und Anthropic-Meilensteine – die Integration fällt in eine Phase
              starker Adoption mit über 160 % Wachstum im Jahresvergleich.
            </figcaption>
          </figure>
        </section>

        <AngebotsBruecke
          eyebrow="Passendes Training"
          headline="Welches Modell antwortet, entscheidet Microsoft. Wie gut Sie fragen, entscheiden Sie."
          text="Claude, GPT oder das nächste Modell – die Grundfähigkeit bleibt dieselbe: Aufgaben so formulieren, dass brauchbare Ergebnisse herauskommen, und erkennen, wann man einer Antwort nicht trauen darf. Genau das ist Inhalt des Grundlagen-Trainings."
          points={[
            "1 Tag, inhouse oder online",
            "Prompt-Design und KI-Kompetenz",
            "Für Teams ab 6 Personen",
          ]}
          trainingSlug="copilot-grundlagen-prompt-design"
          trainingLabel="Grundlagen-Training ansehen"
          source="claude-in-microsoft-copilot"
        />

        {/* Copilot Cowork */}
        <section id="copilot-cowork" className="mb-6">
          <h2 className="!mt-10 !mb-2 text-2xl md:text-3xl font-bold">
            Copilot Cowork: Was die Claude-Integration kann – und was nicht
          </h2>
          <div className="prose prose-lg max-w-none dark:prose-invert">
            <p>
              Um zu verstehen, warum Copilot Cowork eine andere Qualität hat als bisherige Copilot-Features,
              muss man den Unterschied zwischen Assistenz und Agentur begreifen. Bisher war Copilot ein Assistent:
              Man stellt eine Frage, bekommt eine Antwort. Man gibt einen Auftrag, bekommt einen Entwurf. Alles in
              einem Zug, alles in einer App. Copilot Cowork dagegen arbeitet wie ein Mitarbeiter, dem man eine
              Aufgabe delegiert. Man beschreibt das gewünschte Ergebnis, und Cowork zerlegt die Aufgabe in Schritte,
              arbeitet sich über mehrere Apps hinweg durch – Outlook, Teams, Excel, SharePoint – und liefert
              Ergebnisse. Das kann Minuten dauern, manchmal Stunden.
            </p>
            <p>
              Technisch steckt dahinter Anthropics „Agentic Harness" – eine Architektur, die Claude befähigt,
              mehrstufige Aufgaben mit Zwischenschritten, Entscheidungspunkten und Fehlerbehandlung zu bewältigen.
              Microsoft hat diese Architektur in die eigene Cloud übernommen und mit dem sogenannten „Work IQ"
              verknüpft: einer Intelligenzschicht, die auf die gesamten Unternehmensdaten im Microsoft-365-Graphen
              zugreift. E-Mail-Verläufe, Teams-Unterhaltungen, Kalenderdaten, SharePoint-Dokumente – alles steht
              Cowork als Kontext zur Verfügung, innerhalb der bestehenden Berechtigungsstruktur.
            </p>
            <p>
              Und hier liegt ein entscheidender Unterschied zu Anthropics eigenem Claude Cowork, den viele übersehen:
              Claude Cowork ist ein eigenständiges Anthropic-Produkt mit eigenem Vertrag, das außerhalb des
              Microsoft-365-Tenants arbeitet. Copilot Cowork läuft in der Cloud, im Microsoft-365-Tenant des
              Unternehmens, unter Microsofts Produktbedingungen und mit denselben Berechtigungen,
              Vertraulichkeitsbezeichnungen und Admin-Einstellungen wie der Rest von Microsoft 365. Microsoft
              selbst betont, dass das „ein Feature ist, kein Bug" – weil so die Enterprise-Governance greifen kann.
              Die Grenzen haben sich seit dem Start allerdings verschoben: Nutzer können inzwischen Dateien vom
              eigenen Gerät hochladen, und über Plugins aus dem Microsoft 365 App Store kommen Skills und
              Connectors zu Systemen wie Dynamics 365 hinzu. Was bleibt: Copilot Cowork arbeitet in der Cloud und
              steuert keine Anwendungen auf dem Desktop fern. Gartner hatte die ursprünglichen Einschränkungen in
              einer ersten Analyse kritisch angemerkt.
            </p>
          </div>
        </section>

        {/* Use Cases */}
        <section id="use-cases" className="mb-6">
          <h2 className="!mt-10 !mb-2 text-2xl md:text-3xl font-bold">
            Konkrete Use Cases: Wo Copilot Cowork echten Unterschied macht
          </h2>
          <div className="prose prose-lg max-w-none dark:prose-invert">
            <p>
              In meinen Trainings höre ich regelmäßig denselben Satz: „Copilot kann mir eine E-Mail
              zusammenfassen – aber das spart mir zwei Minuten. Wofür zahle ich 30 Euro im Monat?" Copilot
              Cowork verschiebt genau dieses Wertversprechen. Es geht nicht mehr um einzelne Handgriffe, sondern
              um zusammenhängende Workflows.
            </p>
            <p>
              <strong>Meeting-Vorbereitung als Komplettpaket:</strong> Sie sagen Copilot Cowork, dass Sie morgen
              um 10 Uhr ein Kundengespräch mit der Firma X haben. Cowork sucht sich die relevanten E-Mail-Verläufe
              zusammen, zieht Notizen aus vergangenen Teams-Meetings heran, identifiziert offene Punkte, reserviert
              Ihnen eine halbe Stunde Vorbereitungszeit im Kalender und erstellt ein Briefing-Dokument mit
              Gesprächsleitfaden. Das alles ohne dass Sie eine einzige App öffnen müssen.
            </p>
            <p>
              <strong>Kalender-Hygiene und Fokusschutz:</strong> Cowork analysiert Ihren Outlook-Kalender,
              identifiziert Konflikte und Meetings mit geringem Mehrwert, schlägt Änderungen vor und setzt diese
              nach Ihrer Freigabe um – inklusive Absagen, Verschiebungen und dem Einbauen von Fokusblöcken. Das
              klingt nach einer Spielerei, bis man realisiert, dass Führungskräfte in großen Organisationen
              durchschnittlich 23 Stunden pro Woche in Meetings verbringen.
            </p>
            <p>
              <strong>Produktlaunch-Workflow:</strong> Sie beschreiben das gewünschte Ergebnis: „Bereite den
              Launch für Produkt Y vor." Cowork erstellt einen Wettbewerbsvergleich in Excel, destilliert
              die Differenzierung in ein Positionierungsdokument und generiert eine Kunden-Pitch-Präsentation
              – alles gespeichert in Microsoft 365, alles mit den richtigen Berechtigungen versehen.
            </p>
            <p>
              Ich bin ehrlich: Wie gut das in der Praxis funktioniert, wird sich erst zeigen. Die Demos
              sind beeindruckend, aber jeder, der seit 2023 KI-Demos gesehen hat, weiß: zwischen Demo und
              Alltag liegen oft Welten. Was mich vorsichtig optimistisch stimmt, ist die Tatsache, dass
              Anthropic mit Claude Cowork bereits bewiesen hat, dass agentenbasierte Workflows funktionieren
              können – und dass Microsoft die Technologie nicht selbst gebaut, sondern übernommen hat. Das
              reduziert das technische Risiko. Wie die Arbeit mit Cowork im Alltag aussieht und welche Aufträge
              funktionieren, beschreibe ich im{" "}
              <Link to="/wissen/copilot-cowork-praxisleitfaden" className="text-primary hover:underline">
                Praxisleitfaden zu Copilot Cowork
              </Link>
              .
            </p>
          </div>
        </section>

        <TrainingCTA
          topic="Copilot Cowork im Arbeitsalltag"
          benefit="Aufgaben an Cowork übergeben, laufende Arbeit steuern und Ergebnisse prüfen: In unserer Microsoft Copilot Cowork Schulung lernt Ihr Team in vier Stunden die Arbeitsweise, die Cowork verlangt."
          href="/trainings/copilot-cowork-schulung"
          label="Zum Cowork-Training"
        />

        {/* Warum nicht einfach weiter OpenAI? */}
        <section id="warum-nicht-openai" className="mb-6">
          <h2 className="!mt-10 !mb-2 text-2xl md:text-3xl font-bold">
            Warum nicht einfach weiter OpenAI? Die Logik hinter der Multi-Modell-Strategie
          </h2>
          <div className="prose prose-lg max-w-none dark:prose-invert">
            <p>
              Die Frage, die mir am häufigsten gestellt wird: Wenn Microsoft 13 Milliarden Dollar in OpenAI
              investiert hat – warum baut man das wichtigste neue Feature dann auf einem Konkurrenzmodell? Die Antwort
              liegt in einer nüchternen Erkenntnis, die Microsoft schneller gezogen hat als die meisten: Kein
              einzelnes KI-Modell wird dauerhaft bei allen Aufgaben das beste sein.
            </p>
            <p>
              Anthropics Claude hat sich in bestimmten Bereichen einen messbaren Vorsprung erarbeitet:
              mehrstufige Reasoning-Aufgaben, Arbeit mit langen Dokumenten und Kontexten, und – das ist
              für den Enterprise-Einsatz entscheidend – ein konservativeres Verhalten bei unsicheren Antworten.
              Claude neigt weniger dazu, überzeugend klingende Falschantworten zu produzieren. Für einen
              Agenten, der eigenständig in Unternehmensdaten arbeitet und Entscheidungen vorbereitet, ist
              das kein Nice-to-have, sondern eine Kernqualifikation.
            </p>
            <p>
              Microsoft behandelt KI-Modelle damit zunehmend wie Datenbanken oder Cloud-Services: als
              austauschbare Infrastrukturkomponenten, die je nach Aufgabe orchestriert werden. In Copilot
              Studio konnten Unternehmen schon seit Ende 2025 zwischen verschiedenen Modellen wählen. Mit
              Wave 3 reicht die Multi-Modell-Strategie jetzt bis in das Kernprodukt. Das ist, um eine
              Parallele zu ziehen, wie der Wechsel von einem Anbieter für alle IT-Services hin zu einer
              Multi-Cloud-Strategie. Wer sich erinnert, wie umstritten das vor zehn Jahren war – und wie
              selbstverständlich es heute ist – ahnt, wohin die Reise geht.
            </p>
          </div>
        </section>

        {/* Datenschutz Europa */}
        <section id="datenschutz-europa" className="mb-6">
          <h2 className="!mt-10 !mb-2 text-2xl md:text-3xl font-bold">
            Was europäische Unternehmen beachten müssen: DSGVO und der Anthropic-Haken
          </h2>
          <div className="prose prose-lg max-w-none dark:prose-invert">
            <p>
              Jetzt wird es unbequem. Und genau deshalb ist es wichtig, dass wir darüber reden, bevor
              irgendjemand den Toggle im Admin Center vorschnell aktiviert.
            </p>
            <p>
              Anthropic ist nicht Teil von Microsofts EU Data Boundary, und daran hat sich bis heute
              (Stand November 2026) nichts geändert. Das bedeutet konkret: Wenn Claude in Copilot genutzt
              wird, verlassen Daten den europäischen Rechtsraum. Microsoft nimmt die Anthropic-Modelle
              ausdrücklich auch von den Zusagen zur Verarbeitung im eigenen Land aus. Für Tenants in der EU,
              der EFTA und Großbritannien steht der zentrale Anthropic-Schalter im Admin Center deshalb
              standardmäßig auf „Keine Benutzer". In allen anderen Regionen ist er seit Anfang 2026 auf
              „An" – was bei einigen Datenschutzbeauftragten, die ich kenne, für erhöhten Puls gesorgt hat.
            </p>
            <p>
              Ganz so eindeutig ist das „Aus" in Europa allerdings nicht mehr. Seit April 2026 gibt es im
              Admin Center eine zweite, davon getrennte Einstellung: „Copilot in Microsoft 365 apps with
              Anthropic models". Sie macht Claude zum Standardmodell für Copilot in Word, Excel und
              PowerPoint und ist bei europäischen Tenants, die nach dem 25. März 2026 angelegt wurden, ab
              Werk eingeschaltet. Für ältere Tenants nennt Microsoft den Default im jeweiligen
              Message-Center-Post. Wer sich nur auf den zentralen Schalter verlässt, übersieht diese
              Einstellung leicht.
            </p>
            <p>
              Zwei weitere Änderungen betreffen die Administration. Die frühere Freigabe unter Anthropics
              eigenen Vertragsbedingungen hat Microsoft zum 1. Mai 2026 abgeschaltet; wer Claude damals so
              aktiviert hatte, muss über den Subprozessor-Weg neu zustimmen. Und die Freigabe muss nicht mehr
              für alle gelten: AI-Administratoren oder globale Administratoren können sie auf einzelne
              Benutzer oder Sicherheitsgruppen beschränken.
            </p>
            <p>
              Formal agiert Anthropic als Unterauftragsverarbeiter unter Microsofts Produktbedingungen und
              Data Protection Addendum. Das klingt nach einer sauberen vertraglichen Grundlage – und
              juristisch ist sie das auch. Aber die praktischen Implikationen sind nicht trivial. Unternehmen,
              die Claude in Copilot aktivieren wollen, brauchen ein Transfer Impact Assessment für den
              Datentransfer in die USA, eine dokumentierte Rechtsgrundlage nach Artikel 28 DSGVO, und
              sie müssen sicherstellen, dass ihr Verzeichnis der Verarbeitungstätigkeiten entsprechend
              aktualisiert wird.
            </p>
            <p>
              Ein Sonderfall verdient eigene Aufmerksamkeit: Besonders leistungsfähige Modelle wie Claude
              Fable 5.0 führt Microsoft als „Anthropic models with Data Retention". Hier ist Anthropic nicht
              Unterauftragsverarbeiter, sondern eigenständiger Verarbeiter. Es gelten Anthropics eigene
              Bedingungen, und Anthropic speichert Ein- und Ausgaben bis zu 30 Tage. Diese Modelle sind
              überall standardmäßig aus und brauchen eine eigene Freigabe. Für die Datenschutzbewertung ist
              das ein anderer Fall als die regulären Claude-Modelle.
            </p>
            <p>
              Mein Rat an die IT-Leiter und Datenschutzbeauftragten, mit denen ich arbeite: Nicht panisch
              werden, aber auch nicht im Autopilot-Modus aktivieren. Führen Sie das Gespräch mit Ihrem DSB,
              dokumentieren Sie die Entscheidung, und stellen Sie sicher, dass Sie erklären können, warum
              Sie Claude aktivieren – oder eben nicht. Für die meisten deutschen Unternehmen, die ich
              begleite, wird die pragmatische Lösung sein: Claude über eine Sicherheitsgruppe gezielt für
              bestimmte Use Cases und Personen freigeben und die breite Nutzung zunächst bei den Modellen
              belassen, die innerhalb der EU-Datengrenze laufen. Copilot Cowork funktioniert inzwischen auch
              ohne Claude: Innerhalb der EU Data Boundary unterstützt Microsoft dort nur die GPT-Modelle.
            </p>
          </div>
        </section>

        {/* Was sich konkret ändert */}
        <section id="was-sich-aendert" className="mb-6">
          <h2 className="!mt-10 !mb-2 text-2xl md:text-3xl font-bold">
            Was sich für Copilot-Nutzer konkret ändert – und was nicht
          </h2>
          <div className="prose prose-lg max-w-none dark:prose-invert">
            <p>
              Für den einzelnen Wissensarbeiter ändert sich im Alltag zunächst wenig. Copilot in Word,
              Excel, PowerPoint und Outlook funktioniert wie bisher. Microsoft routet im Hintergrund
              Anfragen an das jeweils passende Modell – GPT-5.6 ist seit Juli 2026 die Grundeinstellung
              für die meisten Aufgaben. Wer den Researcher oder Copilot Chat nutzt, kann dort allerdings
              explizit ein Claude-Modell auswählen – seit Ende Juli namentlich Claude Sonnet 5 oder Claude
              Opus 5 –, was sich bei Rechercheaufgaben mit langen Dokumenten und mehrstufigen
              Erstellungsaufgaben lohnt. Einen Überblick, welche Ausprägungen es überhaupt gibt und wie sie sich unterscheiden, liefert der Artikel zu den{" "}
              <Link to="/wissen/microsoft-copilot-varianten-unterschiede" className="text-primary hover:underline">
                Unterschieden der Copilot-Varianten
              </Link>.
            </p>
            <p>
              Die eigentliche Veränderung liegt in Copilot Cowork – ursprünglich im „Research Preview"
              mit einer begrenzten Zahl von Kunden, inzwischen aber seit dem 16. Juni 2026 allgemein
              verfügbar (GA) und über{" "}
              <Link to="/wissen/copilot-cowork-abrechnung-copilot-credits" className="text-primary hover:underline">
                Copilot Credits abgerechnet
              </Link>
              . Unternehmen, die auf der{" "}
              <Link to="/wissen/microsoft-365-e7-frontier-suite" className="text-primary hover:underline">
                neuen E7-Lizenzstufe
              </Link>{" "}
              (99 Euro/Nutzer/Monat) sind, haben weiterhin den breitesten Zugang. Wer eine bestehende
              Copilot-Lizenz für 30 Euro hat, nutzt Cowork über das Credits-Modell – seit Juli mit Claude
              Sonnet 5 als Standardmodell für die Aufgabenbearbeitung und Claude Opus 5 für längere,
              komplexere Aufträge. In Tenants innerhalb der EU-Datengrenze stehen in Cowork allerdings nur
              die GPT-Modelle zur Verfügung.
            </p>
            <p>
              Was sich dagegen sehr wohl ändert – und zwar sofort – ist die Anforderung an die
              IT-Administration. Die beiden Anthropic-Einstellungen im Admin Center – der zentrale
              Subprozessor-Schalter und die separate Einstellung für Word, Excel und PowerPoint – wollen
              bewusst gesteuert werden.
              Die Governance für KI-Agenten, die mit Agent 365 (ab Mai 2026 für 15 Euro/Nutzer/Monat)
              verfügbar wird, muss geplant werden. Und die Mitarbeiter brauchen ein Verständnis dafür,
              dass Copilot nicht mehr nur ein Chat ist, sondern ein Agent, der eigenständig handelt –
              mit allen Chancen und Risiken, die das mit sich bringt.
            </p>
            <p>
              Ich sage das in jedem Training und ich sage es auch hier: Die Technologie ist nie das
              Nadelöhr. Es sind die Menschen und die Prozesse. Laut Gartner scheitern 95 Prozent aller
              Copilot-Piloten beim Skalieren – nicht weil die Technik nicht funktioniert, sondern
              weil Unternehmen am{" "}
              <Link to="/wissen/copilot-unternehmensweit-einfuehren" className="text-primary hover:underline">
                Change Management sparen
              </Link>.
              Das wird mit Copilot Cowork nicht besser. Eher im Gegenteil: Einen Agenten, der
              eigenständig E-Mails liest, Kalender umräumt und Dokumente erstellt, muss man seinen
              Mitarbeitern erklären. Und zwar bevor er losläuft.
            </p>
          </div>
        </section>

        <TrainingCTA
          topic="Ihr Team fit für das neue Copilot-Ökosystem machen"
          benefit="Von GPT bis Claude: Im Grundlagen-Training lernen Ihre Mitarbeitenden, die Stärken der Modelle im Arbeitsalltag gezielt zu nutzen."
          href="/trainings/copilot-grundlagen-prompt-design"
          label="Zum Grundlagen-Training"
        />

        {/* FAQ */}
        <section id="faq" className="mb-6">
          <h2 className="!mt-10 !mb-2 text-2xl md:text-3xl font-bold">
            Häufig gestellte Fragen
          </h2>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{faq.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

              <HoneypotCTA guideId="copilot-grounding-management-leitfaden" />

              <AuthorBio author={martinLang} />
      </ContentLayout>
    </>
  );
};

export default CopilotClaudeIntegration;
