import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  HomeApproachAndProgrammesSection,
  HomeFoundersAndConnectSection,
} from "@/components/home/HomeSections";
import { PageShell } from "@/components/layout/PageShell";
import { ScallopTransition, WaveRule } from "@/components/organic/EditorialAccents";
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
  const heroVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video) return;
    video.defaultPlaybackRate = 0.72;
    video.playbackRate = 0.72;
  }, []);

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
      {/* BAND 1 & 2: STICKY HERO VIDEO + CURTAIN-LIFT WAVE & EDITORIAL INTRO */}
      <section className="relative overflow-x-clip bg-sage text-forest">
        {/* Sticky Video Backdrop (stays pinned while text & wave lift upward) */}
        <div className="sticky top-0 z-0 h-[98vh] w-full overflow-hidden bg-forest sm:h-[103vh]">
          <video
            ref={heroVideoRef}
            src="/videos/hero-video.mp4?v=5"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            onLoadedMetadata={(e) => {
              e.currentTarget.defaultPlaybackRate = 0.72;
              e.currentTarget.playbackRate = 0.72;
            }}
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-forest/35 via-forest/10 to-forest/45"
          />
        </div>

        {/* Scrolling Hero Text + Wave Overlay (lifts upward over the pinned video) */}
        <div className="relative -mt-[98vh] flex min-h-[98vh] flex-col items-center justify-end pb-32 pt-28 text-cream sm:-mt-[103vh] sm:min-h-[103vh] sm:pb-48 sm:pt-32">
          {/* Centered Display Headline blended into the Hero Video */}
          <div className="relative z-10 mx-auto w-full max-w-[1600px] px-[1.4cm] text-center mix-blend-screen">
            <h1 className="font-serif text-5xl font-medium uppercase leading-[0.92] tracking-tight text-cream/60 sm:text-7xl md:text-8xl lg:text-[6.75rem]">
              FREE TO BE HER.
            </h1>
          </div>

          <WaveTransition
            variant="sweep"
            fillClassName="fill-sage"
            accentFillClassName="fill-sage-mist/50"
            className="!absolute inset-x-0 -bottom-px z-10"
          />
        </div>

        {/* Band 2 */}
        <div className="relative z-10 bg-sage pb-0 pt-10 text-forest sm:pt-14">

          <div className="relative z-10 mx-auto w-full max-w-[1600px] px-[1.4cm] text-center">
            <p className="font-hand text-3xl text-terracotta sm:text-4xl">
              Every Stage, Every Woman
            </p>
            <h2 className="mx-auto mt-1 max-w-3xl font-serif text-3xl font-normal leading-[1.15] text-forest sm:text-4xl lg:text-[2.75rem]">
              Strong in body. At ease in mind. In charge of her health.
            </h2>
            <WaveRule className="mx-auto mt-4" />

            <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-slate sm:text-lg">
              Connected care built around your body, rhythm and everyday life.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-tl-3xl rounded-br-3xl rounded-tr-md rounded-bl-md bg-dark-teal px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-sm transition-all duration-300 hover:bg-forest hover:shadow-md"
              >
                Book An Appointment
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/programmes"
                className="inline-flex items-center rounded-full border border-forest/25 bg-cream px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition-colors hover:bg-peach"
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
                <svg
                  viewBox="0 0 24 48"
                  fill="none"
                  aria-hidden="true"
                  className="h-12 w-6"
                >
                  <path
                    d="M12 2V44M5 37L12 44L19 37"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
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
            <div className="space-y-5">
              <p className="font-hand text-3xl text-terracotta sm:text-4xl">Our Story</p>
              <h2 className="font-serif text-3xl font-normal leading-[1.14] text-forest sm:text-4xl lg:text-[2.65rem]">
                Your health is connected. Your care should be, too.
              </h2>

              <WaveRule />

              <p className="text-base leading-relaxed text-slate sm:text-lg">
                Hormones, nutrition, movement, sleep and stress are all part of your health story.
                Instead of treating one symptom at a time, EVOLVEU connects the right care around
                the woman behind the symptoms.
              </p>

              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-tl-3xl rounded-br-3xl rounded-tr-md rounded-bl-md bg-dark-teal px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-all duration-300 hover:bg-forest hover:shadow-md"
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
                  src="/images/pillar-medical.jpg?v=3"
                  alt="Female doctor consulting attentively with a woman patient in a bright room"
                  className="aspect-[4/3.6] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* BAND 4: FOUR PILLARS STICKY STACKING ROWS (RUA STUDIO STYLE) */}
      <section className="relative bg-sage pt-16 text-forest sm:pt-24">
        <div className="mx-auto w-full max-w-[1600px] px-[1.4cm]">
          <RevealOnScroll>
            <div className="max-w-2xl">
              <p className="font-hand text-3xl text-terracotta sm:text-4xl">
                Your Wellness Journey
              </p>
              <h2 className="mt-1 font-serif text-3xl font-normal text-forest sm:text-4xl">
                Four pillars. One connected approach.
              </h2>
              <WaveRule className="mt-4" />
            </div>
          </RevealOnScroll>

          <div className="mt-10 pb-14 sm:mt-12 sm:pb-20">
            {PILLARS.map((pillar, idx) => {
              const stickyTop = 84 + idx * 64;
              const isTeal = idx % 2 === 0;
              return (
                <div
                  key={pillar.id}
                  style={{ top: `${stickyTop}px`, zIndex: 10 + idx }}
                  className="border-t border-forest/15 bg-sage py-5 md:sticky md:py-4"
                >
                  <div className="grid items-stretch gap-5 md:grid-cols-[52px_1fr_0.95fr] md:gap-8">
                    {/* Col 1: Alternating Brand Number Badge */}
                    <div className="pt-1">
                      <span
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-semibold tracking-wider text-cream shadow-sm ring-4 ring-cream/55 ${isTeal ? "bg-botanical" : "bg-terracotta"
                          }`}
                      >
                        {pillar.number}
                      </span>
                    </div>

                    {/* Col 2: Title (stays visible when stacked) + Editorial Details */}
                    <div className="flex flex-col justify-start">
                      <h3 className="font-serif text-2xl font-normal leading-tight text-forest sm:text-3xl lg:text-[2.1rem]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 font-hand text-xl text-terracotta sm:text-[1.45rem]">
                        {pillar.tagline}
                      </p>
                      <p className="mt-2 max-w-md text-sm leading-relaxed text-slate sm:text-[0.95rem]">
                        {pillar.shortDescription}
                      </p>
                    </div>

                    {/* Col 3: Image Card with Bottom Overlay CTA */}
                    <Link
                      to="/areas-of-care"
                      hash={pillar.id}
                      className="group relative block overflow-hidden rounded-2xl bg-sage-mist shadow-sm ring-1 ring-forest/10"
                    >
                      <img
                        src={pillar.image}
                        alt={pillar.imageAlt}
                        className="aspect-[16/9] h-full max-h-[250px] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] lg:max-h-[270px]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-forest/65 via-forest/10 to-transparent"
                      />
                      <div className="absolute inset-x-0 bottom-0 flex items-center justify-end px-4 py-3.5">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-terracotta text-cream shadow-sm transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>
                    </Link>
                  </div>
                </div>
              );
            })}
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
                  className={`col-start-1 row-start-1 grid items-center gap-10 transition-opacity duration-700 ease-in-out lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 ${isActive ? "z-10 opacity-100" : "pointer-events-none z-0 opacity-0"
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
                    <span className="inline-block rounded-r-full bg-terracotta px-6 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white">
                      {review.name}
                    </span>
                    <p className="text-lg leading-relaxed text-slate sm:text-xl">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                    <p className="font-hand text-3xl text-terracotta">
                      {review.programme}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Oversized Display Title below the image */}
          <div className="pointer-events-none relative z-20 mt-1 select-none sm:mt-2">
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
