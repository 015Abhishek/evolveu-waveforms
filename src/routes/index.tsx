import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import {
  HomeApproachAndProgrammesSection,
  HomeFoundersAndConnectSection,
} from "@/components/home/HomeSections";
import { PageShell } from "@/components/layout/PageShell";
import {
  ScallopTransition,
  SixPetalFlower,
  SquiggleMotif,
  StarburstGraphic,
  WaveRule,
} from "@/components/organic/EditorialAccents";
import { RevealOnScroll, WaveTransition } from "@/components/organic/OrganicShapes";
import { CLIENT_REVIEWS, PILLARS } from "@/data/evolveu-content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "EVOLVEU — Women's Health, Wellness & Longevity" },
      {
        name: "description",
        content:
          "Free to be her. Strong in body. At ease in mind. In charge of her health. Integrated nutrition, physical wellness, medical care, and mental wellbeing.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const [reviewIdx, setReviewIdx] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setReviewIdx((prev) => (prev === CLIENT_REVIEWS.length - 1 ? 0 : prev + 1));
    }, 3000);
    return () => window.clearInterval(timer);
  }, [reviewIdx]);

  const prevReview = () => {
    setReviewIdx((prev) => (prev === 0 ? CLIENT_REVIEWS.length - 1 : prev - 1));
  };
  const nextReview = () => {
    setReviewIdx((prev) => (prev === CLIENT_REVIEWS.length - 1 ? 0 : prev + 1));
  };

  return (
    <PageShell>
      {/* BAND 1 & 2: 95VH TEAL HERO + THIN-BORDERED LARGER OVAL PHOTO */}
      <section className="relative overflow-hidden bg-pistachio text-forest">
        <div className="relative flex min-h-[95vh] flex-col items-center justify-end bg-botanical pt-28 text-cream sm:pt-32">
          <StarburstGraphic className="pointer-events-none absolute left-[1.4cm] top-24 hidden h-20 w-20 animate-float-gentle text-terracotta/90 lg:block" />
          <SquiggleMotif className="pointer-events-none absolute right-[1.4cm] top-28 hidden text-pistachio lg:block" />

          {/* Giant Centered Display Headline (in front of oval image) */}
          <div className="relative z-30 mx-auto w-full max-w-[1600px] px-[1.4cm] text-center">
            <h1 className="font-serif text-5xl font-medium uppercase leading-[0.92] tracking-tight text-cream sm:text-7xl md:text-8xl lg:text-[6.75rem]">
              FREE TO BE HER.
            </h1>
          </div>

          {/* Larger True Oval (50% Ellipse) Photo Overlapping Headline & Pistachio Band */}
          <div className="relative z-20 mx-auto -mb-[200px] -mt-7 w-[375px] px-4 sm:-mb-[275px] sm:-mt-10 sm:w-[520px] lg:-mb-[295px] lg:w-[565px]">
            <StarburstGraphic className="pointer-events-none absolute -left-14 bottom-32 h-24 w-24 animate-float-gentle text-pistachio sm:-left-20 sm:h-28 sm:w-28" />
            <div className="overflow-hidden rounded-[50%] border border-peach/80 bg-cream shadow-[0_24px_60px_-15px_rgba(26,91,99,0.35)]">
              <img
                src="/images/hero-woman.jpg?v=2"
                alt="Woman preparing fresh vegetables in a bright kitchen"
                className="aspect-[3/4.5] w-full object-cover object-top"
              />
            </div>
          </div>
        </div>

        {/* Band 2 receives the bottom half of the oval photo */}
        <div className="relative bg-pistachio pb-0 pt-[235px] text-forest sm:pt-[315px] lg:pt-[340px]">
          {/* Decorative Terracotta Wavy Ribbon & Teal Starburst on the right */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[1.4cm] top-10 hidden items-center md:flex"
          >
            <svg viewBox="0 0 180 60" fill="none" className="h-14 w-36 text-terracotta/85">
              <path
                d="M6,30 C28,6 50,54 72,30 C94,6 116,54 138,30 C152,14 164,22 174,30"
                stroke="currentColor"
                strokeWidth="12"
                strokeLinecap="round"
              />
            </svg>
            <StarburstGraphic className="-ml-6 h-24 w-24 text-botanical" />
          </div>

          <div className="relative z-10 mx-auto w-full max-w-[1600px] px-[1.4cm] text-center">
            <h2 className="mx-auto max-w-3xl font-serif text-3xl font-normal leading-[1.15] text-forest sm:text-4xl lg:text-[2.75rem]">
              Strong in body. At ease in mind. In charge of her health.
            </h2>

            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.22em] text-forest/80 sm:text-sm">
              From Menarche to Menopause &bull; Mind, Body and Beyond &bull; Every Stage, Every Woman
            </p>

            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-forest/85 sm:text-lg">
              Nutrition, physical wellness, medical care and emotional wellbeing — connected around
              you so your health supports the life you want to live.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-tl-3xl rounded-br-3xl rounded-tr-md rounded-bl-md bg-terracotta px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-cream shadow-sm transition-all duration-300 hover:bg-forest hover:shadow-md"
              >
                Start Your EVOLVEU Journey
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/programmes"
                className="inline-flex items-center rounded-full border border-forest/25 bg-cream/85 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition-colors hover:bg-peach"
              >
                Explore Programmes
              </Link>
            </div>

            <div className="mt-7 flex justify-center">
              <a
                href="#connected-approach"
                aria-label="Scroll to Connected Approach"
                className="inline-flex flex-col items-center text-terracotta transition-transform hover:translate-y-1"
              >
                <span className="h-10 w-[1.5px] bg-terracotta" />
                <ArrowDown className="-mt-1 h-4 w-4" />
              </a>
            </div>
          </div>

          <WaveTransition
            variant="sweep"
            fillClassName="fill-cream"
            accentFillClassName="fill-peach/80"
            className="mt-6"
          />
        </div>
      </section>

      {/* BAND 3: ABOUT / CONNECTED APPROACH SPLIT (50/50) */}
      <section id="connected-approach" className="relative bg-cream py-20 sm:py-28">
        <div className="mx-auto grid w-full max-w-[1600px] items-center gap-12 px-[1.4cm] lg:grid-cols-2 lg:gap-16">
          <RevealOnScroll>
            <div className="space-y-6">
              <h2 className="font-serif text-3xl font-normal leading-[1.14] text-forest sm:text-4xl lg:text-[2.65rem]">
                Your health is connected. Your care should be, too.
              </h2>

              <WaveRule />

              <p className="text-base leading-relaxed text-forest/80 sm:text-lg">
                Hormones, nutrition, movement, sleep and stress are all part of your health story.
                Instead of treating one symptom at a time, EVOLVEU connects the right care around
                the woman behind the symptoms.
              </p>

              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-tl-3xl rounded-br-3xl rounded-tr-md rounded-bl-md bg-botanical px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-cream transition-all duration-300 hover:bg-forest hover:shadow-md"
                >
                  About EVOLVEU
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delayMs={100}>
            <div className="relative mx-auto w-full max-w-[400px] sm:max-w-[440px] lg:ml-auto lg:mr-[1.6cm] lg:max-w-[460px]">
              <div
                aria-hidden="true"
                className="absolute -right-4 -top-4 h-full w-full rounded-[2.5rem] bg-peach"
              />
              <div className="relative overflow-hidden rounded-[2.5rem] bg-sage-mist">
                <img
                  src="/images/pillar-medical.jpg?v=2"
                  alt="Two women having a warm, relaxed wellness conversation over drinks"
                  className="aspect-[4/3.6] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* BAND 4: FOUR PILLARS BAND + INVERTED SCALLOP EDGE */}
      <section className="relative bg-sage pt-20 text-forest sm:pt-28">
        <div className="mx-auto w-full max-w-[1600px] px-[1.4cm] pb-20">
          <RevealOnScroll>
            <div className="mx-auto max-w-3xl text-center">
              <SquiggleMotif className="mx-auto mb-3" />
              <h2 className="font-serif text-3xl font-normal text-forest sm:text-4xl">
                Four pillars. One connected approach.
              </h2>
            </div>
          </RevealOnScroll>

          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((pillar, idx) => (
              <RevealOnScroll key={pillar.id} delayMs={idx * 80}>
                <div className="flex h-full flex-col items-center text-center">
                  <SixPetalFlower className="h-14 w-14" />
                  <div className="mt-4 w-full overflow-hidden rounded-[2rem] bg-cream">
                    <img
                      src={pillar.image}
                      alt={pillar.imageAlt}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-normal text-forest">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 font-hand text-xl text-forest/80">{pillar.tagline}</p>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-forest/80">
                    {pillar.shortDescription}
                  </p>
                  <Link
                    to="/areas-of-care"
                    hash={pillar.id}
                    className={
                      idx % 2 === 1
                        ? "mt-6 inline-flex items-center rounded-tl-2xl rounded-br-2xl rounded-tr-md rounded-bl-md bg-terracotta px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-cream transition-all hover:bg-forest"
                        : "mt-6 inline-flex items-center rounded-tl-2xl rounded-br-2xl rounded-tr-md rounded-bl-md bg-botanical px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-cream transition-all hover:bg-forest"
                    }
                  >
                    Explore
                  </Link>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>

        <ScallopTransition topFillClassName="fill-sage" bottomBgClassName="bg-cream" />
      </section>

      {/* BAND 5: CLIENT REVIEWS CAROUSEL + GIANT DISPLAY TITLE */}
      <section className="relative overflow-hidden bg-cream pb-14 pt-20 sm:pt-24">
        <div className="mx-auto w-full max-w-[1600px] px-[1.4cm]">
          {/* Top-Left Counter & Arrows */}
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-botanical">
                0{reviewIdx + 1} / 0{CLIENT_REVIEWS.length} &mdash; Client Reviews
              </span>
              <div className="mt-2 flex items-center gap-3">
                <button
                  type="button"
                  onClick={prevReview}
                  aria-label="Previous client review"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-forest/20 text-forest transition-colors hover:border-botanical hover:text-botanical"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={nextReview}
                  aria-label="Next client review"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-forest/20 text-forest transition-colors hover:border-botanical hover:text-botanical"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <Link
              to="/who-we-support"
              className="hidden text-xs font-semibold uppercase tracking-[0.16em] text-botanical underline underline-offset-4 hover:text-forest sm:inline-block"
            >
              Who We Support
            </Link>
          </div>

          {/* Center Asymmetric Split (Crossfade every 3s like reference) */}
          <div className="relative z-10 mt-10 grid">
            {CLIENT_REVIEWS.map((review, idx) => {
              const isActive = idx === reviewIdx;
              return (
                <div
                  key={review.id}
                  aria-hidden={!isActive}
                  className={`col-start-1 row-start-1 grid items-center gap-10 transition-opacity duration-700 ease-in-out lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 ${
                    isActive ? "z-10 opacity-100" : "pointer-events-none z-0 opacity-0"
                  }`}
                >
                  <div className="mx-auto w-full max-w-[320px] overflow-hidden rounded-[2.2rem] sm:max-w-[360px] lg:ml-auto lg:mr-4 lg:max-w-[380px]">
                    <img
                      src={review.image}
                      alt={review.imageAlt}
                      className="aspect-[4/4.2] w-full object-cover object-top"
                    />
                  </div>

                  <div className="space-y-5">
                    <span className="inline-block rounded-r-full bg-terracotta px-6 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-cream">
                      {review.name}
                    </span>
                    <p className="text-lg leading-relaxed text-forest/85 sm:text-xl">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                    <p className="font-hand text-3xl text-botanical">
                      {review.programme}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Oversized Overlapping Display Title */}
          <div className="pointer-events-none relative z-20 -mt-6 select-none sm:-mt-10">
            <p className="font-serif text-6xl font-medium leading-none tracking-tight text-botanical sm:text-8xl lg:text-[7.5rem]">
              Client Reviews
            </p>
          </div>
        </div>
      </section>

      {/* BAND 6 & 7: MARQUEE + OUR APPROACH + PROGRAMMES */}
      <HomeApproachAndProgrammesSection />

      {/* BAND 8: FOUNDERS + VERTICAL WAVE + START YOUR JOURNEY FORM */}
      <HomeFoundersAndConnectSection />
    </PageShell>
  );
}
