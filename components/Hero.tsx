import { CTAButton } from "./CTAButton";
import { GENRES } from "@/lib/data";

export function Hero() {
  const genres = GENRES.filter((g) => g !== "Other");
  return (
    <section className="hero" id="top">
      <div className="hero-glow" aria-hidden />
      <div className="container hero-inner">
        <p className="eyebrow">
          <span className="mono-label">23:47</span>
          <span className="eyebrow-dot" aria-hidden />
          the session that becomes your record
        </p>

        <h1 className="hero-title">
          <span className="hero-line line-1">Custom music production</span>
          <span className="hero-line line-2">for artists ready to</span>
          <span className="hero-line line-3">
            <span className="grad-word">level up</span>.
          </span>
        </h1>

        <p className="hero-sub line-4">
          From custom beats and songwriting to full EP production, mixing, and
          release strategy — built one artist at a time.
        </p>

        <div className="hero-actions line-5">
          <CTAButton variant="primary" />
          <a className="hero-hear" href="#work">
            ↓ Hear the work
          </a>
          <a className="hero-hear" href="#beats">
            Browse beats →
          </a>
        </div>
      </div>

      <div className="genre-strip line-6" aria-hidden>
        <div className="genre-track">
          {[...genres, ...genres].map((g, i) => (
            <span className="genre-item" key={i}>
              {g}
              <span className="genre-sep">✳</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
