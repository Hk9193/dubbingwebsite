import { DialogButton } from "./SiteDialogs";
import { useEffect, useRef, useState } from "react";
import tpnGoldStar from "./assets/partners/tpn-gold-star.avif";
import logo from "./assets/digikore-studios-logo.webp";
import { ABOUT, HOME, DUBBING, PRODUCTION } from "./siteLinks";
import "./chrome.css";
export function Direction({ diagonal = false }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="direction-icon">
      <path d={diagonal ? "M5 19 19 5M7 5h12v12" : "M4 12h15m-6-6 6 6-6 6"} />
    </svg>
  );
}
const services = [
  { href: DUBBING, name: "Lip Sync Dubbing & Localization" },
  { href: PRODUCTION, name: "AI Content Production" },
];
function Wordmark() {
  return (
    <a className="studio-wordmark" href={HOME} aria-label="Digikore Studios home">
      <img src={logo} alt="Digikore Studios Ltd" width="987" height="379" />
    </a>
  );
}
export function SiteHeader({ page }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const header = useRef(null);
  const toggle = useRef(null);
  function closeMenus() {
    setMenuOpen(false);
  }
  useEffect(() => {
    const media = window.matchMedia("(max-width: 1020px)");
    media.addEventListener("change", closeMenus);
    window.addEventListener("hashchange", closeMenus);
    return () => {
      media.removeEventListener("change", closeMenus);
      window.removeEventListener("hashchange", closeMenus);
    };
  }, []);
  useEffect(() => {
    if (!menuOpen) return;
    const outside = (event) => {
      if (!header.current?.contains(event.target)) closeMenus();
    };
    const escape = (event) => {
      if (event.key !== "Escape") return;
      closeMenus();
      toggle.current?.focus();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [menuOpen]);
  return (
    <header
      className="studio-header"
      ref={header}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeMenus();
      }}
      onClick={(event) => {
        if (event.target.closest("a, .studio-book")) closeMenus();
      }}
    >
      <div className="studio-header-inner studio-width">
        <Wordmark />
        <button
          className="studio-menu-toggle"
          type="button"
          ref={toggle}
          aria-expanded={menuOpen}
          aria-controls="studio-navigation"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>
        <nav
          id="studio-navigation"
          className={"studio-nav" + (menuOpen ? " is-open" : "")}
          aria-label="Main navigation"
        >
          {[{ href: HOME, name: "Home" }, ...services, { href: ABOUT, name: "About Us" }].map(link => (
            <a key={link.href} href={link.href} aria-current={link.href === page ? "page" : undefined}>{link.name}</a>
          ))}
          <DialogButton className="studio-book">
            Book a consultation <Direction />
          </DialogButton>
        </nav>
      </div>
    </header>
  );
}
export function ConsultationCta() {
  return (
    <section
  className="pre-footer-cta relative overflow-hidden bg-black"
  aria-label="Consultation call to action"
>
  {/* Subtle Grid Background with Radial Edge Fade */}
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_65%_65%_at_50%_50%,#000_40%,transparent_100%)]"
  />

  {/* Soft Warm-Orange Center Glow */}
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,85,26,0.14)_0%,transparent_60%)]"
  />

  <div className="studio-width relative z-10">
    <p>Ready to bring your next story to global audiences?</p>
    <DialogButton className="button-primary">
      BOOK A CONSULTATION <Direction />
    </DialogButton>
  </div>
</section>
  );
}
function DubbingFooterArt() {
  const tracks = [
    "SPEAK · VOICE · DUB · LOCALIZE · SYNC",
    "VOICE · DIGIKORE · STORY · PERFORM",
    "LOCALIZE · PERFORM · DIGIKORE · SPEAK",
    "DIGIKORE · STORY · VOICE · DUB · AI",
    "AI · LOCALIZE · SYNC · PERFORM · STORY",
    "VOICE · STORY · DIGIKORE · SPEAK · SYNC",
    "DIGIKORE · DUB · LOCALIZE · VOICE · SYNC",
  ];
  return (
    <div className="footer-art">
      <div className="footer-art-tracks" aria-hidden="true">
        {tracks.map(track => <span key={track}>{track} · {track}</span>)}
      </div>
      <div className="footer-art-title">
        <p className="studio-label">SPEAK TO THE WORLD</p>
        <h2>Every word.<em>Perfectly in sync.</em></h2>
      </div>
    </div>
  );
}

export function SiteFooter({ page }) {
  const root = page;
  return (
    <footer className={page === DUBBING ? "studio-footer dubbing-footer" : "studio-footer"} id={page !== DUBBING ? "contact" : undefined}>
      <div className="studio-width">
        <div className={page === DUBBING ? "dubbing-footer-intro" : "credits-intro"}>
          {page === DUBBING ? <DubbingFooterArt /> : (
          <div>
            <p className="studio-label">Project enquiries</p>
            <h2>
              Let’s make <em>{page === PRODUCTION ? "a film." : "your next story."}</em>
            </h2>
          </div>
          )}
          <div className="credits-actions">
            <DialogButton className="credits-brief" kind="catalogue">Explore Details <Direction /></DialogButton>
            <DialogButton className="credits-brief">Book a consultation <Direction /></DialogButton>
          </div>
        </div>
        <div className="credits-grid">
          <div className="credits-brand">
            <Wordmark />
            <a href="mailto:info@digikore.com">info@digikore.com</a>
            <a href="https://digikorevfx.com/" target="_blank" rel="noopener noreferrer">digikorevfx.com</a>
          </div>
          <div className="credits-accreditation">
            <img src={tpnGoldStar} alt="TPN Trusted Partner Network – Gold Star" />
          </div>
          <div>
            <h3 className="studio-label">Services</h3>
            {services.map((service) => (
              <a href={service.href} key={service.href}>
                {service.name}
              </a>
            ))}
          </div>
          <div>
            <h3 className="studio-label">Studio</h3>
            <a href={ABOUT}>About Digikore</a>
            {/* <a href="https://digikoreai.com/blog/index.html">Blog</a> */}
          </div>
          <div>
            <h3 className="studio-label">Location</h3>
            <address>
              Lalwani Triumph, Opposite Axis Bank,
              <br />
              Sakore Nagar, Viman Nagar,
              <br />
              Pune, India 411014
            </address>
          </div>
        </div>
        <div className="credits-colophon">
          <span>© 2026 Digikore Studios Ltd. All rights reserved.</span>
          <a href={root}>
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
