import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type WaveVariant = "crest" | "valley" | "sweep" | "dune" | "ripple" | "bloom";

const WAVE_PATHS: Record<WaveVariant, { primary: string; secondary: string }> = {
  crest: {
    primary:
      "M0,120 C180,30 360,185 580,115 C790,48 960,10 1160,82 C1290,128 1380,95 1440,65 L1440,220 L0,220 Z",
    secondary:
      "M0,145 C220,75 410,195 650,130 C880,68 1060,35 1270,105 C1355,133 1405,115 1440,95 L1440,220 L0,220 Z",
  },
  valley: {
    primary:
      "M0,38 C160,148 390,175 620,105 C830,42 1040,158 1260,122 C1350,107 1405,82 1440,60 L1440,220 L0,220 Z",
    secondary:
      "M0,72 C200,165 440,185 680,118 C890,60 1100,170 1310,132 C1375,120 1415,100 1440,84 L1440,220 L0,220 Z",
  },
  sweep: {
    primary:
      "M0,168 C240,140 420,25 710,58 C970,88 1170,168 1440,42 L1440,220 L0,220 Z",
    secondary:
      "M0,184 C270,152 470,48 760,82 C1020,112 1210,182 1440,74 L1440,220 L0,220 Z",
  },
  dune: {
    primary:
      "M0,85 C210,15 460,155 720,135 C980,115 1190,18 1440,96 L1440,220 L0,220 Z",
    secondary:
      "M0,115 C240,48 490,175 760,152 C1020,130 1230,45 1440,122 L1440,220 L0,220 Z",
  },
  ripple: {
    primary:
      "M0,110 C150,175 310,45 510,95 C710,145 870,22 1080,88 C1240,138 1360,92 1440,55 L1440,220 L0,220 Z",
    secondary:
      "M0,135 C180,188 350,70 550,118 C750,166 910,50 1120,112 C1270,156 1375,118 1440,88 L1440,220 L0,220 Z",
  },
  bloom: {
    primary:
      "M0,45 C190,115 360,165 560,145 C770,124 910,18 1130,48 C1290,70 1380,130 1440,145 L1440,220 L0,220 Z",
    secondary:
      "M0,78 C210,138 390,182 600,160 C800,138 950,45 1170,72 C1310,90 1390,145 1440,162 L1440,220 L0,220 Z",
  },
};

interface WaveTransitionProps {
  variant?: WaveVariant;
  fillClassName?: string;
  accentFillClassName?: string;
  flip?: boolean;
  animated?: boolean;
  className?: string;
}

/**
 * Large, irregular multi-layered SVG wave transition that shapes section boundaries.
 */
export function WaveTransition({
  variant = "crest",
  fillClassName = "fill-cream",
  accentFillClassName = "fill-sage-mist/70",
  flip = false,
  animated = true,
  className,
}: WaveTransitionProps) {
  const paths = WAVE_PATHS[variant];
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none relative -mb-px w-full overflow-hidden leading-none select-none",
        flip && "rotate-180",
        className,
      )}
    >
      <svg
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        className="block h-[76px] w-full sm:h-[110px] md:h-[145px] lg:h-[175px]"
      >
        <path
          d={paths.secondary}
          className={cn(accentFillClassName, animated && "animate-wave-reverse")}
          style={{ transformOrigin: "center" }}
        />
        <path
          d={paths.primary}
          className={cn(fillClassName, animated && "animate-wave-slow")}
          style={{ transformOrigin: "center" }}
        />
      </svg>
    </div>
  );
}

export type OrganicMaskVariant =
  | "pebble"
  | "leaf-sweep"
  | "wave-arch"
  | "petal"
  | "river-stone"
  | "horizon-wave";

const MASK_PATHS: Record<OrganicMaskVariant, string> = {
  pebble:
    "M0.52,0.03 C0.79,0.01 0.98,0.18 0.99,0.46 C1.0,0.75 0.83,0.97 0.54,0.99 C0.26,1.0 0.03,0.82 0.01,0.53 C-0.01,0.23 0.23,0.05 0.52,0.03 Z",
  "leaf-sweep":
    "M0.08,0.14 C0.29,0.01 0.66,-0.02 0.87,0.12 C1.02,0.23 1.01,0.58 0.91,0.81 C0.80,1.02 0.43,1.01 0.20,0.92 C-0.01,0.82 -0.05,0.28 0.08,0.14 Z",
  "wave-arch":
    "M0.03,0.42 C0.05,0.14 0.27,0.01 0.52,0.02 C0.79,0.03 0.97,0.18 0.98,0.45 C0.99,0.68 0.97,0.88 0.85,0.95 C0.69,1.03 0.44,0.93 0.23,0.97 C0.07,1.0 0.01,0.74 0.03,0.42 Z",
  petal:
    "M0.48,0.02 C0.75,0.04 0.96,0.22 0.98,0.49 C1.0,0.77 0.77,0.96 0.49,0.98 C0.22,1.0 0.05,0.82 0.02,0.55 C-0.01,0.28 0.21,0.0 0.48,0.02 Z",
  "river-stone":
    "M0.16,0.06 C0.42,-0.02 0.78,0.04 0.92,0.24 C1.05,0.43 0.98,0.78 0.79,0.92 C0.59,1.05 0.21,0.99 0.07,0.79 C-0.06,0.59 -0.02,0.14 0.16,0.06 Z",
  "horizon-wave":
    "M0.02,0.22 C0.18,0.04 0.45,0.08 0.68,0.03 C0.89,-0.01 0.99,0.16 0.99,0.46 C0.99,0.76 0.86,0.98 0.59,0.98 C0.34,0.99 0.14,0.92 0.04,0.74 C-0.02,0.62 -0.03,0.34 0.02,0.22 Z",
};

interface OrganicImageFrameProps {
  src: string;
  alt: string;
  variant?: OrganicMaskVariant;
  backdropClassName?: string;
  className?: string;
  imgClassName?: string;
  aspectClassName?: string;
  priority?: boolean;
}

/**
 * Displays photography inside an irregular, organic SVG clipPath mask with a layered organic backdrop.
 */
export function OrganicImageFrame({
  src,
  alt,
  variant = "pebble",
  backdropClassName = "bg-pistachio/70",
  className,
  imgClassName,
  aspectClassName = "aspect-[4/4.3]",
  priority = false,
}: OrganicImageFrameProps) {
  const rawId = useId();
  const clipId = `organic-clip-${rawId.replace(/:/g, "")}`;
  const path = MASK_PATHS[variant];

  return (
    <div className={cn("group relative", className)}>
      {/* Offset organic colored backdrop peeking behind the image */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute -inset-3 translate-x-2 translate-y-3 transition-transform duration-700 ease-out group-hover:translate-x-3 group-hover:translate-y-4 animate-morph-organic",
          backdropClassName,
        )}
      />

      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d={path} />
          </clipPath>
        </defs>
      </svg>

      <div
        className={cn("relative w-full overflow-hidden shadow-sm", aspectClassName)}
        style={{ clipPath: `url(#${clipId})` }}
      >
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          className={cn(
            "h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]",
            imgClassName,
          )}
        />
      </div>
    </div>
  );
}

interface BotanicalAccentProps {
  variant?: "sprig" | "leaf-pair" | "vine" | "blossom";
  className?: string;
}

/**
 * Subtle hand-drawn botanical line illustrations integrated into waves and section corners.
 */
export function BotanicalAccent({ variant = "sprig", className }: BotanicalAccentProps) {
  if (variant === "leaf-pair") {
    return (
      <svg
        viewBox="0 0 120 80"
        fill="none"
        aria-hidden="true"
        className={cn("pointer-events-none text-botanical/45", className)}
      >
        <path
          d="M12 68C32 45 58 28 106 16"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M42 46C34 26 44 10 64 12C68 30 56 44 42 46Z"
          fill="currentColor"
          fillOpacity="0.18"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path
          d="M68 31C72 49 86 58 102 52C98 34 84 26 68 31Z"
          fill="currentColor"
          fillOpacity="0.22"
          stroke="currentColor"
          strokeWidth="1.4"
        />
      </svg>
    );
  }

  if (variant === "vine") {
    return (
      <svg
        viewBox="0 0 160 180"
        fill="none"
        aria-hidden="true"
        className={cn("pointer-events-none text-forest/25", className)}
      >
        <path
          d="M22 170C36 125 65 95 82 62C96 35 112 18 140 10"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M52 118C32 108 22 90 32 76C48 80 56 98 52 118Z"
          fill="currentColor"
          fillOpacity="0.14"
          stroke="currentColor"
          strokeWidth="1.3"
        />
        <path
          d="M78 74C98 76 114 66 116 48C98 44 84 56 78 74Z"
          fill="currentColor"
          fillOpacity="0.16"
          stroke="currentColor"
          strokeWidth="1.3"
        />
        <path
          d="M104 34C92 20 96 6 112 6C122 18 118 30 104 34Z"
          fill="currentColor"
          fillOpacity="0.18"
          stroke="currentColor"
          strokeWidth="1.3"
        />
      </svg>
    );
  }

  if (variant === "blossom") {
    return (
      <svg
        viewBox="0 0 100 100"
        fill="none"
        aria-hidden="true"
        className={cn("pointer-events-none text-pistachio-leaf/55", className)}
      >
        <circle cx="50" cy="50" r="6" fill="currentColor" fillOpacity="0.45" />
        <path
          d="M50 14C58 26 58 38 50 44C42 38 42 26 50 14Z"
          fill="currentColor"
          fillOpacity="0.2"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M86 50C74 58 62 58 56 50C62 42 74 42 86 50Z"
          fill="currentColor"
          fillOpacity="0.2"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M50 86C42 74 42 62 50 56C58 62 58 74 50 86Z"
          fill="currentColor"
          fillOpacity="0.2"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M14 50C26 42 38 42 44 50C38 58 26 58 14 50Z"
          fill="currentColor"
          fillOpacity="0.2"
          stroke="currentColor"
          strokeWidth="1.2"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 140 160"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none text-botanical/40", className)}
    >
      <path
        d="M70 148C68 106 72 64 88 18"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M70 108C46 102 34 86 40 70C58 74 68 90 70 108Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <path
        d="M74 78C96 74 110 58 106 42C88 44 76 60 74 78Z"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <path
        d="M80 46C62 40 54 26 62 12C76 18 82 32 80 46Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.3"
      />
    </svg>
  );
}

interface RevealOnScrollProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Gentle fade-in and slide-up reveal when entering the viewport.
 */
export function RevealOnScroll({ children, className, delayMs = 0 }: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={cn(
        "transition-all duration-700 ease-out will-change-transform",
        visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
        className,
      )}
    >
      {children}
    </div>
  );
}
