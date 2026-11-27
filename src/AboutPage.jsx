import founder from "./assets/studio/abhishek-more.webp";
import steve from "./assets/studio/steve-bannerman.webp";
import emilio from "./assets/studio/emilio-hernandez.webp";
import mohit from "./assets/studio/mohit-salunke.webp";
import satyajeet from "./assets/studio/satyajeet-kumar.webp";
import parag from "./assets/studio/parag-patil.webp";
const portraits = import.meta.glob("./assets/studio/vedant-shimpi*.png", { eager: true, import: "default", query: "?url" });
import "./about.css";

const leadership = [
  { name: "Abhishek More", role: "Founder & CEO", photo: founder, bio: "An entrepreneur and investor, Abhishek guides the studio’s business and creative direction." },
  { name: "Steve Bannerman", role: "Chief Consultant", photo: steve, bio: "Steve brings post-production and VFX experience from Amazon/MGM and Local Hero Post. His credits include Big Little Lies and Captain Fantastic." },
  { name: "Emilio Hernandez", role: "VFX Supervisor", photo: emilio, bio: "Based in Montreal, Emilio supervises animation and compositing. His film work includes Alien: Covenant and X-Men: Apocalypse." },
  { name: "Mohit Salunke", role: "Head of Production", photo: mohit, bio: "Mohit coordinates artists, production crews and clients, drawing on VFX work across more than 100 films and series." },
  { name: "Satyajeet Kumar", role: "Executive Producer", photo: satyajeet, bio: "Satyajeet develops international partnerships and original properties, with more than 25 years in animation and visual effects." },
  { name: "Parag Patil", role: "Head of Tech", photo: parag, bio: "Parag designs the systems behind CG and post-production, connecting studio workflows with global IT operations." },
  { name: "Vedant Shimpi", role: "Head of AI & Localization", photo: portraits["./assets/studio/vedant-shimpi.png"], bio: "Vedant leads AI development, engineering and localization at Digikore Studios Ltd. His team combines cinematic storytelling with lip-sync technology to bring performances to new languages while preserving the artist’s intent." },
];

export default function AboutPage() {
  return <div className="about-page">
    <section className="about-opening" aria-labelledby="about-title">
      <div className="studio-width about-intro">
        <div><p className="studio-label home-byline">Digikore Studios Ltd</p>
          <h1 id="about-title">About <em>us.</em></h1></div>
        <p>Digikore began in Pune in 2000. Today our production and post-production teams work across Pune, Montreal and Los Angeles.</p>
      </div>
    </section>
    <section className="about-team" aria-labelledby="team-title">
      <div className="studio-width">
        <h2 id="team-title">Studio <em>leadership.</em></h2>
        <div className="team-grid">{leadership.map(person => <article key={person.name}>
          {person.photo ? <img src={person.photo} alt={person.name} width="480" height="320" loading="lazy" /> : <div className="team-initials" aria-hidden="true">VS</div>}
          <p className="studio-label team-role">{person.role}</p><h3>{person.name}</h3><p className="team-bio">{person.bio}</p>
        </article>)}</div>
      </div>
    </section>
  </div>;
}
