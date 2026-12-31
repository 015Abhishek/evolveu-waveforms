import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import {
  ScallopTransition,
  SixPetalFlower,
  WaveRule,
} from "@/components/organic/EditorialAccents";
import { RevealOnScroll } from "@/components/organic/OrganicShapes";
import { PageHeroWave } from "@/components/organic/PageHeroWave";
import { PILLARS } from "@/data/evolveu-content";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/areas-of-care")({
  head: () => ({
    meta: [
      { title: "Areas of Care — EVOLVEU" },
      {
        name: "description",
        content:
          "Four pillars. One whole-woman approach: Nutrition, Physical Wellness, Medical Care, and Mental & Emotional Wellbeing.",
      },
    ],
  }),
  component: AreasOfCarePage,
});

function AreasOfCarePage() {
  return (
    <PageShell>
      <PageHeroWave
        eyebrow="Areas of Care"
        title="Four pillars. One whole-woman approach."
        subtitle="A woman's health is shaped by many interconnected factors. EVOLVEU brings together four dimensions of care to help address her needs in a more coordinated and personalised way."
        waveVariant="bloom"
        nextFillClassName="fill-cream"
      />

      <section className="bg-cream py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1600px] space-y-24 px-[1.4cm]">
          {PILLARS.map((pillar, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <RevealOnScroll key={pillar.id}>
                <article
                  id={pillar.id}
                  className={cn(
                    "scroll-mt-28 grid items-center gap-12 lg:grid-cols-12 lg:gap-16",
                    isReversed && "lg:[&>*:first-child]:order-2",
                  )}
                >
                  <div className="lg:col-span-5">
                    <div className="relative">
                      <div
                        aria-hidden="true"
                        className={cn(
                          "absolute -top-4 h-full w-full rounded-[2.5rem]",
                          idx % 2 === 0 ? "-left-4 bg-pistachio" : "-right-4 bg-peach",
                        )}
                      />
                      <div className="relative overflow-hidden rounded-[2.5rem] bg-sage-mist">
                        <img
                          src={pillar.image}
                          alt={pillar.imageAlt}
                          className="aspect-[4/3.7] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-5 lg:col-span-7">
                    <div className="flex items-center gap-3">
                      <SixPetalFlower className="h-11 w-11" />
                      <span
                        className={cn(
                          "rounded-r-full px-5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-cream",
                          idx % 2 === 1 ? "bg-terracotta" : "bg-botanical",
                        )}
                      >
                        {pillar.number} &bull; {pillar.tagline}
                      </span>
                    </div>

                    <h2 className="font-serif text-3xl font-medium text-forest sm:text-5xl">
                      {pillar.title}
                    </h2>

                    <WaveRule />

                    <p className="text-base leading-relaxed text-forest/80 sm:text-lg">
                      {pillar.fullDescription}
                    </p>

                    <div className="pt-2">
                      <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-botanical">
                        Our areas of focus
                      </h3>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {pillar.focusAreas.map((area) => (
                          <span
                            key={area}
                            className="rounded-full border border-forest/15 bg-sage-mist/60 px-4 py-1.5 text-xs font-medium text-forest"
                          >
                            {area}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              </RevealOnScroll>
            );
          })}
        </div>

        <ScallopTransition topFillClassName="fill-cream" bottomBgClassName="bg-pistachio" />

        <div className="bg-pistachio px-[1.4cm] py-16 text-center">
          <h2 className="font-serif text-3xl font-medium text-forest sm:text-4xl">
            Not sure which areas of care you need?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-forest/80">
            We begin by listening and understanding your whole picture, then bring together the
            right combination of expertise around you.
          </p>
          <div className="mt-7">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-tl-3xl rounded-br-3xl rounded-tr-md rounded-bl-md bg-botanical px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-cream transition-all hover:bg-forest"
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
