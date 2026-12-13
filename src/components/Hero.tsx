import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import NichtKiGeneriert from "@/components/NichtKiGeneriert";
import SantaHat from "@/components/SantaHat";
import { setSessionTag } from "@/lib/analytics";
import heroImage from "@/assets/copilot-training-koeln-nippes.webp";

const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative flex items-center pt-20 sm:pt-24 pb-12 sm:pb-16 overflow-hidden">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/5 z-0 animate-gradient-shift" />

      {/* Floating orbs for modern effect - kleiner auf Mobile */}
      <div className="absolute top-20 left-4 sm:left-10 w-48 sm:w-72 h-48 sm:h-72 bg-primary/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-4 sm:right-10 w-64 sm:w-96 h-64 sm:h-96 bg-accent/20 rounded-full blur-3xl animate-float-delayed" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Centered headline section - Apple-inspired clean design */}
        <div className="text-center mb-10 sm:mb-16">
          <div className="max-w-4xl mx-auto">
            {/* Störer: neues Cowork-Training */}
            <Link
              to="/trainings/copilot-cowork-schulung"
              onClick={() => setSessionTag("home_stoerer_click", "/trainings/copilot-cowork-schulung")}
              aria-label="Neues Training: Copilot Cowork im Arbeitsalltag"
              className="group inline-flex items-center gap-2 sm:gap-3 mb-6 sm:mb-8 rounded-full border border-primary/40 bg-background/90 p-1 pr-3 sm:pr-4 shadow-md hover:border-primary hover:shadow-lg transition-all"
            >
              <span className="rounded-full bg-primary px-3 py-1 text-xs sm:text-sm font-semibold text-primary-foreground whitespace-nowrap">
                Neues Training
              </span>
              <span className="text-sm sm:text-base font-medium text-foreground text-left">
                Copilot Cowork im Arbeitsalltag
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-primary transition-transform group-hover:translate-x-0.5" />
            </Link>
            <h1 className="text-3xl sm:text-5xl lg:text-7xl font-semibold tracking-tight leading-[1.1]">
              <span className="text-foreground">
                Fokussiert auf
              </span>
              <br />
              <span className="text-primary">
                Microsoft Copilot
              </span>
              <br />
              <span className="text-foreground">
                Trainings
              </span>
            </h1>
            <p className="mt-4 sm:mt-6 text-base sm:text-xl lg:text-2xl text-black dark:text-white font-normal animate-slide-up-delayed">
              Für messbar produktivere Büroarbeit
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="space-y-6 sm:space-y-8">
            <p className="text-base sm:text-xl text-muted-foreground leading-relaxed mb-4 animate-fade-in-delayed">
              Die Copilotenschule ist spezialisiert auf praxisorientierte Weiterbildungen für Organisationen, die Microsoft Copilot
              wirksam und kontrolliert in der täglichen Büroarbeit einsetzen wollen. Wir befähigen Führungskräfte,
              Teams und Wissensarbeiter, Copilot produktiv, sicher und wertschöpfend im Arbeitsalltag zu nutzen –
              mit klarem Fokus auf Adoption, Wirkung und reale Geschäftsprozesse.
            </p>
            <p className="text-base sm:text-xl text-muted-foreground leading-relaxed animate-fade-in-delayed-2">
              Unsere Trainings basieren auf konkreten Arbeitsabläufen und direkt anwendbaren Copilot-Workflows.
              Sie finden als Inhouse-Training bei Ihnen vor Ort, live online via Teams oder Zoom oder in unserer
              Akademie in Köln statt.
            </p>

            <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-6 sm:pt-8 border-t border-border/50">
              {[
                { value: "Seit 2011", label: "Yellow-Boat Consulting", delay: "delay-100" },
                { value: "DACH", label: "Region", delay: "delay-200" },
                { value: "100%", label: "Praxisorientiert", delay: "delay-300" }
              ].map((stat, idx) => (
                <div
                  key={idx}
                  className={`group animate-fade-in-delayed-3 hover:scale-110 transition-transform duration-300 cursor-default text-center ${stat.delay}`}
                >
                  <div className="text-xl sm:text-3xl font-bold text-primary group-hover:scale-110 transition-transform">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-muted-foreground mt-1 group-hover:text-foreground transition-colors">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative animate-fade-in-delayed-2 mt-8 lg:mt-0">
            <Link
              to="/training-konfigurator"
              aria-label="Training konfigurieren"
              className="block relative rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 group hover:scale-[1.02]"
            >
              <img
                src={heroImage}
                alt="Microsoft Copilot Training im Trainingsraum der Copilotenschule in Köln-Nippes: Trainerin im Gespräch mit fünf Teilnehmenden am Schulungstisch"
                width={1600}
                height={900}
                className="w-full h-auto transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-transparent group-hover:from-primary/40 transition-all duration-500" />
              <NichtKiGeneriert className="top-12 sm:top-14" />
            </Link>

            {/* Weihnachtsmütze auf der rechten oberen Ecke des Fotos (saisonal, Dez 2026) */}
            <SantaHat className="-top-8 -right-4 sm:-top-12 sm:-right-6 w-20 sm:w-28 rotate-[14deg]" />

            {/* Decorative elements - versteckt auf sehr kleinen Screens */}
            <div className="hidden sm:block absolute -bottom-6 -right-6 w-32 h-32 bg-accent/20 rounded-full blur-2xl animate-pulse-slow" />
            <div className="hidden sm:block absolute -top-6 -left-6 w-32 h-32 bg-primary/20 rounded-full blur-2xl animate-pulse-slow" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
