import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import ConsentBanner from "./components/ConsentBanner";
import Index from "./pages/Index";
import BecomeTrainer from "./pages/BecomeTrainer";
import Wissen from "./pages/Wissen";
import CopilotLicenses from "./pages/CopilotLicenses";
import GitHubCopilot from "./pages/GitHubCopilot";
import CopilotStudio from "./pages/CopilotStudio";
import PromptEngineering from "./pages/PromptEngineering";
import KIAgenten from "./pages/KIAgenten";
import CopilotFehler from "./pages/CopilotFehler";
import Impressum from "./pages/Impressum";
import Datenschutz from "./pages/Datenschutz";
import AGB from "./pages/AGB";
import Admin from "./pages/Admin";
import NotFound from "./pages/NotFound";
import CopilotRoiBerechnen from "./pages/CopilotRoiBerechnen";
import DynamicKnowledgePage from "./pages/DynamicKnowledgePage";
import CopilotFuerWord from "./pages/CopilotFuerWord";
import CopilotSicherheit from "./pages/CopilotSicherheit";
import CopilotTippsTricks from "./pages/CopilotTippsTricks";
import CopilotTraining from "./pages/CopilotTraining";
import UeberUns from "./pages/UeberUns";
import Kontakt from "./pages/Kontakt";
import TrainingKonfigurator from "./pages/TrainingKonfigurator";
import UnsereAngebote from "./pages/UnsereAngebote";
import TrainingDetail from "./pages/TrainingDetail";
import Workshops from "./pages/Workshops";
import WorkshopDetail from "./pages/WorkshopDetail";
import TrainerProfil from "./pages/TrainerProfil";
import KiRealitaet2026 from "./pages/KiRealitaet2026";
import CopilotUnternehmensweitEinfuehren from "./pages/CopilotUnternehmensweitEinfuehren";
import PromptBibliothekenQuatsch from "./pages/PromptBibliothekenQuatsch";
import CopilotDigitalesGedaechtnis from "./pages/CopilotDigitalesGedaechtnis";
import CopilotLaunchKampagne from "./pages/CopilotLaunchKampagne";
import CopilotROIErfolgsgeschichten from "./pages/CopilotROIErfolgsgeschichten";
import CopilotAdoption2026 from "./pages/CopilotAdoption2026";
import CopilotAgentModeOffice from "./pages/CopilotAgentModeOffice";
import CopilotLernreisen from "./pages/CopilotLernreisen";
import WarumVerteiltesLernen from "./pages/WarumVerteiltesLernen";
import CopilotADHS from "./pages/CopilotADHS";
import CopilotSalesUseCases from "./pages/CopilotSalesUseCases";
import CopilotHRUseCases from "./pages/CopilotHRUseCases";
import KiHalluzinationenVermeiden from "./pages/KiHalluzinationenVermeiden";
import CopilotChatPernodRicard from "./pages/CopilotChatPernodRicard";
import CopilotAgentDigitalesGedaechtnis from "./pages/CopilotAgentDigitalesGedaechtnis";
import CopilotMemoryProjektgedaechtnis from "./pages/CopilotMemoryProjektgedaechtnis";
import CopilotFuerExcel from "./pages/CopilotFuerExcel";
import KiSchulungMitarbeiterPflicht from "./pages/KiSchulungMitarbeiterPflicht";
import KiKennzeichnungspflicht from "./pages/KiKennzeichnungspflicht";
import Microsoft365E7FrontierSuite from "./pages/Microsoft365E7FrontierSuite";
import CopilotClaudeIntegration from "./pages/CopilotClaudeIntegration";
import CopilotCoworkAbrechnungCredits from "./pages/CopilotCoworkAbrechnungCredits";
import CopilotCoworkPraxisleitfaden from "./pages/CopilotCoworkPraxisleitfaden";
import CopilotVariantenUnterschiede from "./pages/CopilotVariantenUnterschiede";
import CopilotInOutlook from "./pages/CopilotInOutlook";
import CopilotInTeamsZeitGewinnen from "./pages/CopilotInTeamsZeitGewinnen";
import CopilotSchulungOnline from "./pages/CopilotSchulungOnline";
import CopilotBetriebsrat from "./pages/CopilotBetriebsrat";
import CopilotInExcelAktivieren from "./pages/CopilotInExcelAktivieren";
import CopilotFlexRoutingEU from "./pages/CopilotFlexRoutingEU";
import CopilotRolloutLeitfaden from "./pages/CopilotRolloutLeitfaden";
import BiasNoiseKiEntscheidungen from "./pages/BiasNoiseKiEntscheidungen";
import CopilotPagesLoopNotebooksSharepointWorkflows from "./pages/CopilotPagesLoopNotebooksSharepointWorkflows";
import InterneCopilotTrainerAusbilden from "./pages/InterneCopilotTrainerAusbilden";
import CopilotSchulungsanbieterVergleich from "./pages/CopilotSchulungsanbieterVergleich";
import EuAiActMitarbeiterSchulung from "./pages/EuAiActMitarbeiterSchulung";
import WelcheDatenSiehtCopilot from "./pages/WelcheDatenSiehtCopilot";
import CopilotUpdateJuni2026 from "./pages/CopilotUpdateJuni2026";
import CopilotUpdateJuli2026 from "./pages/CopilotUpdateJuli2026";
import SmlHrTipps2026 from "./pages/SmlHrTipps2026";
import Danke from "./pages/Danke";
import GuidelinesUebersicht from "./pages/GuidelinesUebersicht";
import GuideLandingPage from "./pages/GuideLandingPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/trainer-werden" element={<BecomeTrainer />} />
          <Route path="/wissen" element={<Wissen />} />
          {/* Kategorie "Guidelines und Checklisten" – Gated Downloads / Honeypots */}
          <Route path="/guidelines" element={<GuidelinesUebersicht />} />
          <Route path="/guidelines/copilot-excel-praxishandbuch" element={<GuideLandingPage guideId="copilot-excel-praxishandbuch" />} />
          <Route path="/guidelines/copilot-grounding-admin-leitfaden" element={<GuideLandingPage guideId="copilot-grounding-admin-leitfaden" />} />
          <Route path="/guidelines/copilot-grounding-management-leitfaden" element={<GuideLandingPage guideId="copilot-grounding-management-leitfaden" />} />
          <Route path="/guidelines/copilot-grounding-betriebsrat-leitfaden" element={<GuideLandingPage guideId="copilot-grounding-betriebsrat-leitfaden" />} />
          <Route path="/guidelines/copilot-einfuehren-management-leitfaden" element={<GuideLandingPage guideId="copilot-einfuehren-management-leitfaden" />} />
          <Route path="/guidelines/copilot-einfuehren-betriebsrat-leitfaden" element={<GuideLandingPage guideId="copilot-einfuehren-betriebsrat-leitfaden" />} />
          <Route path="/guidelines/copilot-einfuehren-admin-leitfaden" element={<GuideLandingPage guideId="copilot-einfuehren-admin-leitfaden" />} />
          <Route path="/guidelines/copilot-datenschutz-bafin-leitfaden" element={<GuideLandingPage guideId="copilot-datenschutz-bafin-leitfaden" />} />
          <Route path="/guidelines/copilot-datenschutz-leitfaden" element={<GuideLandingPage guideId="copilot-datenschutz-leitfaden" />} />
          <Route path="/wissen/copilot-schulungsanbieter-deutschland-vergleich" element={<CopilotSchulungsanbieterVergleich />} />
          <Route path="/wissen/microsoft-copilot-lizenzen" element={<CopilotLicenses />} />
          <Route path="/wissen/github-copilot" element={<GitHubCopilot />} />
          <Route path="/wissen/copilot-studio" element={<CopilotStudio />} />
          <Route path="/wissen/prompt-engineering" element={<PromptEngineering />} />
          <Route path="/wissen/ki-agenten" element={<KIAgenten />} />
          <Route path="/wissen/copilot-fehler-vermeiden" element={<CopilotFehler />} />
          <Route path="/wissen/copilot-roi-berechnen" element={<CopilotRoiBerechnen />} />
          <Route path="/wissen/copilot-fuer-word" element={<CopilotFuerWord />} />
          <Route path="/wissen/copilot-sicherheit-datenschutz" element={<CopilotSicherheit />} />
          <Route path="/wissen/copilot-tipps-tricks-produktivitaet" element={<CopilotTippsTricks />} />
          <Route path="/wissen/copilot-training-schulung" element={<CopilotTraining />} />
          <Route path="/wissen/ki-realitaet-beratungsfirmen-2026" element={<KiRealitaet2026 />} />
          <Route path="/wissen/copilot-unternehmensweit-einfuehren" element={<CopilotUnternehmensweitEinfuehren />} />
          <Route path="/wissen/prompt-bibliotheken-vs-training" element={<PromptBibliothekenQuatsch />} />
          <Route path="/wissen/copilot-digitales-gedaechtnis" element={<CopilotDigitalesGedaechtnis />} />
          <Route path="/wissen/copilot-launch-kampagne" element={<CopilotLaunchKampagne />} />
          <Route path="/wissen/copilot-roi-erfolgsgeschichten" element={<CopilotROIErfolgsgeschichten />} />
          <Route path="/wissen/copilot-adoption-2026-zahlen" element={<CopilotAdoption2026 />} />
          <Route path="/wissen/copilot-agent-mode-word-excel-powerpoint" element={<CopilotAgentModeOffice />} />
          <Route path="/wissen/eu-ai-act-mitarbeiter-schulung-august-2026" element={<EuAiActMitarbeiterSchulung />} />
          <Route path="/wissen/welche-daten-sieht-microsoft-365-copilot" element={<WelcheDatenSiehtCopilot />} />
          <Route path="/wissen/copilot-update-juni-2026" element={<CopilotUpdateJuni2026 />} />
          <Route path="/wissen/copilot-update-juli-2026" element={<CopilotUpdateJuli2026 />} />
          <Route path="/wissen/copilot-lernreise-vs-tagesschulung" element={<CopilotLernreisen />} />
          <Route path="/wissen/warum-verteiltes-lernen-bei-copilot-trainings-funktioniert" element={<WarumVerteiltesLernen />} />
          <Route path="/wissen/copilot-adhs-produktiver-arbeiten" element={<CopilotADHS />} />
          <Route path="/wissen/copilot-vertrieb-use-cases" element={<CopilotSalesUseCases />} />
          <Route path="/wissen/copilot-hr-use-cases" element={<CopilotHRUseCases />} />
          <Route path="/wissen/ki-halluzinationen-vermeiden" element={<KiHalluzinationenVermeiden />} />
          <Route path="/wissen/copilot-chat-free-pernod-ricard" element={<CopilotChatPernodRicard />} />
          <Route path="/wissen/copilot-agent-digitales-gedaechtnis" element={<CopilotAgentDigitalesGedaechtnis />} />
          <Route path="/wissen/copilot-memory-projektgedaechtnis" element={<CopilotMemoryProjektgedaechtnis />} />
          <Route path="/wissen/copilot-fuer-excel" element={<CopilotFuerExcel />} />
          <Route path="/wissen/ki-schulung-mitarbeiter-pflicht" element={<KiSchulungMitarbeiterPflicht />} />
          <Route path="/wissen/ki-kennzeichnungspflicht-eu-ai-act" element={<KiKennzeichnungspflicht />} />
          <Route path="/wissen/microsoft-365-e7-frontier-suite" element={<Microsoft365E7FrontierSuite />} />
          <Route path="/wissen/claude-in-microsoft-copilot" element={<CopilotClaudeIntegration />} />
          <Route path="/wissen/copilot-cowork-abrechnung-copilot-credits" element={<CopilotCoworkAbrechnungCredits />} />
          <Route path="/wissen/copilot-cowork-praxisleitfaden" element={<CopilotCoworkPraxisleitfaden />} />
          <Route path="/wissen/microsoft-copilot-varianten-unterschiede" element={<CopilotVariantenUnterschiede />} />
          <Route path="/wissen/copilot-in-outlook-nutzen-tipps" element={<CopilotInOutlook />} />
          <Route path="/wissen/copilot-in-teams-zeit-gewinnen" element={<CopilotInTeamsZeitGewinnen />} />
          <Route path="/wissen/microsoft-copilot-schulung-online" element={<CopilotSchulungOnline />} />
          <Route path="/wissen/copilot-betriebsrat" element={<CopilotBetriebsrat />} />
          <Route path="/wissen/copilot-in-excel-aktivieren" element={<CopilotInExcelAktivieren />} />
          <Route path="/wissen/copilot-flex-routing-eu-verarbeitung" element={<CopilotFlexRoutingEU />} />
          <Route path="/wissen/copilot-im-unternehmen-einfuehren-leitfaden" element={<CopilotRolloutLeitfaden />} />
          <Route path="/wissen/bessere-entscheidungen-mit-ki" element={<BiasNoiseKiEntscheidungen />} />
          <Route path="/wissen/copilot-pages-loop-notebooks-sharepoint-workflows" element={<CopilotPagesLoopNotebooksSharepointWorkflows />} />
          <Route path="/wissen/interne-copilot-trainer-ausbilden" element={<InterneCopilotTrainerAusbilden />} />
          <Route path="/impressum" element={<Impressum />} />
          <Route path="/datenschutz" element={<Datenschutz />} />
          <Route path="/agb" element={<AGB />} />
          <Route path="/ueber-uns" element={<UeberUns />} />
          <Route path="/kontakt" element={<Kontakt />} />
          <Route path="/trainings" element={<UnsereAngebote />} />
          <Route path="/unsere-angebote" element={<Navigate to="/trainings" replace />} />

          {/* Workshops und Events – eigene Kategorie parallel zu Trainings */}
          <Route path="/workshops" element={<Workshops />} />
          <Route path="/workshops/:slug" element={<WorkshopDetail />} />

          {/* 301-Redirects: alte Workshop-URLs unter /trainings → /workshops */}
          <Route
            path="/trainings/copilot-strategie-change-management"
            element={<Navigate to="/workshops/copilot-strategie-change-management" replace />}
          />
          <Route
            path="/trainings/chatbot-workshop"
            element={<Navigate to="/workshops/chatbot-workshop" replace />}
          />
          <Route
            path="/trainings/copilot-hackathon"
            element={<Navigate to="/workshops/copilot-hackathon" replace />}
          />
          <Route
            path="/trainings/keynote-copilot-arbeitswelt"
            element={<Navigate to="/workshops/keynote-copilot-arbeitswelt" replace />}
          />
          <Route
            path="/trainings/copilot-launch-eventtag"
            element={<Navigate to="/workshops/copilot-launch-eventtag" replace />}
          />
          <Route
            path="/trainings/betriebsrat-ki-workshop"
            element={<Navigate to="/workshops/betriebsrat-ki-workshop" replace />}
          />

          {/* Redirect: Lernreise-URL ohne Dauer im Slug (11/2026), serverseitig per .htaccess 301 */}
          <Route
            path="/trainings/copilot-lernreise-8-wochen"
            element={<Navigate to="/trainings/copilot-lernreise" replace />}
          />

          <Route path="/trainings/:slug" element={<TrainingDetail />} />
          {/* A/B-Test "Preise auszeichnen": B-Variante mit Preis-Störer (noindex, nicht im Menü/Sitemap) */}
          <Route path="/trainer/:id" element={<TrainerProfil />} />
          <Route path="/training-konfigurator" element={<TrainingKonfigurator />} />
          <Route path="/admin" element={<Admin />} />
          {/* Smartlead Kampagnen-Landingpages — noindex, nicht in articles.ts */}
          <Route path="/sml/hr-tipps_2026" element={<SmlHrTipps2026 />} />
          {/* Danke-Seite — Conversion-Ziel für Google Ads, noindex */}
          <Route path="/danke" element={<Danke />} />

          {/* Dynamic route for all published knowledge articles */}
          <Route path="/wissen/:slug" element={<DynamicKnowledgePage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        <ConsentBanner />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
