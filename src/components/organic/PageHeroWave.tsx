import { StarburstGraphic } from "./EditorialAccents";
import { WaveTransition, type WaveVariant } from "./OrganicShapes";

interface PageHeroWaveProps {
  eyebrow?: string;
  title: string;
  subtitle: string;
  handwrittenNote?: string;
  waveVariant?: WaveVariant;
  nextFillClassName?: string;
}

export function PageHeroWave({
  title,
  subtitle,
  handwrittenNote,
  waveVariant = "sweep",
  nextFillClassName = "fill-cream",
}: PageHeroWaveProps) {
  return (
    <section className="relative overflow-hidden bg-botanical pt-28 text-cream sm:pt-36">
      <StarburstGraphic className="pointer-events-none absolute right-[1.4cm] top-24 hidden h-24 w-24 animate-float-gentle text-pistachio/90 md:block" />

      <div className="relative mx-auto w-full max-w-[1600px] px-[1.4cm] pb-10 text-center sm:pb-14">
        <h1 className="mx-auto max-w-4xl font-serif text-4xl font-medium leading-[1.04] text-cream sm:text-6xl lg:text-[4.25rem]">
          {title}
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-cream/90 sm:text-lg">
          {subtitle}
        </p>

        {handwrittenNote && (
          <p className="mt-4 font-hand text-3xl text-pistachio sm:text-4xl">{handwrittenNote}</p>
        )}
      </div>

      <WaveTransition
        variant={waveVariant}
        fillClassName={nextFillClassName}
        accentFillClassName="fill-peach/80"
      />
    </section>
  );
}
