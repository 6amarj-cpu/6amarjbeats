import { Reveal } from "./Reveal";

// Self-serve path: ready-made beats for sale (BeatStars), for visitors not
// ready to book a custom session. Placed after the primary CTA on purpose.
export function BeatStore() {
  return (
    <section className="section beatstore" id="beats">
      <div className="container">
        <Reveal>
          <p className="eyebrow">
            <span className="mono-label">24/7</span>
            <span className="eyebrow-dot" aria-hidden />
            the beat store
          </p>
          <h2 className="section-title">
            Or grab a beat <span className="grad-word">right now.</span>
          </h2>
          <p className="section-lead">
            Not every record needs a full session. Browse ready-made beats —
            lease or exclusive, instant download, no call required.
          </p>
        </Reveal>

        <Reveal className="beatstore-frame">
          <div className="beatstore-bar" aria-hidden>
            <span className="beatstore-dot" />
            <span className="mono-label">beatstars · 6amarj</span>
          </div>
          <iframe
            className="beatstore-iframe"
            src="https://player.beatstars.com/?storeId=125473"
            title="6amarj beat store on BeatStars"
            loading="lazy"
            allow="encrypted-media; clipboard-write"
          />
        </Reveal>
      </div>
    </section>
  );
}
