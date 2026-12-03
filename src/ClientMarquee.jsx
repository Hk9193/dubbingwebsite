import lionsgate from "./assets/partners/lionsgate.avif";
import cbs from "./assets/partners/cbs-films.avif";
import disney from "./assets/partners/disney.avif";
import prime from "./assets/partners/prime-video.avif";
import marvel from "./assets/partners/marvel-studios.avif";
import netflix from "./assets/partners/netflix.avif";
import universal from "./assets/partners/universal.avif";

const clients = [
  ["Lionsgate", lionsgate],
  ["CBS Films", cbs],
  ["Disney", disney],
  ["Prime Video", prime],
  ["Marvel Studios", marvel],
  ["Netflix", netflix],
  ["Universal", universal],
];

export default function ClientMarquee() {
  return (
    <section className="client-marquee" aria-label="Studio clients">
      <div className="client-window" role="group" aria-label="Client logos">
        <div className="client-track">
          {[false, true].map(duplicate => (
            <ul className="client-group" key={String(duplicate)} aria-hidden={duplicate || undefined}>
              {clients.map(([name, src]) => (
                <li key={name}><img src={src} alt={duplicate ? "" : name} /></li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
