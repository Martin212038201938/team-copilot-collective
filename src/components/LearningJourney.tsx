/**
 * Ablaufgrafik einer Lernreise: nummerierte Stationen auf einer Route, je Station
 * eine Karte mit den Inhalten der Einheit (23.12.2026).
 *
 * Bewusst als semantische Liste (ol/li/h3) statt als Bild, damit Suchmaschinen und
 * Sprachmodelle die Inhalte je Einheit im vorgerenderten HTML lesen können.
 */
import type { Training } from "@/data/trainings";

type LearningJourneyProps = NonNullable<Training["learningJourney"]>;

const LearningJourney = ({ title, intro, stops, variantNote }: LearningJourneyProps) => (
  <section className="pt-8 pb-8 bg-background" aria-labelledby="lernreise-ablauf">
    <div className="container mx-auto px-4">
      <div className="max-w-4xl">
        <h2 id="lernreise-ablauf" className="text-3xl font-bold mb-4">
          {title}
        </h2>
        <p className="text-lg text-muted-foreground leading-relaxed mb-10">{intro}</p>

        <ol className="list-none p-0 m-0">
          {stops.map((stop, index) => (
            <li key={stop.title} className="relative flex gap-4 md:gap-6 pb-6 last:pb-0">
              {index < stops.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute left-[22px] md:left-[26px] top-6 -bottom-6 w-1 bg-primary/30"
                />
              )}
              <span
                aria-hidden="true"
                className={`relative z-10 flex h-12 w-12 md:h-14 md:w-14 flex-shrink-0 items-center justify-center rounded-full text-xl font-bold ${
                  index === 0 ? "bg-accent text-accent-foreground" : "bg-primary text-primary-foreground"
                }`}
              >
                {index + 1}
              </span>
              <div className="min-w-0 flex-1 rounded-xl border bg-card p-5 md:p-6 shadow-sm">
                <h3 className="text-xl font-semibold mb-1">{stop.title}</h3>
                <p className="text-sm font-medium text-primary mb-3">{stop.meta}</p>
                <p className="text-foreground/80 leading-relaxed">{stop.text}</p>
              </div>
            </li>
          ))}
        </ol>

        {variantNote && (
          <p className="mt-8 rounded-xl bg-muted/50 p-5 md:p-6 leading-relaxed">{variantNote}</p>
        )}
      </div>
    </div>
  </section>
);

export default LearningJourney;
