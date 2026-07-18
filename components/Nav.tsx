import { CTAButton } from "./CTAButton";

export function Nav() {
  return (
    <header className="nav">
      <div className="nav-inner container">
        <a href="#top" className="wordmark" aria-label="6amarj home">
          6amarj
        </a>
        <nav className="nav-right">
          <a href="#beats" className="nav-link">
            Beats
          </a>
          <span className="nav-time mono-label" aria-hidden>
            06:00 AM
          </span>
          <CTAButton variant="ghost" className="nav-cta">
            Book a call
          </CTAButton>
        </nav>
      </div>
    </header>
  );
}
