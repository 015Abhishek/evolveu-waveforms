import { Link } from "@tanstack/react-router";
import { BRAND_TAGLINE, NAV_ITEMS } from "@/data/evolveu-content";

const CURRENT_YEAR = 2026;

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-sage text-forest">
      <div className="mx-auto w-full max-w-[1600px] px-[1.4cm] pb-10 pt-16">
        <div className="flex flex-col justify-between gap-12 lg:flex-row lg:items-start">
          {/* 3-Column Directory (Nutri-style) */}
          <div className="grid flex-1 grid-cols-2 gap-10 sm:grid-cols-3 lg:max-w-3xl">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-botanical">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5">
                {NAV_ITEMS.slice(0, 4).map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-xs font-semibold uppercase tracking-[0.12em] text-forest/85 transition-colors hover:text-botanical"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-botanical">
                Care &amp; Pathways
              </h3>
              <ul className="mt-4 space-y-2.5">
                {NAV_ITEMS.slice(4).map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-xs font-semibold uppercase tracking-[0.12em] text-forest/85 transition-colors hover:text-botanical"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/our-approach"
                    className="text-xs font-semibold uppercase tracking-[0.12em] text-forest/85 transition-colors hover:text-botanical"
                  >
                    Our Approach
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-botanical">
                Start Here
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-forest/80">
                Put your health back on the priority list. Begin with a conversation.
              </p>
              <Link
                to="/contact"
                className="mt-5 inline-flex items-center rounded-full bg-botanical px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-cream transition-all duration-300 hover:bg-forest"
              >
                Start Your Journey
              </Link>
            </div>
          </div>

          {/* Right Brand Logo */}
          <div className="flex flex-col items-start lg:items-end">
            <Link
              to="/"
              className="inline-flex rounded-2xl bg-cream/90 px-5 py-3 shadow-sm transition-transform hover:scale-[1.02]"
            >
              <img
                src="/images/evolveu-logo.png"
                alt="EVOLVEU"
                className="h-10 w-auto object-contain sm:h-12"
              />
            </Link>
            <p className="mt-4 max-w-xs font-serif text-lg italic leading-snug text-forest/90 lg:text-right">
              {BRAND_TAGLINE}
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-forest/15 pt-6 text-[11px] font-medium uppercase tracking-[0.14em] text-forest/70 sm:flex-row sm:items-center">
          <p>&copy; {CURRENT_YEAR} EVOLVEU — Women&apos;s Health, Wellness &amp; Longevity</p>
          <p>Every Stage, Every Woman.</p>
        </div>
      </div>
    </footer>
  );
}
