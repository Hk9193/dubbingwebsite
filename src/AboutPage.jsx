import { Direction } from "./SiteChrome";
import { ABOUT, HOME } from "./siteLinks";
import "./about.css";

export default function AboutPage() {
  return (
    <div className="about-page">
      <section className="about-hero" aria-labelledby="about-title">
        <div className="studio-width about-hero-inner">
          <p className="studio-label about-kicker">The studio</p>
          <h1 id="about-title">
            People behind
            <br />
            <em>the voice.</em>
          </h1>
          <p className="about-lead">
            Digikore AI brings together cinematic craft, engineering and localization to help
            stories travel further without losing their identity.
          </p>
        </div>
      </section>

      <section className="about-team" aria-labelledby="team-title">
        <div className="studio-width">
          <div className="about-section-heading">
            <p className="studio-label">Leadership</p>
            <h2 id="team-title">
              Building the next
              <br />
              <em>language of film.</em>
            </h2>
          </div>

          <article className="about-profile">
            <div className="about-profile-index">01</div>
            <div className="about-profile-copy">
              <p className="studio-label">Head of AI &amp; Localization</p>
              <h3>Vedant Shimpi</h3>
              <p>
                Vedant is an AI, Engineering &amp; Localization Expert specializing in artificial
                intelligence, advanced technology solutions, and cinematic lip-sync dubbing.
              </p>
              <p>
                At Digikore Studios Ltd, he spearheads AI innovation, technology development, and
                next-generation localization services, leading multidisciplinary engineering and
                creative teams.
              </p>
              <p>
                Combining technical excellence with a deep understanding of cinematic storytelling,
                he drives innovative AI-powered solutions that break language barriers, preserve
                artistic authenticity, and transform how content reaches global audiences. His
                vision is to bridge artificial intelligence and human creativity, shaping the future
                of global entertainment.
              </p>
              <a className="about-back-link" href={HOME}>
                Back to the studio <Direction diagonal />
              </a>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
