import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import {
  ScallopTransition,
  SixPetalFlower,
  SquiggleMotif,
  WaveRule,
} from "@/components/organic/EditorialAccents";
import { RevealOnScroll } from "@/components/organic/OrganicShapes";
import { PageHeroWave } from "@/components/organic/PageHeroWave";
import { EXPERT_DISCIPLINES, FOUNDERS } from "@/data/evolveu-content";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/our-experts")({
  head: () => ({
    meta: [
      { title: "Our Experts & Founders — EVOLVEU" },
      {
        name: "description",
        content:
          "Meet EVOLVEU founders Dt. Shweta Nagar and Heena Dadlani, and our multidisciplinary team of nutritionists, physiotherapists, medical doctors, and psychotherapists.",
      },
    ],
  }),
  component: OurExpertsPage,
});

function OurExpertsPage() {
  return (
    <PageShell>
      <PageHeroWave
        eyebrow="Our Experts & Founders"
        title="The right expertise, brought together around you."
        subtitle="Professionals collaborate where appropriate and with client consent; not every professional is involved in every client's care."
        handwrittenNote="Two journeys. Different experiences. A shared belief."
        waveVariant="bloom"
        nextFillClassName="fill-cream"
      />

      {/* Multidisciplinary Disciplines (Nutri 4-col flower style) */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1600px] px-[1.4cm]">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {EXPERT_DISCIPLINES.map((discipline, idx) => (
              <RevealOnScroll key={discipline.title} delayMs={idx * 70}>
                <div className="flex h-full flex-col items-center rounded-[2.2rem] bg-sage-mist p-7 text-center">
                  <SixPetalFlower className="h-12 w-12" />
                  <h2 className="mt-4 font-serif text-2xl font-medium text-forest">
                    {discipline.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-forest/80">
                    {discipline.description}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <ScallopTransition topFillClassName="fill-cream" bottomBgClassName="bg-pistachio/55" />

      {/* Founders Story Band */}
      <section className="relative overflow-hidden bg-pistachio/55 py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-[1.4cm]">
          <RevealOnScroll>
            <div className="text-center">
              <SquiggleMotif className="mx-auto mb-3 text-botanical" />
              <span className="inline-block rounded-full bg-terracotta px-5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-cream">
                Founders&apos; Story
              </span>
              <h2 className="mt-3 font-serif text-4xl font-medium text-forest sm:text-5xl">
                Why we built EVOLVEU
              </h2>
              <WaveRule className="mx-auto mt-4" />
            </div>

            <div className="mt-8 space-y-4 text-center text-base leading-relaxed text-forest/85 sm:text-lg">
              <p>
                We met women who ran households and teams yet couldn&apos;t find time for their own
                health — and women who saw multiple specialists yet still felt unheard.
              </p>
              <p className="font-serif text-2xl italic text-botanical">
                Different circumstances. The same need: to feel understood, supported and cared for.
              </p>
            </div>
          </RevealOnScroll>

          <div className="mt-16 space-y-16">
            {FOUNDERS.map((founder, idx) => (
              <RevealOnScroll key={founder.name}>
                <div
                  className={cn(
                    "grid items-center gap-10 lg:grid-cols-12",
                    idx === 1 && "lg:[&>*:first-child]:order-2",
                  )}
                >
                  <div className="lg:col-span-5">
                    <div className="relative">
                      <div
                        aria-hidden="true"
                        className={cn(
                          "absolute -top-4 h-full w-full rounded-[2.4rem]",
                          idx === 0 ? "-left-4 bg-sage" : "-right-4 bg-peach",
                        )}
                      />
                      <div className="relative overflow-hidden rounded-[2.4rem] bg-cream">
                        <img
                          src={founder.image}
                          alt={founder.imageAlt}
                          className="aspect-[3/3.5] w-full object-cover object-top"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4 lg:col-span-7">
                    <span className="inline-block rounded-r-full bg-botanical px-5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-cream">
                      {founder.role}
                    </span>
                    <h3 className="font-serif text-3xl font-medium text-forest sm:text-4xl">
                      {founder.name}
                    </h3>
                    <p className="font-serif text-xl italic text-botanical">
                      {founder.experienceSummary}
                    </p>
                    <p className="text-base leading-relaxed text-forest/85">{founder.bio}</p>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>

          <RevealOnScroll>
            <div className="mt-16 rounded-[2.6rem] bg-cream p-8 text-center shadow-sm sm:p-12">
              <p className="font-serif text-2xl italic leading-relaxed text-forest sm:text-3xl">
                &ldquo;We didn&apos;t want to create another programme women would sign up for. We
                wanted to create an approach that would help them show up for themselves.&rdquo;
              </p>
              <p className="mt-4 text-sm font-semibold uppercase tracking-[0.12em] text-botanical">
                &mdash; Dt. Shweta Nagar &amp; Heena Dadlani, Founders, EVOLVEU
              </p>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-forest/75">
                Because a woman&apos;s life will always have many people, responsibilities and
                ambitions that matter. Her health deserves a place among them. Not somewhere at the
                bottom of the list.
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
          </RevealOnScroll>
        </div>
      </section>
    </PageShell>
  );
}
