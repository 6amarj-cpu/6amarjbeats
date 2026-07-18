import { CTAButton } from "./CTAButton";
import { Reveal } from "./Reveal";

export function FinalCTA() {
  return (
    <section className="section final" id="book">
      <div className="dawn-glow" aria-hidden />
      <div className="container final-inner">
        <Reveal>
          <p className="eyebrow eyebrow--center">
            <span className="mono-label ember">06:00</span>
            <span className="eyebrow-dot" aria-hidden />
            first light
          </p>
          <h2 className="final-title">
            Your next release should
            <br />
            <span className="grad-word">sound like it means it.</span>
          </h2>
          <p className="final-sub">
            One free call. Thirty minutes. We talk about what you&apos;re making
            and how to get it there. No pressure, no pitch deck.
          </p>
          <CTAButton variant="primary" className="final-cta" />
          <p className="final-fine mono-label">free · 30 min · no commitment</p>
        </Reveal>
      </div>
    </section>
  );
}
