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
function NeuralWebCanvas() {
  const canvas = useRef(null);
  useEffect(() => {
    const element = canvas.current;
    const section = element?.parentElement;
    if (!element || !section) return undefined;
    const context = element.getContext("2d");
    if (!context) return undefined;
    const pointer = { active: false, clientX: 0, clientY: 0 };
    let nodes = [];
    let width = 0;
    let height = 0;
    let frame = 0;

    function createNodes() {
      const count = Math.round(Math.max(30, Math.min(58, (width * height) / 24000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.055,
        vy: (Math.random() - 0.5) * 0.04,
        radius: 1.2 + Math.random() * 1,
        orange: Math.random() < 0.24,
      }));
    }

    function resize() {
      const bounds = section.getBoundingClientRect();
      width = Math.max(1, bounds.width);
      height = Math.max(1, bounds.height);
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      element.width = Math.round(width * ratio);
      element.height = Math.round(height * ratio);
      element.style.width = `${width}px`;
      element.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      createNodes();
    }

    function updatePointer(event) {
      pointer.active = true;
      pointer.clientX = event.clientX;
      pointer.clientY = event.clientY;
    }
    function clearPointer() {
      pointer.active = false;
    }

    function draw() {
      context.clearRect(0, 0, width, height);
      for (const node of nodes) {
        node.x += node.vx;
        node.y += node.vy;
        if (node.x < -24 || node.x > width + 24) node.vx *= -1;
        if (node.y < -24 || node.y > height + 24) node.vy *= -1;
      }

      const connectionDistance = Math.min(168, Math.max(118, width * 0.13));
      context.lineWidth = 0.7;
      for (let index = 0; index < nodes.length; index += 1) {
        for (let otherIndex = index + 1; otherIndex < nodes.length; otherIndex += 1) {
          const first = nodes[index];
          const second = nodes[otherIndex];
          const distance = Math.hypot(first.x - second.x, first.y - second.y);
          if (distance > connectionDistance) continue;
          const alpha = (1 - distance / connectionDistance) * 0.11;
          context.strokeStyle = (first.orange || second.orange)
            ? `rgba(255, 145, 104, ${alpha})`
            : `rgba(255, 255, 255, ${alpha})`;
          context.beginPath();
          context.moveTo(first.x, first.y);
          context.lineTo(second.x, second.y);
          context.stroke();
        }
      }

      if (pointer.active) {
        const bounds = section.getBoundingClientRect();
        const cursorX = pointer.clientX - bounds.left;
        const cursorY = pointer.clientY - bounds.top;
        const cursorDistance = 176;
        for (const node of nodes) {
          const distance = Math.hypot(node.x - cursorX, node.y - cursorY);
          if (distance > cursorDistance) continue;
          const alpha = (1 - distance / cursorDistance) * 0.28;
          context.strokeStyle = `rgba(255, 85, 26, ${alpha})`;
          context.beginPath();
          context.moveTo(node.x, node.y);
          context.lineTo(cursorX, cursorY);
          context.stroke();
        }
      }

      for (const node of nodes) {
        context.fillStyle = node.orange ? "#ff6b35" : "#ff9168";
        context.shadowColor = "rgba(255, 107, 53, 0.34)";
        context.shadowBlur = 8;
        context.beginPath();
        context.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        context.fill();
      }
      context.shadowBlur = 0;
      frame = window.requestAnimationFrame(draw);
    }

    const observer = new ResizeObserver(resize);
    observer.observe(section);
    section.addEventListener("pointermove", updatePointer);
    section.addEventListener("pointerleave", clearPointer);
    resize();
    frame = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      section.removeEventListener("pointermove", updatePointer);
      section.removeEventListener("pointerleave", clearPointer);
    };
  }, []);
  return <canvas ref={canvas} className="pre-footer-neural-web" aria-hidden="true" />;
}
export function ConsultationCta() {
  return (
    <section className="pre-footer-cta" aria-label="Consultation call to action">
      <NeuralWebCanvas />
      <div className="studio-width">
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
