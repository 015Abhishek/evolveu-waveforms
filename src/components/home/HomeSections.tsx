import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { ApproachWindingRoad } from "@/components/organic/ApproachWindingRoad";
import { RevealOnScroll } from "@/components/organic/OrganicShapes";
import { FOUNDERS } from "@/data/evolveu-content";
import { cn } from "@/lib/utils";

const MARQUEE_TEXT =
  "UNDERSTAND \u2022 ASSESS \u2022 PERSONALISE \u2022 IMPLEMENT \u2022 MONITOR & EVOLVE \u2022 ";

export function HomeApproachAndProgrammesSection() {
  return (
    <section className="relative overflow-hidden bg-cream pb-12 sm:pb-16">
      {/* Pastel Pistachio Marquee Ticker Bar (Nutri-style) */}
      <div className="overflow-hidden bg-pistachio py-3.5 text-forest">
        <div className="flex w-max animate-marquee whitespace-nowrap text-sm font-semibold uppercase tracking-[0.2em]">
          <span>{MARQUEE_TEXT.repeat(4)}</span>
          <span>{MARQUEE_TEXT.repeat(4)}</span>
        </div>
      </div>

      <div className="pt-20 sm:pt-28">
        <ApproachWindingRoad />
      </div>
    </section>
  );
}

export function HomeFoundersAndConnectSection() {
  return (
    <section className="relative overflow-hidden bg-cream py-20 sm:py-28">
      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-[1.4cm]">
        <RevealOnScroll>
          <div className="mx-auto max-w-5xl text-center">
            <p className="font-hand text-4xl text-terracotta sm:text-5xl">Meet the founders</p>
            <h2 className="mt-1 font-serif text-3xl font-normal text-forest sm:text-4xl">
              Two journeys. A shared belief.
            </h2>
          </div>
        </RevealOnScroll>

        <div className="mx-auto mt-16 grid max-w-5xl gap-16 md:grid-cols-2 md:gap-20">
          {FOUNDERS.map((founder, idx) => (
            <RevealOnScroll key={founder.name} delayMs={idx * 120}>
              <div className="group relative flex flex-col items-center">
                {/* Editorial Layered Portrait Composition */}
                <div className="relative w-full max-w-[300px] sm:max-w-[320px]">
                  {/* Floating Cursive Name & Role Badge */}
                  <div
                    className={cn(
                      "relative z-20 mb-3 text-left sm:absolute sm:top-6 sm:mb-0 sm:max-w-[175px]",
                      idx === 0 ? "sm:-left-16" : "sm:-right-16 sm:text-right",
                    )}
                  >
                    <p className="font-hand text-3xl leading-none text-forest sm:text-4xl">
                      {founder.name}
                    </p>
                    <p className="mt-1.5 text-xs italic leading-snug text-terracotta">
                      Co-Founder, EVOLVEU
                    </p>
                  </div>

                  {/* Portrait Photo (transparent cutout over backdrop) */}
                  <div className="relative z-10 mx-auto w-[86%] overflow-hidden">
                    <img
                      src={founder.image}
                      alt={founder.imageAlt}
                      className="aspect-[3/3.5] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                </div>

                {/* Short Clean Editorial Bio */}
                <p className="mt-5 max-w-sm text-center text-sm leading-relaxed text-slate sm:text-base">
                  {founder.experienceSummary}.
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link
            to="/our-experts"
            className="inline-flex items-center gap-2 rounded-full bg-dark-teal px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-all duration-300 hover:bg-forest hover:shadow-md"
          >
            Read Founders Story &amp; Meet Our Experts
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
