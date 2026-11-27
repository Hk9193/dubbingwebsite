import { useState } from "react";
import { Direction } from "./SiteChrome";
import { HOME, DUBBING } from "./siteLinks";
import drama from "./assets/production/microdrama.webp";
import landscape from "./assets/production/adventure.webp";
import product from "./assets/production/advertising.webp";
import founder from "./assets/production/founder.webp";
import face from "./assets/ai-face-hero.png";
import "./home.css";

const stills = [
  { image: drama, alt: "A woman looks back on a rain-soaked city street." },
  { image: landscape, alt: "A lone traveller crosses a bridge over a forest canyon." },
  { image: product, alt: "A fluted amber bottle stands in geometric shafts of light." },
];

export default function HomePage() {
  const [selected, setSelected] = useState(0);
  const still = stills[selected];
  return (
    <div className="studio-home">
      <section className="home-opening" aria-labelledby="home-title">
        <img className="home-backdrop" src={still.image} alt={still.alt} fetchPriority="high" />
        <div className="studio-width home-opening-inner">
          <div className="home-headline">
            <p className="studio-label home-byline">Digikore AI Film Studio</p>
            <h1 id="home-title">
              Stories in
              <br />
              <em>motion.</em>
            </h1>
            <p className="home-lead">
              We build worlds for the screen and give their characters a voice in another language.
            </p>
            <a className="home-primary" href={HOME + "/services"}>
              Explore our services <Direction />
            </a>
          </div>
        </div>
      </section>
      <section id="services" className="home-services">
        <div className="studio-width">
          <div className="home-section-heading">
            <p className="studio-label">Our services</p>
            <h2>
              Where does your <em>story begin?</em>
            </h2>
          </div>
          <div className="home-paths">
            <article>
              <a href={PRODUCTION}>
                <div className="home-poster">
                  <img
                    src={founder}
                    alt="A founder at work on an early prototype, in a concept film still."
                    loading="lazy"
                  />
                </div>
                <div className="home-card-copy">
                  <h3>AI Content Production</h3>
                  <Direction diagonal />
                </div>
                <p>
                  Bring us a script, a character or the seed of a campaign. We shape it into a film,
                  an animated world or a vertical series.
                </p>
              </a>
            </article>
            <article>
              <a href={DUBBING}>
                <div className="home-poster voice-poster">
                  <img
                    src={face}
                    alt="Digital facial contours used to illustrate lip sync."
                    loading="lazy"
                  />
                </div>
                <div className="home-card-copy">
                  <h3>Lip Sync Dubbing &amp; Localization</h3>
                  <Direction diagonal />
                </div>
                <p>
                  Bring us the finished scene. We align dialogue and lip movement so a new audience
                  can follow every pause and expression.
                </p>
              </a>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
