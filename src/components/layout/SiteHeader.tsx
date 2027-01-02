import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { NAV_ITEMS } from "@/data/evolveu-content";
import { cn } from "@/lib/utils";

interface HeaderNavItem {
  label: string;
  to: string;
  children?: { label: string; to: string }[];
}

const HEADER_NAV_ITEMS: HeaderNavItem[] = [
  { label: "Home", to: "/" },
  {
    label: "About",
    to: "/about",
    children: [
      { label: "About EVOLVEU", to: "/about" },
      { label: "Why EVOLVEU", to: "/why-evolveu" },
      { label: "Our Approach", to: "/our-approach" },
      { label: "Our Experts", to: "/our-experts" },
    ],
  },
  { label: "Who We Support", to: "/who-we-support" },
  { label: "Areas of Care", to: "/areas-of-care" },
  { label: "Programmes", to: "/programmes" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "pointer-events-none fixed inset-x-0 top-0 z-50 px-[1.4cm] transition-all duration-500 ease-out",
        scrolled ? "pt-3 sm:pt-4" : "pt-5 sm:pt-6",
      )}
    >
      <div className="mx-auto flex w-full max-w-[1600px] items-center justify-between gap-4">
        {/* 1. Left Floating Logo Pill */}
        <Link
          to="/"
          aria-label="EVOLVEU Home"
          className={cn(
            "pointer-events-auto group flex items-center rounded-full px-4 py-1.5 transition-all duration-500 focus:outline-none sm:px-5 sm:py-2",
            scrolled
              ? "bg-cream/96 shadow-[0_12px_32px_-10px_rgba(26,91,99,0.28)] ring-1 ring-forest/10 backdrop-blur-md"
              : "bg-cream/95 shadow-sm",
          )}
        >
          <img
            src="/images/evolveu-logo.png"
            alt="EVOLVEU"
            className="h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02] sm:h-11"
          />
        </Link>

        {/* 2. Center Nav: Separated at Top -> Zooms into Floating Pill Bar on Scroll (Nixtio-style) */}
        <nav
          aria-label="Primary navigation"
          className={cn(
            "pointer-events-auto hidden items-center rounded-full transition-all duration-500 ease-out lg:flex",
            scrolled
              ? "scale-[0.97] gap-1 bg-cream/96 px-3 py-1.5 shadow-[0_12px_32px_-10px_rgba(26,91,99,0.28)] ring-1 ring-forest/10 backdrop-blur-md"
              : "scale-100 gap-7 bg-transparent px-2 py-1.5 xl:gap-10",
          )}
        >
          {HEADER_NAV_ITEMS.map((item) => {
            const isChildActive = item.children?.some((c) => pathname.startsWith(c.to)) ?? false;
            const isActive =
              item.to === "/" ? pathname === "/" : pathname.startsWith(item.to) || isChildActive;

            const linkClasses = cn(
              "inline-flex items-center gap-1.5 rounded-full text-sm font-medium tracking-wide transition-all duration-500 ease-out",
              scrolled
                ? cn(
                    "px-4 py-2",
                    isActive
                      ? "bg-peach/85 text-forest"
                      : "text-forest/85 hover:bg-sage-mist/80 hover:text-forest",
                  )
                : cn(
                    "px-2 py-2",
                    isActive
                      ? "text-cream underline decoration-cream/60 underline-offset-8"
                      : "text-cream/90 hover:text-cream",
                  ),
            );

            if (item.children) {
              return (
                <div key={item.to} className="group relative">
                  <Link to={item.to} className={linkClasses}>
                    {item.label}
                    <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180" />
                  </Link>
                  <div className="invisible absolute left-0 top-full pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                    <div className="w-52 rounded-3xl border border-forest/10 bg-cream p-2.5 shadow-xl">
                      {item.children.map((child) => (
                        <Link
                          key={child.to}
                          to={child.to}
                          className={cn(
                            "block rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors",
                            pathname.startsWith(child.to)
                              ? "bg-peach/75 text-forest"
                              : "text-forest/80 hover:bg-sage-mist/70 hover:text-forest",
                          )}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <Link key={item.to} to={item.to} className={linkClasses}>
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* 3. Right Floating CTA Pill + Mobile Toggle */}
        <div className="pointer-events-auto flex items-center gap-3">
          <Link
            to="/contact"
            className={cn(
              "hidden rounded-full px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] transition-all duration-500 sm:inline-flex",
              scrolled
                ? "bg-dark-teal text-white shadow-[0_12px_32px_-10px_rgba(36,75,72,0.28)] hover:bg-forest"
                : "bg-cream text-forest shadow-sm hover:bg-sage",
            )}
          >
            Book An Appointment
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-cream/96 text-forest shadow-md ring-1 ring-forest/10 transition-colors hover:bg-peach lg:hidden"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="pointer-events-auto mx-auto mt-3 w-full max-w-[1600px] rounded-3xl border border-forest/10 bg-cream/98 p-5 shadow-xl backdrop-blur-md lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={cn(
                    "rounded-2xl px-4 py-3 text-base font-medium transition-colors",
                    isActive
                      ? "bg-peach/75 text-forest"
                      : "text-forest/85 hover:bg-sage-mist/70",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              to="/contact"
              className="mt-3 inline-flex items-center justify-center rounded-full bg-dark-teal px-6 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-white transition-colors hover:bg-forest"
            >
              Book An Appointment
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
