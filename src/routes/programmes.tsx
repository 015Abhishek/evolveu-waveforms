import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { ScallopTransition, SquiggleMotif } from "@/components/organic/EditorialAccents";
import { RevealOnScroll } from "@/components/organic/OrganicShapes";
import { PageHeroWave } from "@/components/organic/PageHeroWave";
import { PROGRAMMES } from "@/data/evolveu-content";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/programmes")({
  head: () => ({
    meta: [
      { title: "Programmes — EVOLVEU" },
      {
        name: "description",
        content:
          "Four guided pathways designed to meet women at different points in their health journey: EVOLVE LONGEVITY, EVOLVE ELEVATE, EVOLVE FOUNDATION, and EVOLVE UNFOLD.",
      },
    ],
  }),
  component: ProgrammesPage,
});

function ProgrammesPage() {
  return (
    <PageShell>
      <PageHeroWave
        eyebrow="Programmes"
        title="A more supported way to move your health forward."
        subtitle="Every woman's health journey is different. EVOLVEU offers four guided pathways designed to meet women at different points in that journey."
        handwrittenNote="Four pathways. One evolving commitment to your health."
        waveVariant="crest"
        nextFillClassName="fill-cream"
      />

      <section className="bg-cream py-16 sm:py-24">
        <div className="mx-auto max-w-6xl space-y-8 px-[1.4cm]">
          <SquiggleMotif className="mx-auto" />
          {PROGRAMMES.map((prog, idx) => {
            const toneStyles = {
              forest: "bg-forest text-cream",
              botanical: "bg-botanical text-cream",
              sage: "bg-sage-mist text-forest",
              pistachio: "bg-pistachio text-forest",
            }[prog.accentTone];

            const isDark = prog.accentTone === "forest" || prog.accentTone === "botanical";

            return (
              <RevealOnScroll key={prog.id} delayMs={idx * 80}>
                <article
                  id={prog.id}
                  className={cn(
                    "scroll-mt-28 rounded-[2.5rem] p-8 transition-transform duration-300 hover:-translate-y-1 sm:p-12",
                    toneStyles,
                  )}
                >
                  <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                    <div className="max-w-2xl space-y-3">
                      <span
                        className={cn(
                          "inline-block rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em]",
                          isDark ? "bg-cream/15 text-pistachio" : "bg-cream text-botanical",
                        )}
                      >
                        {prog.duration}
                      </span>
                      <h2 className="font-serif text-3xl font-medium tracking-wide sm:text-4xl">
                        {prog.name}
                      </h2>
                      <p
                        className={cn(
                          "font-serif text-xl italic",
                          isDark ? "text-pistachio" : "text-botanical",
                        )}
                      >
                        {prog.subtitle}
                      </p>
                      <p
                        className={cn(
                          "pt-1 text-base leading-relaxed sm:text-lg",
                          isDark ? "text-cream/90" : "text-forest/80",
                        )}
                      >
                        {prog.description}
                      </p>
                    </div>

                    <div className="shrink-0">
                      <Link
                        to="/contact"
                        className={cn(
                          "inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] transition-all",
                          isDark
                            ? "bg-pistachio text-forest hover:bg-cream"
                            : "bg-botanical text-cream hover:bg-forest",
                        )}
                      >
                        Enquire
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              </RevealOnScroll>
            );
          })}
        </div>
      </section>

      <ScallopTransition topFillClassName="fill-cream" bottomBgClassName="bg-peach/65" />

      <section className="bg-peach/65 px-[1.4cm] py-16 text-center">
        <div className="mx-auto max-w-2xl">
          <h2 className="font-serif text-3xl font-medium text-forest sm:text-4xl">
            Not sure where to begin?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-forest/80 sm:text-lg">
            Every woman&apos;s journey is different. Tell us your goals and we&apos;ll help you
            choose the right starting pathway.
          </p>
          <div className="mt-7">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-tl-3xl rounded-br-3xl rounded-tr-md rounded-bl-md bg-terracotta px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-cream transition-all hover:bg-forest"
            >
              Start Your EVOLVEU Journey
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
