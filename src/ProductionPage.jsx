import { useEffect, useRef, useState } from "react";
import { Direction } from "./SiteChrome";
import { OFFICIAL_PRODUCTION, PRODUCTION } from "./siteLinks";
import threshold from "./assets/production/threshold.webp";
import board from "./assets/production/threshold-storyboard.webp";
import founder from "./assets/production/founder.webp";
import microdrama from "./assets/production/microdrama.webp";
import adventure from "./assets/production/adventure.webp";
import advertising from "./assets/production/advertising.webp";
import horror from "./assets/production/microdrama_horror.webp";
import projectA1 from "./assets/production/microdrama_projecta_ep01.webp";
import projectA2 from "./assets/production/microdrama_projecta_ep02.webp";
import projectA3 from "./assets/production/microdrama_projecta_ep03.webp";
import "./production.css";
const formats = [
  {
    id: "founder",
    title: "Founder films",
    category: "Biographical film",
    image: founder,
    alt: "Concept still of an engineer adjusting a prototype in a sunlit workshop.",
    copy: "A turning point, a first prototype, the decision that changed a company. We build founder stories around the moments that shaped a life.",
    projects: ["Orbital Glory", "Book My Trip"],
  },
  {
    id: "microdramas",
    title: "Microdramas",
    category: "Vertical series",
    image: microdrama,
    alt: "Concept still of a woman looking over her shoulder on a rain-lit street.",
    copy: "Character-led episodes built for a vertical screen. Each cut carries the tension forward, from the opening beat to the cliffhanger.",
  },
  {
    id: "adventure",
    title: "CG adventures",
    category: "Animated feature",
    image: adventure,
    alt: "Concept still of a cloaked traveller crossing a stone bridge above a forest canyon.",
    copy: "We design the characters, environments and action together so even the widest shot belongs to the story.",
    projects: ["Kingdom Games"],
  },
  {
    id: "advertising",
    title: "AI advertising",
    category: "Brand & commercial",
    image: advertising,
    alt: "Concept still of an amber glass bottle in a shaft of orange studio light.",
    copy: "From a carefully lit product close-up to a full brand film, we develop a visual treatment around the idea at the heart of the campaign.",
  },
];
const episodes = [
  { title: "Horror Microdrama", number: "01", image: horror },
  { title: "Project A", number: "01", image: projectA1 },
  { title: "Project A", number: "02", image: projectA2 },
  { title: "Project A", number: "03", image: projectA3 },
];
function SceneStudy() {
  const [split, setSplit] = useState(46);
  const frame = useRef(null);
  const animation = useRef(0);
  const interacted = useRef(false);

  function stopAnimation() {
    interacted.current = true;
    cancelAnimationFrame(animation.current);
  }

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        if (interacted.current) return;

        const start = performance.now();
        function reveal(now) {
          const progress = Math.min((now - start) / 1600, 1);
          const eased = (1 - Math.cos(Math.PI * progress)) / 2;
          setSplit(Math.round(46 - 30 * Math.sin(Math.PI * eased)));
          if (progress < 1) animation.current = requestAnimationFrame(reveal);
        }
        animation.current = requestAnimationFrame(reveal);
      },
      { threshold: 0.35 },
    );
    observer.observe(frame.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(animation.current);
    };
  }, []);
  return (
    <section
      className="section-spacing scene-study bg-[var(--ink)] text-[#f5f3ed]"
      id="scene-study"
      aria-labelledby="study-title"
    >
      <div className="studio-width">
        <div className="study-heading">
          <div>
            <p className="studio-label film-kicker">Scene study</p>
            <h2 id="study-title" className="film-heading">
              Inside the <em>frame.</em>
            </h2>
          </div>
          <p>
            Before the final image, there’s a decision about scale, light and where the eye should
            land.
          </p>
        </div>
        <figure className="study-figure">
          <div
            ref={frame}
            className="study-frame relative isolate overflow-hidden"
            style={{ "--split": split + "%" }}
          >
            <img
              src={threshold}
              alt="Final frame of a traveller approaching a monumental ring in the desert."
              width="1672"
              height="941"
              loading="lazy"
            />
            <img
              className="study-sketch"
              src={board}
              alt="Pencil storyboard of the same shot."
              width="1672"
              height="941"
              loading="lazy"
            />
            <span aria-hidden="true" className="study-tag sketch-tag">
              Storyboard
            </span>
            <span aria-hidden="true" className="study-tag final-tag">
              Final frame
            </span>
            <span aria-hidden="true" className="study-divider">
              <span>‹ ›</span>
            </span>
            <input
              type="range"
              min="0"
              max="100"
              value={split}
              aria-label="Compare storyboard and final frame"
              aria-valuetext={split + "% storyboard"}
              aria-describedby="study-tip"
              onPointerDown={stopAnimation}
              onFocus={stopAnimation}
              onChange={(event) => {
                stopAnimation();
                setSplit(Number(event.target.value));
              }}
            />
          </div>
          <figcaption>
            <span>
              <i /> The Threshold <b>/</b> Concept scene
            </span>
            <span id="study-tip">Drag to compare · Use ← → with keyboard</span>
          </figcaption>
        </figure>
        <div className="script-note">
          <span className="studio-label">Script excerpt</span>
          <blockquote>
            “A lone traveller crosses the salt flats. At the edge of the light, a gate breaks the
            horizon.”
          </blockquote>
        </div>
      </div>
    </section>
  );
}
function EpisodeList() {
  return (
    <details className="film-episodes">
      <summary>
        Explore four episodes <span aria-hidden="true">+</span>
      </summary>
      <div className="episode-list">
        {episodes.map((episode) => (
          <a
            key={episode.title + episode.number}
            href={OFFICIAL_PRODUCTION}
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={episode.image} alt="" loading="lazy" width="500" height="281" />
            <span>
              {episode.title}
              <small>Episode {episode.number}</small>
            </span>
            <Direction diagonal />
          </a>
        ))}
      </div>
    </details>
  );
}
export default function ProductionPage() {
  return (
    <div className="bg-[var(--ink)] text-[#f5f3ed]">
      <section className="film-hero page-hero" aria-labelledby="production-title">
        <img
          className="film-hero-image"
          src={threshold}
          alt=""
          width="1672"
          height="941"
          fetchPriority="high"
        />
        <div className="film-hero-copy studio-width hero-stack">
          <p className="eyebrow">
            <span>DIGIKORE AI</span> / FILM STUDIO
          </p>
          <h1 className="service-title" id="production-title">
            AI content
            <span>production.</span>
          </h1>
          <p className="hero-intro">
            We bring scripts to screen with <em>AI, animation and visual effects.</em> Feature films,
            vertical series and brand stories, shaped shot by shot.
          </p>
          <a className="button-primary film-work-link" href={PRODUCTION + "/work"}>
            Explore the work <Direction />
          </a>
        </div>
        <div className="hero-caption studio-width">
          <span>
            <i /> Concept still <b>/</b> <strong>The Threshold</strong>
          </span>
          <a href={PRODUCTION + "/scene-study"}>
            Inside the frame <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>
      <SceneStudy />
      <section className="section-spacing film-slate studio-width" aria-labelledby="slate-title" id="work">
        <div className="slate-heading">
          <div>
            <p className="studio-label film-kicker">Production formats</p>
            <h2 id="slate-title" className="film-heading">
              The production <em>slate.</em>
            </h2>
          </div>
          <p>
            Explore the four formats we produce, from a founder’s first breakthrough to an imagined
            world.
          </p>
        </div>
        <div className="slate-grid">
          {formats.map((format) => (
            <article id={format.id} key={format.id} className="format-card">
              <figure className="format-image">
                <img src={format.image} alt={format.alt} loading="lazy" width="768" height="512" />
                <figcaption>Concept still</figcaption>
              </figure>
              <p className="format-category studio-label">{format.category}</p>
              <h3>{format.title}</h3>
              <p className="format-description">{format.copy}</p>
              {format.projects && (
                <div className="format-projects">
                  <span>Featured {format.projects.length === 1 ? "project" : "projects"}</span>
                  {format.projects.join("  /  ")}
                </div>
              )}
              {format.id === "microdramas" && <EpisodeList />}
              {format.id === "advertising" && (
                <a className="format-action" href={PRODUCTION + "/contact"}>
                  Discuss a campaign <Direction diagonal />
                </a>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
