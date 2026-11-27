import { useEffect, useRef, useState } from "react";
import heroFace from "./assets/ai-face-hero.png";
import { SiteHeader, SiteFooter } from "./SiteChrome";
import demoVideo from "./assets/digikore-showcase.mp4";
import lineFaceWatermark from "./assets/line-face-watermark.png";
import localizationLineArt from "./assets/localization-line-art.jpg";
import AboutPage from "./AboutPage";
import HomePage from "./HomePage";
import ProductionPage from "./ProductionPage";
import { CONSULTATION, ABOUT, HOME, DUBBING, PRODUCTION } from "./siteLinks";
const media = import.meta.glob("./assets/dubbing/*.{mp4,webp}", { eager: true, import: "default", query: "?url" });
const dubbingAsset = (name) => media[`./assets/dubbing/${name}`];
const dubbingHero = dubbingAsset("hero.webp");
const showcaseVideos = [
  { title: "Horror", clip: "horror", language: "English → Hindi", duration: "00:38" },
  { title: "Global campaign", clip: "global-campaign", language: "English → Spanish", duration: "00:24" },
  { title: "Character dialogue", language: "English → Japanese", duration: "00:31" },
  { title: "Brand story", clip: "brand-story", language: "English → French", duration: "00:42" },
  { title: "Social series", language: "English → Bengali", duration: "00:18" },
  { title: "Documentary", clip: "documentary", language: "English → Arabic", duration: "00:47" },
];
function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M14 7l5 5-5 5" />
    </svg>
  );
}
function SoundIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M11 5 6.5 9H3v6h3.5l4.5 4V5Zm4.5 5a3 3 0 0 1 0 4m2.5-7a7 7 0 0 1 0 10" />
    </svg>
  );
}
function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m9 7 8 5-8 5V7Z" />
    </svg>
  );
}
function VideoTile({ index, title, language, clip }) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const playVideo = () => {
    setPlaying(true);
    void videoRef.current?.play().catch(() => setPlaying(false));
  };
  return (
    <article className={`showcase-tile showcase-tile-${index + 1}`}>
      <div className="showcase-media group relative overflow-hidden border border-white/15 bg-black">
        <video
          ref={videoRef}
          playsInline
          controls={playing}
          preload="none"
          poster={(clip && dubbingAsset(`${clip}.webp`)) || heroFace}
          aria-label={`${title} lip-sync dubbing showcase`}
        >
          <source src={(clip && dubbingAsset(`${clip}.mp4`)) || demoVideo} type="video/mp4" />
        </video>
        {!playing && (
          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-black/20" />
        )}
        {!playing && (
          <button
            className="showcase-play"
            type="button"
            onClick={playVideo}
            aria-label={`Play ${title}`}
          >
            <PlayIcon />
          </button>
        )}
      </div>
      <div className="showcase-info">
        <h3>{title}</h3>
        <p>
          <span /> {language}
        </p>
      </div>
    </article>
  );
}
function FeatureFilm() {
  const [muted, setMuted] = useState(true);
  return (
    <section className="feature-film" aria-label="Featured lip-sync dubbing film">
      <video autoPlay loop muted={muted} playsInline preload="metadata" poster={heroFace}>
        <source src={demoVideo} type="video/mp4" />
      </video>
      <div className="feature-film-shade" />
      <div className="feature-film-copy">
        <p className="eyebrow">WATCH THE PERFORMANCE</p>
        <h2>
          One scene.
          <br />
          <em>Every language.</em>
        </h2>
      </div>
      <button
        className="feature-film-sound"
        type="button"
        onClick={() => setMuted((value) => !value)}
        aria-label={muted ? "Turn featured film sound on" : "Mute featured film"}
      >
        <SoundIcon />
        {muted ? "Sound on" : "Sound off"}
      </button>
    </section>
  );
}
function HeroLipSync() {
  return (
    <div className="hero-lip-sync" aria-hidden="true">
      <div className="lip-sync-meta">
        <span /> VOICE MAPPED
      </div>
      <svg viewBox="0 0 260 176">
        <defs>
          <linearGradient id="lip-stroke" x1="24" y1="88" x2="236" y2="88">
            <stop stopColor="#ff5c24" />
            <stop offset=".52" stopColor="#ff9a76" />
            <stop offset="1" stopColor="#ff5c24" />
          </linearGradient>
          <radialGradient id="lip-fill">
            <stop stopColor="#ff5c24" stopOpacity=".18" />
            <stop offset="1" stopColor="#ff5c24" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse className="lip-sync-halo" cx="130" cy="88" rx="104" ry="68" />
        <path
          className="lip-sync-outline"
          d="M20 91C49 75 70 44 103 38c13-2 20 8 27 8s15-10 28-8c32 6 53 37 82 53-25 31-64 48-110 48S45 122 20 91Z"
        />
        <path
          className="lip-sync-inner"
          d="M31 91c33-5 60-10 99-10s66 5 99 10c-28 11-59 24-99 24S59 102 31 91Z"
        />
        <path className="lip-sync-cupid" d="M20 91c42-1 69-26 110-10 41-16 68 9 110 10" />
        <path
          className="lip-sync-wave"
          d="M4 91h30l8-7 9 14 10-22 12 29 11-20 11 6h22l8-9 9 18 12-31 12 39 11-22 10 5h20l9-8 9 16 9-8h25"
        />
        <circle cx="20" cy="91" r="3" />
        <circle cx="240" cy="91" r="3" />
      </svg>
      <div className="lip-sync-caption">
        <span>PHONEME</span>
        <i />
        PERFECT SYNC
      </div>
    </div>
  );
}
function scrollToRoute(hash) {
  const fragment = hash.startsWith("#/") ? hash.split("/")[2] : hash.slice(1);
  if (fragment) document.getElementById(fragment)?.scrollIntoView({ block: "start" });
  else window.scrollTo({ top: 0, behavior: "instant" });
}
export default function App() {
  const [hash, setHash] = useState(window.location.hash);
  const route = hash.split("/").slice(0, 2).join("/");
  const legacyDubbing = ["#examples", "#contact", "#about", "#services"].includes(hash);
  const page = [PRODUCTION, DUBBING, ABOUT].includes(route) ? route : legacyDubbing ? DUBBING : HOME;
  const production = page === PRODUCTION;
  useEffect(() => {
    const update = () => setHash(window.location.hash);
    const revisit = (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const anchor = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
      if (anchor && anchor.getAttribute("href") === window.location.hash) {
        event.preventDefault();
        scrollToRoute(window.location.hash);
      }
    };
    window.addEventListener("hashchange", update);
    document.addEventListener("click", revisit);
    return () => {
      window.removeEventListener("hashchange", update);
      document.removeEventListener("click", revisit);
    };
  }, []);
  useEffect(() => {
    document.title = page === ABOUT ? "About Us | Digikore Studios" : page === HOME ? "Digikore AI | Film Production & Localization" : production
      ? "AI Content Production | Digikore Studios"
      : "Lip Sync Dubbing & Localization | Digikore Studios";
    const frame = requestAnimationFrame(() => scrollToRoute(hash));
    if (hash !== PRODUCTION) return () => cancelAnimationFrame(frame);

    const controller = new AbortController();
    const scroll = window.setTimeout(() => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      document.getElementById("scene-study")?.scrollIntoView({
        block: "start",
        behavior: reduceMotion ? "instant" : "smooth",
      });
      controller.abort();
    }, 700);
    const cancelScroll = () => {
      window.clearTimeout(scroll);
      controller.abort();
    };
    for (const event of ["wheel", "touchstart", "pointerdown", "keydown"]) {
      window.addEventListener(event, cancelScroll, { passive: true, signal: controller.signal });
    }
    return () => {
      cancelAnimationFrame(frame);
      cancelScroll();
    };
  }, [hash, page, production]);
  return (
    <>
      <SiteHeader page={page} />
      <main id="top">
        {page === HOME ? <HomePage /> : page === ABOUT ? <AboutPage /> : production ? (
          <ProductionPage />
        ) : (
          <>
            <section className="hero">
              <img className="hero-face" style={dubbingHero ? { width: "100%", height: "100%", right: 0, top: 0, objectPosition: "78% center" } : undefined} src={dubbingHero || heroFace} alt="" />
              <div className="hero-grain" />
              <div className="hero-orbit hero-orbit-one" />
              <div className="hero-orbit hero-orbit-two" />
              <HeroLipSync />
              <div className="hero-content">
                <p className="eyebrow">
                  <span>AI POWERED</span> / GLOBAL CONTENT
                </p>
                <h1 className="service-title">
                  Lip sync dubbing
                  <span>&amp; localization.</span>
                </h1>
                <p className="hero-intro">
                  One story. <em>Many languages.</em> Take your content beyond borders with
                  AI-powered lip sync dubbing that makes every performance feel native.
                </p>
                <div className="hero-actions">
                  <a className="button-primary" href={DUBBING + "/examples"}>
                    Explore what we’re building <ArrowIcon />
                  </a>
                  <div className="hero-stat">
                    <strong>30+</strong>
                    <span>
                      Languages
                      <br />
                      and growing
                    </span>
                  </div>
                </div>
              </div>
              <div className="scroll-cue">
                <span /> SCROLL TO DISCOVER
              </div>
            </section>

            <section className="services-section" id="services">
              <div className="services-heading">
                <p className="eyebrow">TWO WAYS TO WORK WITH US</p>
                <h2>
                  Built around your
                  <br />
                  <em>production.</em>
                </h2>
              </div>
              <div className="service-list">
                <article className="service-item">
                  <span className="service-num">01</span>
                  <div className="service-icon">
                    <SoundIcon />
                  </div>
                  <div>
                    <h3>Lip sync to your human dub</h3>
                    <p>
                      You record with your own voice talent, and we match the lips to their
                      performance.
                    </p>
                  </div>
                  <ArrowIcon />
                </article>
                <article className="service-item">
                  <span className="service-num">02</span>
                  <div className="service-icon service-icon-face">AI</div>
                  <div>
                    <h3>Full AI lip sync dub</h3>
                    <p>
                      We clone the original actors’ voices in the target language and match their
                      lips to it.
                    </p>
                  </div>
                  <ArrowIcon />
                </article>
              </div>
            </section>

            <FeatureFilm />

            <section className="intro-section" id="about">
              <img className="intro-watermark" src={lineFaceWatermark} alt="" aria-hidden="true" />
              <div className="section-number">01</div>
              <div className="intro-kicker">
                <p className="eyebrow">BEYOND TRANSLATION</p>
                <div className="pulse-line">
                  <span />
                  <i />
                  <span />
                </div>
              </div>
              <div className="intro-copy">
                <h2>
                  Stories shouldn’t
                  <br />
                  get lost in <em>translation.</em>
                </h2>
                <p>
                  Our AI lip dub re-syncs on-screen mouth movement to the new language, so the
                  performance looks native—not translated.
                </p>
              </div>
            </section>

            <section className="examples-section" id="examples">
              <div className="examples-head">
                <p className="eyebrow">SEE IT IN ACTION</p>
                <h2>
                  Same emotion.
                  <br />
                  <em>A new language.</em>
                </h2>
                <p>
                  Explore sample layouts for localized content across different formats. The
                  supplied demo is shared across these previews.
                </p>
              </div>
              <div className="showcase-grid">
                {showcaseVideos.map((video, index) => (
                  <VideoTile key={`${video.title}-${video.language}`} index={index} {...video} />
                ))}
              </div>
              <div className="showcase-footer">
                <span>MORE WORK ADDED REGULARLY</span>
                <a href={DUBBING + "/contact"}>
                  Start your project <ArrowIcon />
                </a>
              </div>
            </section>

            <section className="cta-section" id="contact">
              <img className="cta-background" src={localizationLineArt} alt="" aria-hidden="true" />
              <div className="cta-line" />
              <p className="eyebrow">YOUR STORY, EVERYWHERE</p>
              <h2>
                Ready to localize your
                <br />
                content <em>worldwide?</em>
              </h2>
              <p>
                Break global distribution barriers with seamless AI dubbing and natural lip-sync
                that sounds completely authentic to native audiences everywhere.
              </p>
              <a
                className="button-primary"
                href={CONSULTATION}
                target="_blank"
                rel="noopener noreferrer"
              >
                Book a consultation <ArrowIcon />
              </a>
            </section>
          </>
        )}
      </main>
      <SiteFooter page={page} />
    </>
  );
}
