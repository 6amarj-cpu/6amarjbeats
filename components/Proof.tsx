import { ARTISTS } from "@/lib/data";
import { Reveal } from "./Reveal";

function embedSrc(kind: "track" | "album", id: string) {
  return `https://open.spotify.com/embed/${kind}/${id}?utm_source=generator&theme=0`;
}

export function Proof() {
  return (
    <section className="section proof" id="work">
      <div className="container">
        <Reveal>
          <p className="eyebrow">
            <span className="mono-label">03:00</span>
            <span className="eyebrow-dot" aria-hidden />
            the work
          </p>
          <h2 className="section-title">
            Press play. <span className="grad-word">That&apos;s the pitch.</span>
          </h2>
          <p className="section-lead">
            Real releases, produced for real artists. No screenshots, no logos —
            just hit play and hear it.
          </p>
        </Reveal>

        <div className="proof-grid">
          {ARTISTS.map((artist, i) => (
            <Reveal as="div" delay={i * 90} key={artist.name} className="proof-card">
              <div className="proof-head">
                <div>
                  <h3 className="proof-name">{artist.name}</h3>
                  <span className="proof-handle mono-label">{artist.handle}</span>
                </div>
                <span className="proof-tag">produced for</span>
              </div>
              <p className="proof-note">{artist.note}</p>

              <div className="proof-players">
                {artist.embeds.map((e) => (
                  <iframe
                    key={e.id}
                    className="spotify"
                    src={embedSrc(e.kind, e.id)}
                    height={152}
                    loading="lazy"
                    title={`${artist.name} — ${e.title}`}
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  />
                ))}
              </div>

              {artist.testimonial && (
                <blockquote className="proof-quote">
                  “{artist.testimonial.quote}”
                  <cite>— {artist.testimonial.source}</cite>
                </blockquote>
              )}
              {artist.stat && (
                <div className="proof-stat">
                  <span className="proof-stat-value">{artist.stat.value}</span>
                  <span className="proof-stat-label">{artist.stat.label}</span>
                </div>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
