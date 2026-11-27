import { useState } from "react";
import { Direction } from "./SiteChrome";
import { HOME, DUBBING, PRODUCTION } from "./siteLinks";
import drama from "./assets/production/microdrama.webp";
import landscape from "./assets/production/adventure.webp";
import product from "./assets/production/advertising.webp";
import founder from "./assets/production/founder.webp";
import face from "./assets/ai-face-hero.png";
import desertHero from "./assets/studio/desert-hero.mp4";
import desertHeroPoster from "./assets/studio/desert-hero-poster.webp";
import "./home.css";

const heroChoices = [
  { label: "Desert walk", image: desertHeroPoster, alt: "Three men walking across a desert at dusk.", type: "video" },
  { label: "Microdrama", image: drama, alt: "A woman looks back on a rain-soaked city street.", section: "microdramas" },
  { label: "CG adventure", image: landscape, alt: "A lone traveller crosses a bridge over a forest canyon.", section: "adventure" },
  { label: "Brand film", image: product, alt: "A fluted amber bottle stands in geometric shafts of light.", section: "advertising" },
];

export default function HomePage() {
  const [selected, setSelected] = useState(0);
  const choice = heroChoices[selected];
  return <div className="studio-home">
    <section className="home-opening" aria-labelledby="home-title">
      {choice.type === "video" ? (
        <video className="home-backdrop home-intro-video" autoPlay loop muted playsInline preload="auto" poster={choice.image} aria-hidden="true">
          <source src={desertHero} type="video/mp4" />
        </video>
      ) : (
        <img className="home-backdrop home-still-backdrop" src={choice.image} alt={choice.alt} fetchPriority="high" />
      )}
      <div className="studio-width home-opening-inner">
        <div className="home-headline">
          <p className="studio-label home-byline">Digikore AI Film Studio</p>
          <h1 id="home-title" className="service-title">Stories in <span>motion.</span></h1>
          <p className="home-lead">We build worlds for the screen and give their characters a voice in another language.</p>
          <a className="home-primary" href={HOME + "/services"}>Explore our services <Direction /></a>
        </div>
        <div className="home-reel">
          <p className="home-caption" aria-live="polite"><span>{choice.type === "video" ? "Hero film" : "Concept still"}</span>{choice.type === "video" ? <span className="home-caption-title">{choice.label}</span> : <a href={PRODUCTION + "/" + choice.section}>{choice.label} <Direction diagonal /></a>}</p>
          <div className="home-frames" role="group" aria-label="Select a hero still or video">
            {heroChoices.map((item, index) => <button type="button" key={item.label} aria-pressed={index === selected}
              aria-label={"Show " + item.label + (item.type === "video" ? " video" : " still")} onClick={() => setSelected(index)}>
              <img src={item.image} alt="" width="96" height="56" />
            </button>)}
          </div>
        </div>
      </div>
    </section>
    <section id="services" className="home-services">
      <div className="studio-width">
        <div className="home-section-heading"><p className="studio-label">Our services</p>
          <h2>Where does your story begin?</h2></div>
        <div className="home-paths">
          <article><a href={PRODUCTION}><div className="home-poster"><img src={founder} alt="A founder at work on an early prototype, in a concept film still." loading="lazy" /></div>
            <div className="home-card-copy"><h3>AI Content Production</h3><Direction diagonal /></div>
            <p>Bring us a script, a character or the seed of a campaign. We shape it into a film, an animated world or a vertical series.</p></a></article>
          <article><a href={DUBBING}><div className="home-poster voice-poster"><img src={face} alt="Digital facial contours used to illustrate lip sync." loading="lazy" /></div>
            <div className="home-card-copy"><h3>Lip Sync Dubbing &amp; Localization</h3><Direction diagonal /></div>
            <p>Bring us the finished scene. We align dialogue and lip movement so a new audience can follow every pause and expression.</p></a></article>
        </div>
      </div>
    </section>
  </div>;
}
