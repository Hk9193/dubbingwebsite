import { useEffect, useRef, useState } from "react";
import { Direction } from "./SiteChrome";
import { HOME, DUBBING, PRODUCTION } from "./siteLinks";
import drama from "./assets/production/microdrama.webp";
import landscape from "./assets/production/adventure.webp";
import product from "./assets/production/advertising.webp";
import founder from "./assets/production/founder.webp";
import face from "./assets/ai-face-hero.png";
import desertPoster from "./assets/studio/thar-crossing.webp";
import desertFilm from "./assets/studio/thar-crossing.mp4";
import "./home.css";

const stills = [
  { label: "Thar crossing", image: desertPoster, video: desertFilm, alt: "A man, a woman, two children and one camel walk to the right across the Thar Desert at sunset." },
  { label: "Microdrama", image: drama, alt: "A woman looks back on a rain-soaked city street.", section: "microdramas" },
  { label: "CG adventure", image: landscape, alt: "A lone traveller crosses a bridge over a forest canyon.", section: "adventure" },
  { label: "Brand film", image: product, alt: "A fluted amber bottle stands in geometric shafts of light.", section: "advertising" },
];

function DesertFilm({ scene }) {
  const player = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const video = player.current;
    function followPreference() {
      if (motion.matches) video.pause();
      else video.play().catch(() => {});
    }
    followPreference();
    motion.addEventListener("change", followPreference);
    return () => motion.removeEventListener("change", followPreference);
  }, []);
  return <>
    {failed && <img className="home-backdrop desert-shot" src={scene.image} alt={scene.alt} />}
    <video ref={player} className="home-backdrop desert-shot" hidden={failed} poster={scene.image} src={scene.video}
      muted loop playsInline preload="metadata" aria-label={scene.alt} onPlay={() => setPlaying(true)}
      onPause={() => setPlaying(false)} onError={() => setFailed(true)} />
    {!failed && <button className="desert-playback" type="button" aria-label={playing ? "Pause desert film" : "Play desert film"}
      onClick={() => playing ? player.current.pause() : player.current.play().catch(() => {})}>
      <svg viewBox="0 0 24 24" aria-hidden="true">{playing ? <path d="M8 5v14M16 5v14" /> : <path d="m8 5 11 7-11 7Z" />}</svg>
    </button>}
  </>;
}

export default function HomePage() {
  const [selected, setSelected] = useState(0);
  const still = stills[selected];
  return <div className="studio-home">
    <section className="home-opening" aria-labelledby="home-title">
      {still.video ? <DesertFilm scene={still} /> : <img className="home-backdrop" src={still.image} alt={still.alt} fetchPriority="high" />}
      <div className="studio-width home-opening-inner">
        <div className="home-headline">
          <p className="studio-label home-byline">Digikore AI Film Studio</p>
          <h1 id="home-title">Stories in<br /><em>motion.</em></h1>
          <p className="home-lead">We build worlds for the screen and give their characters a voice in another language.</p>
          <a className="home-primary" href={HOME + "/services"}>Explore our services <Direction /></a>
        </div>
        <div className="home-reel">
          <p className="home-caption" aria-live="polite"><span>{still.video ? "Concept film · Rajasthan" : "Concept still"}</span>{still.video ? <strong>{still.label}</strong> : <a href={PRODUCTION + "/" + still.section}>{still.label} <Direction diagonal /></a>}</p>
          <div className="home-frames" role="group" aria-label="Select a film or still">
            {stills.map((item, index) => <button type="button" key={item.label} aria-pressed={index === selected}
              aria-label={"Show " + item.label + (item.video ? " film" : " still")} onClick={() => setSelected(index)}>
              <img src={item.image} alt="" width="96" height="56" />
            </button>)}
          </div>
        </div>
      </div>
    </section>
    <section id="services" className="home-services">
      <div className="studio-width">
        <div className="home-section-heading"><p className="studio-label">Our services</p>
          <h2>Where does your <em>story begin?</em></h2></div>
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
