import ClientMarquee from "./ClientMarquee";
import { Direction } from "./SiteChrome";
import { HOME, DUBBING, PRODUCTION } from "./siteLinks";
import threshold from "./assets/production/threshold.webp";
import face from "./assets/ai-face-hero.png";
import desertHero from "./assets/studio/desert-hero.mp4";
import desertHeroPoster from "./assets/studio/desert-hero-poster.webp";
import "./home.css";

export default function HomePage() {
  return <div className="studio-home">
    <section className="home-opening page-hero" aria-labelledby="home-title">
      <video className="home-backdrop home-intro-video" autoPlay loop muted playsInline preload="auto" poster={desertHeroPoster} aria-hidden="true">
        <source src={desertHero} type="video/mp4" />
      </video>
      <div className="studio-width home-opening-inner">
        <div className="home-headline hero-stack">
          <p className="eyebrow"><span>DIGIKORE AI</span> / FILM STUDIO</p>
          <h1 id="home-title" className="service-title">Stories in <span>motion.</span></h1>
          <p className="hero-intro">We build cinematic worlds with <em>VFX and AI-powered animation</em>, then carry each performance across languages with <em>lip-sync</em> dubbing and localization.</p>
          <a className="button-primary home-primary" href={HOME + "/services"}>Explore our services <Direction /></a>
        </div>
      </div>
    </section>
    <section id="services" className="section-spacing home-services">
      <div className="studio-width">
        <div className="home-section-heading"><p className="studio-label">Our services</p>
          <h2>Where does your story begin?</h2></div>
        <div className="home-paths">
          <article><a href={DUBBING}><div className="home-poster voice-poster"><img src={face} alt="Digital facial contours used to illustrate lip sync." loading="lazy" /></div>
            <div className="home-card-copy"><h3>Lip Sync Dubbing &amp; Localization</h3><Direction diagonal /></div>
            <p>Bring us the finished scene. We align dialogue and lip movement so a new audience can follow every pause and expression.</p></a></article>
          <article><a href={PRODUCTION}><div className="home-poster"><img src={threshold} style={{ objectPosition: "right 65%" }} alt="A lone traveler stands beneath a monumental circular portal in an orange desert." loading="lazy" /></div>
            <div className="home-card-copy"><h3>AI Content Production</h3><Direction diagonal /></div>
            <p>Bring us a script, a character or the seed of a campaign. We shape it into a film, an animated world or a vertical series.</p></a></article>
        </div>
      </div>
    </section>
    <ClientMarquee />
  </div>;
}
