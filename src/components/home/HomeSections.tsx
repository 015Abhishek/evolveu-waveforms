import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SquiggleMotif, WaveRule } from "@/components/organic/EditorialAccents";
import { RevealOnScroll } from "@/components/organic/OrganicShapes";
import { APPROACH_STEPS, FOUNDERS, PROGRAMMES } from "@/data/evolveu-content";
import { cn } from "@/lib/utils";

const MARQUEE_TEXT =
  "UNDERSTAND \u2022 ASSESS \u2022 PERSONALISE \u2022 IMPLEMENT \u2022 MONITOR & EVOLVE \u2022 ";

export function HomeApproachAndProgrammesSection() {
  return (
    <>
      {/* BAND 6: MARQUEE TICKER + OUR APPROACH */}
      <section className="relative overflow-hidden bg-cream-warm pb-24 sm:pb-28">
        {/* Pastel Pistachio Marquee Ticker Bar (Nutri-style) */}
        <div className="overflow-hidden bg-pistachio py-3.5 text-forest">
          <div className="flex w-max animate-marquee whitespace-nowrap text-sm font-semibold uppercase tracking-[0.2em]">
            <span>{MARQUEE_TEXT.repeat(4)}</span>
            <span>{MARQUEE_TEXT.repeat(4)}</span>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[1600px] px-[1.4cm] pt-20 sm:pt-28">
          <RevealOnScroll>
            <div className="max-w-2xl">
              <SquiggleMotif className="mb-3" />
              <h2 className="font-serif text-3xl font-normal text-forest sm:text-4xl">
                A journey that evolves with you.
              </h2>
              <WaveRule className="mt-4" />
            </div>
          </RevealOnScroll>

          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
            {APPROACH_STEPS.map((step, idx) => (
              <RevealOnScroll key={step.number} delayMs={idx * 70}>
                <div className="flex h-full flex-col border-t border-forest/10 pt-6">
                  <span
                    className={cn(
                      "inline-flex h-11 w-11 items-center justify-center rounded-full font-serif text-lg font-medium text-cream",
                      idx % 2 === 1 ? "bg-terracotta" : "bg-botanical",
                    )}
                  >
                    {step.number}
                  </span>
                  <h3 className="mt-5 font-serif text-xl font-normal text-forest">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-forest/78">
                    {step.description}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* BAND 7: PROGRAMMES + CLEAN CLARITY CALLOUT */}
      <section className="relative bg-sage-mist py-20 sm:py-28">
        <div className="mx-auto w-full max-w-[1600px] px-[1.4cm]">
          <div className="grid items-center gap-14 lg:grid-cols-[1.18fr_0.82fr] lg:gap-16">
            <RevealOnScroll>
              <div>
                <h2 className="font-serif text-3xl font-normal leading-tight text-forest sm:text-4xl">
                  Four pathways. One evolving commitment to your health.
                </h2>

                <div className="mt-12 grid gap-6 sm:grid-cols-2">
                  {PROGRAMMES.map((prog) => {
                    const isFeatured = prog.accentTone === "forest";
                    return (
                      <Link
                        key={prog.id}
                        to="/programmes"
                        hash={prog.id}
                        className={cn(
                          "group flex flex-col justify-between rounded-[2rem] p-7 transition-all duration-300 hover:-translate-y-1 sm:p-8",
                          isFeatured
                            ? "bg-forest text-cream shadow-sm"
                            : "bg-cream text-forest ring-1 ring-forest/8 hover:shadow-md",
                        )}
                      >
                        <div>
                          <span
                            className={cn(
                              "inline-block rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em]",
                              isFeatured
                                ? "bg-cream/15 text-pistachio"
                                : "bg-sage-mist text-botanical",
                            )}
                          >
                            {prog.duration}
                          </span>
                          <h3 className="mt-4 font-serif text-xl font-normal">{prog.name}</h3>
                          <p
                            className={cn(
                              "mt-2 text-sm leading-relaxed",
                              isFeatured ? "text-cream/85" : "text-forest/78",
                            )}
                          >
                            {prog.subtitle}
                          </p>
                        </div>
                        <span
                          className={cn(
                            "mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em]",
                            isFeatured ? "text-pistachio" : "text-botanical",
                          )}
                        >
                          Explore
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </RevealOnScroll>

            {/* Open Editorial Highlight Card */}
            <RevealOnScroll delayMs={120}>
              <div className="mx-auto max-w-md rounded-[2.2rem] bg-peach/75 p-9 text-forest ring-1 ring-terracotta/10 sm:p-10">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
                  Start With Clarity
                </span>
                <h3 className="mt-3 font-serif text-2xl font-normal leading-snug">
                  Not sure which pathway fits you?
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-forest/80 sm:text-base">
                  Every woman&apos;s journey is unique. Find the right level of support for your
                  goals today.
                </p>
                <Link
                  to="/programmes"
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-terracotta px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-cream transition-all hover:bg-forest"
                >
                  Compare Programmes
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>
    </>
  );
}

export function HomeFoundersAndConnectSection() {
  return (
    <section className="relative overflow-hidden bg-cream py-20 sm:py-28">
      {/* Vertical Organic Wavy Ribbon bisecting the section (Nutri-style) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 120 600"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute left-[calc(51%+3cm)] top-0 hidden h-full w-16 -translate-x-1/2 text-terracotta/70 lg:block"
      >
        <path
          d="M60,0 C95,120 25,240 65,360 C100,470 25,540 60,600"
          stroke="currentColor"
          strokeWidth="18"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative z-10 mx-auto grid w-full max-w-[1600px] items-center gap-14 px-[1.4cm] lg:grid-cols-[1.12fr_0.88fr] lg:gap-24">
        {/* Left: Founders Showcase */}
        <RevealOnScroll>
          <div>
            <h2 className="font-serif text-3xl font-normal text-forest sm:text-4xl">
              Two journeys. A shared belief.
            </h2>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {FOUNDERS.map((founder) => (
                <div key={founder.name} className="space-y-3">
                  <div className="overflow-hidden rounded-[2rem] bg-sage-mist">
                    <img
                      src={founder.image}
                      alt={founder.imageAlt}
                      className="aspect-[3/3.4] w-full object-cover object-top"
                    />
                  </div>
                  <h3 className="font-serif text-xl font-normal text-forest">{founder.name}</h3>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-botanical">
                    {founder.role}
                  </p>
                  <p className="text-sm leading-relaxed text-forest/78">
                    {founder.experienceSummary}.
                  </p>
                </div>
              ))}
            </div>

            <Link
              to="/our-experts"
              className="mt-7 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-botanical underline underline-offset-4 hover:text-forest"
            >
              Read Founders Story &amp; Meet Our Experts
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </RevealOnScroll>

        {/* Right: Start Your Journey Call-to-Action */}
        <RevealOnScroll delayMs={100}>
          <div className="mx-auto w-full max-w-md space-y-5 rounded-[2.2rem] bg-cream-warm p-7 shadow-sm ring-1 ring-forest/5 sm:p-9 lg:ml-auto lg:mr-0">
            <h2 className="font-serif text-2xl font-normal leading-[1.15] text-forest sm:text-3xl">
              Your next chapter starts with you.
            </h2>

            <WaveRule />

            <p className="text-base leading-relaxed text-forest/80 sm:text-lg">
              The first step is a simple conversation. Tell us what matters to you.
            </p>

            <div className="pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-terracotta px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-cream shadow-sm transition-all duration-300 hover:bg-forest hover:shadow-md"
              >
                Start Your EVOLVEU Journey
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
