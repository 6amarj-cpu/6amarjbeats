import { TIERS } from "@/lib/data";
import { CTAButton } from "./CTAButton";
import { Reveal } from "./Reveal";

export function Tiers() {
  return (
    <section className="section tiers" id="tiers">
      <div className="container">
        <Reveal>
          <p className="eyebrow">
            <span className="mono-label">05:00</span>
            <span className="eyebrow-dot" aria-hidden />
            the tiers
          </p>
          <h2 className="section-title">
            Four ways <span className="grad-word">in.</span>
          </h2>
          <p className="section-lead">
            From a single beat to becoming your full-time producer. Pick where
            you are — we&apos;ll figure out where you&apos;re going on the call.
          </p>
        </Reveal>

        <div className="tier-grid">
          {TIERS.map((tier, i) => (
            <Reveal
              as="div"
              delay={i * 80}
              key={tier.name}
              className={`tier-card ${tier.featured ? "tier-card--featured" : ""}`}
            >
              {tier.featured && <span className="tier-badge">Most booked</span>}
              <div className="tier-top">
                <h3 className="tier-name">{tier.name}</h3>
                <span className="tier-price mono-label">{tier.price}</span>
              </div>
              <p className="tier-tagline">{tier.tagline}</p>
              <ul className="tier-list">
                {tier.includes.map((inc) => (
                  <li key={inc}>
                    <span className="tier-tick" aria-hidden>
                      →
                    </span>
                    {inc}
                  </li>
                ))}
              </ul>
              <CTAButton variant="tier" className="tier-cta">
                {tier.price === "let's talk" ? "Let's talk" : "Start here"}
              </CTAButton>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
