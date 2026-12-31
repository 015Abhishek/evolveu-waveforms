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
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About EVOLVEU — Women's Health, Wellness & Longevity" },
      {
        name: "description",
        content:
          "A more connected way to care for women. Discover EVOLVEU's vision, mission, purpose, and whole-woman philosophy.",
      },
    ],
  }),
  component: AboutPage,
});

const PILLARS_OF_PURPOSE = [
  {
    label: "Vision",
    quote:
      "A world where women don't have to choose between the life they want and their health.",
    body: "Feel strong, pursue your ambitions and enjoy every stage without putting your wellbeing second.",
    tone: "bg-forest text-cream",
  },
  {
    label: "Mission",
    quote:
      "Make better health a natural part of how you live — not another chore.",
    body: "We unite medical, nutritional, physical and emotional care around what your body truly needs.",
    tone: "bg-botanical text-cream",
  },
  {
    label: "Purpose",
    quote: "Because there's so much more to life than just getting through the day.",
    body: "We want you to have the energy, strength and confidence to look forward to what's ahead.",
    tone: "bg-pistachio text-forest",
  },
  {
    label: "Philosophy",
    quote: "The woman behind the symptoms.",
    body: "We look beyond lab numbers to your whole story — delivering care that fits what you actually need.",
    tone: "bg-peach text-forest",
  },
];

function AboutPage() {
  return (
    <PageShell>
      <PageHeroWave
        eyebrow="About EVOLVEU"
        title="A more connected way to care for women."
        subtitle="We are an integrated women's health, wellness and longevity platform committed to supporting women through every stage of life."
        handwrittenNote="Understand her biology, lifestyle and experiences"
        waveVariant="sweep"
        nextFillClassName="fill-cream"
      />

      {/* Story Split (Nutri-style) */}
      <section className="bg-cream py-16 sm:py-24">
        <div className="mx-auto grid w-full max-w-[1600px] items-center gap-12 px-[1.4cm] lg:grid-cols-2 lg:gap-16">
          <RevealOnScroll>
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -left-4 -top-4 h-full w-full rounded-[2.5rem] bg-pistachio"
              />
              <div className="relative overflow-hidden rounded-[2.5rem] bg-sage-mist">
                <img
                  src="/images/hero-woman.jpg"
                  alt="Confident woman supported in her health and wellbeing"
                  className="aspect-[4/3.8] w-full object-cover"
                />
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delayMs={100}>
            <div className="space-y-5">
              <SquiggleMotif />
              <h2 className="font-serif text-4xl font-medium leading-tight text-forest sm:text-5xl">
                A woman&apos;s health is a journey of continuous evolution.
              </h2>

              <WaveRule />

              <p className="text-base leading-relaxed text-forest/80 sm:text-lg">
                From her first cycle through motherhood, midlife and menopause, a woman&apos;s
                needs evolve continuously — yet healthcare often treats nutrition, fitness,
                hormones and emotions separately.
              </p>
              <p className="font-serif text-xl italic text-botanical">
                EVOLVEU brings these dimensions together in one coordinated, personalised way.
              </p>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Pistachio Band + Scallop Edge */}
      <section className="relative bg-pistachio pt-16 text-forest sm:pt-24">
        <div className="mx-auto max-w-4xl px-[1.4cm] pb-16 text-center">
          <RevealOnScroll>
            <span className="inline-block rounded-full bg-terracotta px-5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-cream">
              Our Perspective
            </span>
            <h2 className="mt-4 font-serif text-4xl font-medium text-forest sm:text-5xl">
              The woman behind the symptoms.
            </h2>
            <p className="mt-4 font-serif text-2xl italic text-forest/85">
              Because her health should enable her to live the life she wants, not become another
              responsibility she struggles to manage.
            </p>
            <div className="mt-6 space-y-4 text-left text-base leading-relaxed text-forest/85 sm:text-lg">
              <p>
                Whether you&apos;re navigating PCOS, thyroid shifts, fatigue, sleep issues or
                menopause — your health story goes beyond lab reports.
              </p>
              <p>
                Stress, relationships and years of putting everyone else first all matter. We
                understand your biology, lifestyle and experiences together, then build care around
                you.
              </p>
            </div>
          </RevealOnScroll>
        </div>

        <ScallopTransition topFillClassName="fill-pistachio" bottomBgClassName="bg-cream" />
      </section>

      {/* Vision, Mission, Purpose, Philosophy */}
      <section className="bg-cream py-16 sm:py-24">
        <div className="mx-auto w-full max-w-[1600px] px-[1.4cm]">
          <div className="grid gap-8 md:grid-cols-2">
            {PILLARS_OF_PURPOSE.map((item, idx) => (
              <RevealOnScroll key={item.label} delayMs={idx * 80}>
                <div className={cn("h-full rounded-[2.4rem] p-8 sm:p-10", item.tone)}>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] opacity-80">
                    {item.label}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl font-medium italic leading-snug sm:text-3xl">
                    &ldquo;{item.quote}&rdquo;
                  </h3>
                  <p className="mt-4 text-base leading-relaxed opacity-90">{item.body}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-tl-3xl rounded-br-3xl rounded-tr-md rounded-bl-md bg-botanical px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-cream transition-all hover:bg-forest"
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
