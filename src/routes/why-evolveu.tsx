import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import {
  ScallopTransition,
  SquiggleMotif,
  WaveRule,
} from "@/components/organic/EditorialAccents";
import { RevealOnScroll } from "@/components/organic/OrganicShapes";
import { PageHeroWave } from "@/components/organic/PageHeroWave";

export const Route = createFileRoute("/why-evolveu")({
  head: () => ({
    meta: [
      { title: "Why EVOLVEU — Women's Health, Wellness & Longevity" },
      {
        name: "description",
        content:
          "Because there is so much more to her life than getting through the day. Discover the EVOLVEU difference.",
      },
    ],
  }),
  component: WhyEvolveuPage,
});

const DIFFERENCES = [
  {
    title: "We look at the whole woman.",
    description:
      "Biology, lifestyle, history, relationships and emotions — every part of your story matters.",
  },
  {
    title: "We connect the dots.",
    description:
      "Nutrition, movement, medical care and emotional wellbeing work together as one.",
  },
  {
    title: "We personalise the journey.",
    description:
      "Your care matches your priorities and stage of life — never a one-size-fits-all plan.",
  },
  {
    title: "We make health work in real life.",
    description:
      "Practical, sustainable steps designed to fit naturally into your everyday routine.",
  },
  {
    title: "We think beyond today.",
    description:
      "Focused on prevention, lasting strength, healthy ageing and long-term vitality.",
  },
];

function WhyEvolveuPage() {
  return (
    <PageShell>
      <PageHeroWave
        eyebrow="Why EVOLVEU"
        title="Because there is so much more to her life than getting through the day."
        subtitle="Her health should enable her life — not become another thing her life has to work around."
        handwrittenNote="Your health is not one-dimensional"
        waveVariant="crest"
        nextFillClassName="fill-cream"
      />

      <section className="bg-cream py-16 sm:py-24">
        <div className="mx-auto grid w-full max-w-[1600px] items-center gap-12 px-[1.4cm] lg:grid-cols-2 lg:gap-16">
          <RevealOnScroll>
            <div className="space-y-5">
              <SquiggleMotif />
              <h2 className="font-serif text-4xl font-medium leading-tight text-forest sm:text-5xl">
                The body does not work in compartments.
              </h2>

              <WaveRule />

              <p className="text-base leading-relaxed text-forest/80 sm:text-lg">
                Hormones, nutrition, strength, sleep and stress are deeply interconnected. EVOLVEU
                brings them into one connected view — built around the life you want to live.
              </p>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delayMs={100}>
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -right-4 -top-4 h-full w-full rounded-[2.5rem] bg-sage"
              />
              <div className="relative overflow-hidden rounded-[2.5rem] bg-sage-mist">
                <img
                  src="/images/pillar-mental.jpg"
                  alt="Woman in soft window light enjoying a calm moment with a warm cup of tea"
                  className="aspect-[4/3.6] w-full object-cover"
                />
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <ScallopTransition topFillClassName="fill-cream" bottomBgClassName="bg-sage-mist" />

      <section className="relative bg-sage-mist py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-[1.4cm]">
          <RevealOnScroll>
            <div className="text-center">
              <span className="inline-block rounded-full bg-peach px-5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
                What sets us apart
              </span>
              <h2 className="mt-3 font-serif text-4xl font-medium text-forest sm:text-5xl">
                The EVOLVEU difference
              </h2>
            </div>
          </RevealOnScroll>

          <div className="mt-14 space-y-6">
            {DIFFERENCES.map((item, idx) => (
              <RevealOnScroll key={item.title} delayMs={idx * 70}>
                <div className="flex flex-col gap-4 rounded-[2.2rem] bg-cream p-7 shadow-sm sm:flex-row sm:items-center sm:gap-8 sm:p-9">
                  <span
                    className={
                      idx % 2 === 1
                        ? "inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-terracotta font-serif text-2xl font-medium text-cream"
                        : "inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-botanical font-serif text-2xl font-medium text-cream"
                    }
                  >
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="font-serif text-2xl font-medium text-forest sm:text-3xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-forest/80">
                      {item.description}
                    </p>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>

          <div className="mt-14 text-center">
            <p className="font-serif text-2xl italic text-forest">
              Your health is not one-dimensional. Your care should not be either.
            </p>
            <div className="mt-7">
              <Link
                to="/areas-of-care"
                className="inline-flex items-center gap-2 rounded-tl-3xl rounded-br-3xl rounded-tr-md rounded-bl-md bg-botanical px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-cream transition-all hover:bg-forest"
              >
                Explore Areas of Care
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
