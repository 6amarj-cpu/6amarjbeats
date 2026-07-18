export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="wordmark">6amarj</span>
          <span className="footer-tag mono-label">custom music production</span>
        </div>
        <div className="footer-links">
          <a href="mailto:ceo@6amarjbeats.com">ceo@6amarjbeats.com</a>
          <a href="#" aria-label="Instagram (link pending)">
            Instagram
          </a>
          <a href="#" aria-label="Spotify (link pending)">
            Spotify
          </a>
        </div>
      </div>
      <div className="container footer-base">
        <span className="mono-label">© {new Date().getFullYear()} 6amarj</span>
        <span className="mono-label">made at 6am</span>
      </div>
    </footer>
  );
}
