import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { SquiggleMotif, WaveRule } from "@/components/organic/EditorialAccents";
import { RevealOnScroll } from "@/components/organic/OrganicShapes";
import { PageHeroWave } from "@/components/organic/PageHeroWave";
import { LIFE_STAGES } from "@/data/evolveu-content";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/who-we-support")({
  head: () => ({
    meta: [
      { title: "Who We Support — EVOLVEU" },
      {
        name: "description",
        content:
          "Every woman. Every stage. Her own journey. From menarche and adolescence through reproductive years, midlife, menopause and healthy ageing.",
      },
    ],
  }),
  component: WhoWeSupportPage,
});

const TICKER = "EVERY WOMAN \u2022 EVERY STAGE \u2022 HER OWN JOURNEY \u2022 ";

function WhoWeSupportPage() {
  return (
    <PageShell>
      <PageHeroWave
        eyebrow="Who We Support"
        title="Every woman. Every stage. Her own journey."
        subtitle="You do not need to have a diagnosis to care about your health. Wherever you are in life, your health matters."
        handwrittenNote="From Menarche to Menopause"
        waveVariant="dune"
        nextFillClassName="fill-cream"
      />

      <section className="bg-cream py-16 sm:py-24">
        <div className="mx-auto w-full max-w-[1600px] px-[1.4cm]">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <RevealOnScroll>
                <div className="relative">
                  <div
                    aria-hidden="true"
                    className="absolute -left-4 -top-4 h-full w-full rounded-[2.5rem] bg-pistachio"
                  />
                  <div className="relative overflow-hidden rounded-[2.5rem] bg-sage-mist">
                    <img
                      src="/images/life-journey.jpg"
                      alt="Women of different ages smiling and laughing together outdoors"
                      className="aspect-[4/4] w-full object-cover"
                    />
                  </div>
                </div>
              </RevealOnScroll>
            </div>
            <div className="space-y-5 lg:col-span-7">
              <RevealOnScroll>
                <SquiggleMotif className="mb-3" />
                <h2 className="font-serif text-3xl font-medium leading-snug text-forest sm:text-4xl">
                  Seeking answers, building strength or investing in your future wellbeing — you
                  belong here.
                </h2>
                <WaveRule className="mt-4" />
                <p className="text-base leading-relaxed text-forest/80 sm:text-lg">
                  You don&apos;t need to wait until something feels wrong. At every age and stage,
                  your journey is your own.
                </p>
              </RevealOnScroll>
            </div>
          </div>

          <div className="mt-20 grid gap-8 md:grid-cols-2">
            {LIFE_STAGES.map((stage, idx) => (
              <RevealOnScroll key={stage.id} delayMs={idx * 70}>
                <div
                  className={cn(
                    "h-full rounded-[2.4rem] p-8 transition-transform duration-300 hover:-translate-y-1",
                    idx % 3 === 0
                      ? "bg-sage-mist"
                      : idx % 3 === 1
                        ? "bg-pistachio/70"
                        : "bg-peach/75",
                  )}
                >
                  <span
                    className={cn(
                      "inline-block rounded-r-full px-4 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-cream",
                      idx % 2 === 1 ? "bg-terracotta" : "bg-botanical",
                    )}
                  >
                    Stage 0{idx + 1}
                  </span>
                  <h3 className="mt-4 font-serif text-2xl font-medium text-forest sm:text-3xl">
                    {stage.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-forest/80">
                    {stage.description}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <div className="overflow-hidden bg-pistachio py-3.5 text-forest">
        <div className="flex w-max animate-marquee whitespace-nowrap text-sm font-semibold uppercase tracking-[0.2em]">
          <span>{TICKER.repeat(4)}</span>
          <span>{TICKER.repeat(4)}</span>
        </div>
      </div>

      <section className="bg-cream-warm px-[1.4cm] py-16 text-center">
        <h3 className="font-serif text-3xl font-medium text-forest sm:text-4xl">
          Ready to explore the support that fits your stage?
        </h3>
        <div className="mt-7 flex flex-wrap justify-center gap-4">
          <Link
            to="/programmes"
            className="inline-flex items-center gap-2 rounded-tl-3xl rounded-br-3xl rounded-tr-md rounded-bl-md bg-botanical px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-cream transition-all hover:bg-forest"
          >
            Explore Our Programmes
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center rounded-full border border-forest/25 bg-cream px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition-colors hover:bg-pistachio"
          >
            Start a Conversation
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
