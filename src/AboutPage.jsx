import founder from "./assets/studio/abhishek-more.webp";
import steve from "./assets/studio/steve-bannerman.webp";
import emilio from "./assets/studio/emilio-hernandez.webp";
import mohit from "./assets/studio/mohit-salunke.webp";
import satyajeet from "./assets/studio/satyajeet-kumar.webp";
import parag from "./assets/studio/parag-patil.webp";
import vedant from "./assets/studio/vedant-shimpi.png";
import "./about.css";

const leadership = [
  { name: "Abhishek More", role: "Founder & CEO", photo: founder, bio: "An entrepreneur and investor, Abhishek guides the studio’s business and creative direction." },
  { name: "Steve Bannerman", role: "Chief Consultant", photo: steve, bio: "Steve brings post-production and VFX experience from Amazon/MGM and Local Hero Post. His credits include Big Little Lies and Captain Fantastic." },
  { name: "Emilio Hernandez", role: "VFX Supervisor", photo: emilio, bio: "Based in Montreal, Emilio supervises animation and compositing. His film work includes Alien: Covenant and X-Men: Apocalypse." },
  { name: "Mohit Salunke", role: "Head of Production", photo: mohit, bio: "Mohit coordinates artists, production crews and clients, drawing on VFX work across more than 100 films and series." },
  { name: "Satyajeet Kumar", role: "Executive Producer", photo: satyajeet, bio: "Satyajeet develops international partnerships and original properties, with more than 25 years in animation and visual effects." },
  { name: "Parag Patil", role: "Head of Tech", photo: parag, bio: "Parag designs the systems behind CG and post-production, connecting studio workflows with global IT operations." },
  { name: "Vedant Shimpi", role: "Head of AI & Localization", photo: vedant, bio: "Vedant leads AI development, engineering and localization at Digikore Studios Ltd. His team combines cinematic storytelling with lip-sync technology to bring performances to new languages while preserving the artist’s intent." },
];

export default function AboutPage() {
  return <div className="about-page">
    <section className="about-opening" aria-labelledby="about-title">
      <div className="studio-width about-intro">
        <div><p className="eyebrow"><span>DIGIKORE</span> / STUDIOS LTD</p>
          <h1 id="about-title" className="service-title">About <span>us.</span></h1></div>
        <div className="about-overview">
          <p>Digikore Studios Ltd. opened in Pune in 2000. For more than 25 years, our artists have helped filmmakers tell stories for feature films and episodic television.</p>
          <p>Today, our teams in Pune, Montreal and Los Angeles deliver Hollywood-grade visual effects and AI-powered production for major studios and streaming platforms. Our lip-sync dubbing and localization artists carry each performance into a new language, matching the dialogue to the actor’s timing and expression.</p>
          <p>Our TPN Gold Star status reflects the security practices we bring to our clients’ work.</p>
        </div>
      </div>
    </section>
    <section className="about-team" aria-labelledby="team-title">
      <div className="studio-width">
        <h2 id="team-title">Studio <em>leadership.</em></h2>
        <div className="team-grid">{leadership.map(person => <article key={person.name}>
          <img src={person.photo} alt={person.name} width="480" height="320" loading="lazy" />
          <p className="studio-label team-role">{person.role}</p><h3>{person.name}</h3><p className="team-bio">{person.bio}</p>
        </article>)}</div>
      </div>
    </section>
  </div>;
}
