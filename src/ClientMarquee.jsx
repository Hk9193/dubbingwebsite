import { useState } from "react";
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
  const [paused, setPaused] = useState(false);
  return (
    <section className="client-marquee" aria-label="Studio clients">
      <div className="client-window" tabIndex={0} role="group" aria-label="Client logos">
        <div className="client-track" data-paused={paused}>
          {[false, true].map(duplicate => (
            <ul className="client-group" key={String(duplicate)} aria-hidden={duplicate || undefined}>
              {clients.map(([name, src]) => (
                <li key={name}><img src={src} alt={duplicate ? "" : name} /></li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      {/* <button className="client-toggle" type="button" onClick={() => setPaused(!paused)}
        aria-label={paused ? "Play client logo animation" : "Pause client logo animation"}>
        <span aria-hidden="true">{paused ? "▶" : "Ⅱ"}</span>
      </button> */}
    </section>
  );
}
