import founder from "./assets/studio/abhishek-more.webp";
import steve from "./assets/studio/steve-bannerman.webp";
import emilio from "./assets/studio/emilio-hernandez.webp";
import mohit from "./assets/studio/mohit-salunke.webp";
import satyajeet from "./assets/studio/satyajeet-kumar.webp";
import parag from "./assets/studio/parag-patil.webp";
import vedant from "./assets/studio/vedant-shimpi.webp";
import "./about.css";

const founderProfile = {
  name: "Abhishek More",
  role: "Founder and CEO",
  photo: founder,
  bio: "Abhishek is the visionary entrepreneur and business force behind Digikore. He is a pioneer, a dreamer and techno-creative leader, developing disruptive ideas and a passion for achieving results. His contributions as an entrepreneur and investor, driving innovation and success at all levels, are pillars to the success of Digikore.",
};

const leadership = [
  {
    name: "Steve Bannerman",
    role: "Chief Consultant",
    photo: steve,
    bio: "Steve Bannerman is a veteran of Amazon/MGM Studios, Local Hero Post, and lead by FAKI where he led post-production and VFX teams on projects like Argentina 1985, Big Little Lies and Captain Fantastic. He has held executive roles at tech companies like Apple and GenArts, and is known for blending storytelling with innovation in cloud and AI tools.",
  },
  {
    name: "Emilio Hernandez",
    role: "VFX Supervisor",
    photo: emilio,
    bio: "For over 20 years, Emilio Hernandez has been turning imagination into breathtaking reality. Whether it's the mythical action of X-Men: Apocalypse, the eerie worlds of Alien: Covenant, or the high-octane thrills of Argent Power, his artistry has left an indelible mark on the big screen. Today, as VFX Supervisor at Digikore Studios, Montreal, Emilio blends creative flair with technical mastery, guiding teams through the intricate dance of 3D animation, compositing, and post-production. With his global experience, meticulous eye, and unwavering dedication, he doesn't just deliver visuals: he crafts cinematic moments that linger long after the credits roll.",
  },
  {
    name: "Mohit Salunke",
    role: "Head of Production",
    photo: mohit,
    bio: "Mohit has spearheaded VFX work on over 100 Feature Films and Series over the past 14 years. His in-depth knowledge and hands-on experience in all disciplines of the VFX process, including Technical and Creative aspects, empower him to smoothly navigate client expectations and effectively lead internal creative and production teams.",
  },
  {
    name: "Satyajeet Kumar",
    role: "Executive Producer",
    photo: satyajeet,
    bio: "Satyajeet Kumar is a seasoned media and entertainment executive with 25+ years of leadership in Animation, Visual Effects (VFX), and Intellectual Property (IP). Renowned for driving global business development and strategic partnerships, he has been instrumental in expanding India's presence in the AVGC (Animation, VFX, Comics, and Gaming) ecosystem. As co-creator of the Emmy award-winning series Sabrina: The Secret of the Teenage Witch, Satyajeet brings proven creative vision alongside deep business expertise. Throughout his career, he has led international collaborations, spearheaded growth initiatives, and championed industry-focused training and research programs that continue to foster innovation and talent worldwide.",
  },
  {
    name: "Parag Patil",
    role: "Head of Tech",
    photo: parag,
    bio: "With deep expertise in CG, VFX, and post-production, he drives business growth through emerging technologies, strategic consulting, and operational excellence. He has led global IT operations, optimized workflows, and built high-performing teams to enhance efficiency and reduce costs. A specialist in Lean processes, solution design, and change management, he delivers innovation and impact at scale.",
  },
  {
    name: "Vedant Shimpi",
    role: "Head of AI & Localization",
    photo: vedant,
    bio: "Vedant is an AI, Engineering & Localization Expert specializing in artificial intelligence, advanced technology solutions, and cinematic lip-sync dubbing. At Digikore Studios Ltd, he spearheads AI innovation, technology development, and next-generation localization services, leading multidisciplinary engineering and creative teams. Combining technical excellence with a deep understanding of cinematic storytelling, he drives innovative AI-powered solutions that break language barriers, preserve artistic authenticity, and transform how content reaches global audiences. His vision is to bridge artificial intelligence and human creativity, shaping the future of global entertainment.",
  },
];

function LeaderCard({ person, featured = false }) {
  return (
    <article className={featured ? "leader-card leader-featured" : "leader-card"}>
      <div className="leader-portrait"><img src={person.photo} alt={person.name} width="480" height="320" loading="lazy" /></div>
      <div className="leader-copy">
        <p className="studio-label team-role">{person.role}</p>
        <h3>{person.name}</h3>
        <p className="team-bio">{person.bio}</p>
      </div>
    </article>
  );
}

export default function AboutPage() {
  return <div className="about-page">
    <section className="about-opening" aria-labelledby="about-title">
      <header className="studio-width about-heading">
        <p className="eyebrow"><span>DIGIKORE</span> / STUDIOS LTD</p>
        <h1 id="about-title" className="service-title">About <span>us.</span></h1>
      </header>
      <div className="about-banner" aria-hidden="true" />
      <p className="studio-width about-overview">Digikore Studios Ltd. opened in Pune in 2000. For more than 25 years, our artists have helped filmmakers tell stories for feature films and episodic television. Today, our teams in Pune, Montreal and Los Angeles deliver Hollywood-grade visual effects and AI-powered production for major studios and streaming platforms. Our lip-sync dubbing and localization artists carry each performance into a new language, matching the dialogue to the actor’s timing and expression. Our TPN Gold Star status reflects the security practices we bring to our clients’ work.</p>
    </section>
    <section className="about-team" aria-labelledby="team-title">
      <div className="studio-width">
        <h2 id="team-title">Studio <em>leadership.</em></h2>
        <LeaderCard person={founderProfile} featured />
        <div className="team-grid">
          {leadership.map(person => <LeaderCard key={person.name} person={person} />)}
        </div>
      </div>
    </section>
    <section className="paper-section paper-editorial" aria-labelledby="studio-locations-title">
      <div className="studio-width">
        <div className="studio-locations-intro">
          <div>
            <p className="eyebrow">AROUND THE WORLD</p>
            <h2 id="studio-locations-title">One studio. <em>Three cities.</em></h2>
          </div>
          <p>Digikore started in Pune in 2000. Today, our teams in India, Canada, and the US work together across visual effects, AI production, and localization.</p>
        </div>
        <ul className="studio-locations">
          <li><h3>Pune</h3><p>India · Where Digikore began</p></li>
          <li><h3>Montreal</h3><p>Canada</p></li>
          <li><h3>Los Angeles</h3><p>United States</p></li>
        </ul>
      </div>
    </section>
  </div>;
}
