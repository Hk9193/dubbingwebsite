import { useEffect, useRef, useState } from "react";
import logo from "./assets/digikore-studios-logo.webp";
import { CONSULTATION, DUBBING, PRODUCTION } from "./siteLinks";
import "./chrome.css";
export function Direction({ diagonal = false }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="direction-icon">
      <path d={diagonal ? "M5 19 19 5M7 5h12v12" : "M4 12h15m-6-6 6 6-6 6"} />
    </svg>
  );
}
const services = [
  { href: PRODUCTION, name: "AI Content Production" },
  { href: DUBBING, name: "Lip Sync Dubbing & Localization" },
];
function Wordmark({ href }) {
  return (
    <a className="studio-wordmark" href={href} aria-label="Digikore Studios, top of this page">
      <img src={logo} alt="Digikore Studios Ltd" width="987" height="379" />
    </a>
  );
}
export function SiteHeader({ production }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const header = useRef(null);
  const toggle = useRef(null);
  const servicesToggle = useRef(null);
  const serviceGroup = useRef(null);
  const root = production ? PRODUCTION : DUBBING;
  function closeMenus() {
    setMenuOpen(false);
    setServicesOpen(false);
  }
  useEffect(() => {
    const media = window.matchMedia("(max-width: 820px)");
    media.addEventListener("change", closeMenus);
    window.addEventListener("hashchange", closeMenus);
    return () => {
      media.removeEventListener("change", closeMenus);
      window.removeEventListener("hashchange", closeMenus);
    };
  }, []);
  useEffect(() => {
    if (!menuOpen && !servicesOpen) return;
    const outside = (event) => {
      if (!header.current?.contains(event.target)) closeMenus();
      else if (!serviceGroup.current?.contains(event.target)) setServicesOpen(false);
    };
    const escape = (event) => {
      if (event.key !== "Escape") return;
      if (servicesOpen) {
        setServicesOpen(false);
        servicesToggle.current?.focus();
      } else {
        closeMenus();
        toggle.current?.focus();
      }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [menuOpen, servicesOpen]);
  return (
    <header
      className="studio-header"
      ref={header}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeMenus();
      }}
      onClick={(event) => {
        if (event.target.closest("a")) closeMenus();
      }}
    >
      <div className="studio-header-inner studio-width">
        <Wordmark href={root} />
        <button
          className="studio-menu-toggle"
          type="button"
          ref={toggle}
          aria-expanded={menuOpen}
          aria-controls="studio-navigation"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => {
            setMenuOpen(!menuOpen);
            setServicesOpen(false);
          }}
        >
          <span />
          <span />
        </button>
        <nav
          id="studio-navigation"
          className={"studio-nav" + (menuOpen ? " is-open" : "")}
          aria-label="Main navigation"
        >
          <a href="https://digikoreai.com/about-us.html">About</a>
          <div
            className="studio-services"
            ref={serviceGroup}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setServicesOpen(false);
            }}
          >
            <button
              ref={servicesToggle}
              type="button"
              aria-expanded={servicesOpen}
              aria-controls="service-options"
              onClick={() => setServicesOpen(!servicesOpen)}
            >
              Services
            </button>
            <div className="studio-options" id="service-options" hidden={!servicesOpen}>
              {services.map((service) => (
                <a
                  key={service.href}
                  href={service.href}
                  aria-current={service.href === root ? "page" : undefined}
                >
                  {service.name}
                </a>
              ))}
            </div>
          </div>
          <a href={root + (production ? "/work" : "/examples")}>Work</a>
          <a href={root + "/contact"}>Contact</a>
          <a className="studio-book" href={CONSULTATION} target="_blank" rel="noopener noreferrer">
            Book a consultation <Direction />
          </a>
        </nav>
      </div>
    </header>
  );
}
export function SiteFooter({ production }) {
  const root = production ? PRODUCTION : DUBBING;
  return (
    <footer className="studio-footer" id={production ? "contact" : undefined}>
      <div className="studio-width">
        <div className="credits-intro">
          <div>
            <p className="studio-label">Project enquiries</p>
            <h2>
              Let’s make <em>{production ? "a film." : "it travel."}</em>
            </h2>
          </div>
          <a
            className="credits-brief"
            href={CONSULTATION}
            target="_blank"
            rel="noopener noreferrer"
          >
            Book a consultation <Direction diagonal />
          </a>
        </div>
        <div className="credits-grid">
          <div className="credits-brand">
            <Wordmark href={root} />
            <a href="mailto:info@digikore.com">info@digikore.com</a>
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
            <a href="https://digikoreai.com/about-us.html">About Digikore</a>
            <a href="https://digikoreai.com/blog/index.html">Blog</a>
          </div>
          <div>
            <h3 className="studio-label">Pune, India</h3>
            <address>
              Lalwani Triumph, Opposite Axis Bank,
              <br />
              Sakore Nagar, Viman Nagar,
              <br />
              Pune, Maharashtra 411014
            </address>
          </div>
        </div>
        <div className="credits-colophon">
          <span>© 2026 Digikore Studios Ltd. All rights reserved.</span>
          <a href={root} onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}>
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
