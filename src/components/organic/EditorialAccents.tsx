import { cn } from "@/lib/utils";

export function StarburstGraphic({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M60 2 L69 36 L101 19 L84 51 L118 60 L84 69 L101 101 L69 84 L60 118 L51 84 L19 101 L36 69 L2 60 L36 51 L19 19 L51 36 Z" />
    </svg>
  );
}

export function SixPetalFlower({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
      <g className="fill-pistachio-leaf">
        <circle cx="40" cy="18" r="12" />
        <circle cx="59" cy="29" r="12" />
        <circle cx="59" cy="51" r="12" />
        <circle cx="40" cy="62" r="12" />
        <circle cx="21" cy="51" r="12" />
        <circle cx="21" cy="29" r="12" />
      </g>
      <circle cx="40" cy="40" r="8" className="fill-cream" />
    </svg>
  );
}

export function WaveRule({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 260 20"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-48 text-terracotta", className)}
    >
      <path
        d="M2,10 C18,2 34,18 50,10 C66,2 82,18 98,10 C114,2 130,18 146,10 C162,2 178,18 194,10 C210,2 226,18 242,10"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SquiggleMotif({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 96 18"
      fill="none"
      aria-hidden="true"
      className={cn("h-4 w-20 text-terracotta", className)}
    >
      <path
        d="M3,14 L15,4 L27,14 L39,4 L51,14 L63,4 L75,14 L87,4"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ScallopTransition({
  topFillClassName = "fill-sage",
  bottomBgClassName = "bg-cream",
}: {
  topFillClassName?: string;
  bottomBgClassName?: string;
}) {
  return (
    <div aria-hidden="true" className={cn("w-full overflow-hidden leading-none", bottomBgClassName)}>
      <svg viewBox="0 0 1440 72" preserveAspectRatio="none" className="block h-12 w-full sm:h-16">
        <path
          d="M0,0 L1440,0 L1440,12 Q1395,72 1350,12 Q1305,72 1260,12 Q1215,72 1170,12 Q1125,72 1080,12 Q1035,72 990,12 Q945,72 900,12 Q855,72 810,12 Q765,72 720,12 Q675,72 630,12 Q585,72 540,12 Q495,72 450,12 Q405,72 360,12 Q315,72 270,12 Q225,72 180,12 Q135,72 90,12 Q45,72 0,12 Z"
          className={topFillClassName}
        />
      </svg>
    </div>
  );
}
