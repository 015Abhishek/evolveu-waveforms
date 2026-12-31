import { createFileRoute } from "@tanstack/react-router";
import { StartJourneyForm } from "@/components/forms/StartJourneyForm";
import { PageShell } from "@/components/layout/PageShell";
import { SquiggleMotif, WaveRule } from "@/components/organic/EditorialAccents";
import { RevealOnScroll } from "@/components/organic/OrganicShapes";
import { PageHeroWave } from "@/components/organic/PageHeroWave";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact / Start Your Journey — EVOLVEU" },
      {
        name: "description",
        content:
          "Your next chapter starts with you. Tell us a little about yourself and what you are looking for.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <PageShell>
      <PageHeroWave
        eyebrow="Start Your Journey"
        title="Your next chapter starts with you."
        subtitle="The first step is a simple conversation. Tell us what matters to you."
        waveVariant="crest"
        nextFillClassName="fill-cream"
      />

      <section className="relative overflow-hidden bg-cream py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-[1.4cm]">
          <RevealOnScroll>
            <div className="rounded-[2.6rem] bg-cream-warm/80 p-8 shadow-sm sm:p-12">
              <SquiggleMotif className="mb-3" />
              <p className="font-serif text-2xl font-medium text-forest">
                Tell us a little about yourself and what you are looking for. We will help you
                understand the next appropriate step.
              </p>
              <WaveRule className="mb-8 mt-3" />

              <StartJourneyForm />
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </PageShell>
  );
}
