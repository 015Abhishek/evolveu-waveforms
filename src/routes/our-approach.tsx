import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { ScallopTransition, SquiggleMotif } from "@/components/organic/EditorialAccents";
import { RevealOnScroll } from "@/components/organic/OrganicShapes";
import { PageHeroWave } from "@/components/organic/PageHeroWave";
import { APPROACH_STEPS } from "@/data/evolveu-content";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/our-approach")({
  head: () => ({
    meta: [
      { title: "Our Approach — EVOLVEU" },
      {
        name: "description",
        content:
          "A healthcare journey built around you: Understand, Assess, Personalise, Implement, Monitor & Evolve.",
      },
    ],
  }),
  component: OurApproachPage,
});

const MARQUEE_TEXT =
  "UNDERSTAND \u2022 ASSESS \u2022 PERSONALISE \u2022 IMPLEMENT \u2022 MONITOR & EVOLVE \u2022 ";

function OurApproachPage() {
  return (
    <PageShell>
      <PageHeroWave
        eyebrow="Our Approach"
        title="A healthcare journey built around you."
        subtitle="Meaningful health improvements require more than a one-time recommendation. They begin with understanding, involve the right assessment and support, and evolve as a woman's needs change."
        handwrittenNote="A plan should fit your life — and evolve as your life does"
        waveVariant="dune"
        nextFillClassName="fill-pistachio"
      />

      {/* Marquee Ticker Bar */}
      <div className="overflow-hidden bg-pistachio py-3.5 text-forest">
        <div className="flex w-max animate-marquee whitespace-nowrap text-sm font-semibold uppercase tracking-[0.2em]">
          <span>{MARQUEE_TEXT.repeat(4)}</span>
          <span>{MARQUEE_TEXT.repeat(4)}</span>
        </div>
      </div>

      <section className="relative overflow-hidden bg-cream py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-[1.4cm]">
          <SquiggleMotif className="mx-auto mb-10" />
          <div className="space-y-8">
            {APPROACH_STEPS.map((step, idx) => (
              <RevealOnScroll key={step.number} delayMs={idx * 70}>
                <div
                  className={cn(
                    "flex flex-col gap-6 rounded-[2.4rem] p-8 sm:flex-row sm:items-center sm:gap-10 sm:p-10",
                    idx % 3 === 0
                      ? "bg-sage-mist"
                      : idx % 3 === 1
                        ? "bg-pistachio/65"
                        : "bg-peach/70",
                  )}
                >
                  <div
                    className={cn(
                      "flex h-20 w-20 shrink-0 items-center justify-center rounded-full text-cream shadow-sm",
                      idx % 2 === 1 ? "bg-terracotta" : "bg-botanical",
                    )}
                  >
                    <span className="font-serif text-3xl font-medium">{step.number}</span>
                  </div>

                  <div>
                    <h2 className="font-serif text-3xl font-medium text-forest">{step.title}</h2>
                    <p className="mt-2.5 text-base leading-relaxed text-forest/80 sm:text-lg">
                      {step.description}
                    </p>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <ScallopTransition topFillClassName="fill-cream" bottomBgClassName="bg-sage-mist" />

      <section className="bg-sage-mist px-[1.4cm] py-16 text-center">
        <h2 className="font-serif text-3xl font-medium text-forest sm:text-4xl">
          Ready to begin with a conversation?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-base text-forest/80">
          Our focus is on sustainable improvements rather than temporary results.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-4">
          <Link
            to="/programmes"
            className="inline-flex items-center gap-2 rounded-tl-3xl rounded-br-3xl rounded-tr-md rounded-bl-md bg-botanical px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-cream transition-all hover:bg-forest"
          >
            View Our Programmes
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center rounded-full border border-forest/25 bg-cream px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition-colors hover:bg-pistachio"
          >
            Start Your EVOLVEU Journey
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
