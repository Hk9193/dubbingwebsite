import { useEffect, useRef, useState } from "react";
import { Direction } from "./SiteChrome";
import { PRODUCTION } from "./siteLinks";
import adventure from "./assets/production/adventure.webp";
import threshold from "./assets/production/threshold.webp";
import board from "./assets/production/threshold-storyboard.webp";
import "./production.css";
const formats = [
  {
    id: "founder",
    title: "Founder films",
    category: "Biographical film",
    videos: [
      { title: "Orbital Glory", id: "9zsCr82LVVg" },
      { title: "BookMyTrip", id: "EH49IjLwOJs" },
    ],
    copy: "A turning point, a first prototype, the decision that changed a company. We build founder stories around the moments that shaped a life.",
  },
  {
    id: "microdramas",
    previewId: "04AvNLyQMP8",
    title: "Microdramas",
    category: "Vertical series",
    videos: [
      { title: "Project A Episode 1", id: "0jfTe0--g_w" },
      { title: "Project A Episode 2", id: "nvAV3QX90Os" },
      { title: "Project A Episode 3", id: "04AvNLyQMP8" },
      { title: "Horror Microdrama Ep01", id: "24oSFoStEQU" },
    ],
    copy: "Character-led episodes built for a vertical screen. Each cut carries the tension forward, from the opening beat to the cliffhanger.",
  },
  {
    id: "adventure",
    title: "CG adventures",
    category: "Animated feature",
    videos: [
      { title: "CG Adventures", id: "30TNzJ6TKh0" },
    ],
    copy: "We design the characters, environments and action together so even the widest shot belongs to the story.",
  },
  {
    id: "advertising",
    title: "AI advertising",
    category: "Brand & commercial",
    videos: [
      { title: "Shoe Advertisement", id: "A9MP96mh6ew" },
      { title: "Perfume Advertisement", id: "j5WGkg7lyaU" },
      { title: "Car", id: "1W7MZ3NZYv4" },
      { title: "Luxury Lipstick Commercial", id: "1WOoYc6RVwE" },
      { title: "Wrap Food", id: "bTgLbrLVquk" },
      { title: "DigiBank", id: "1Rs0v8Ub4FQ" },
      { title: "Crunchova", id: "tfxc8rjP-1k" },
    ],
    copy: "From a carefully lit product close-up to a full brand film, we develop a visual treatment around the idea at the heart of the campaign.",
  },
];
function SceneStudy() {
  const [split, setSplit] = useState(46);
  const frame = useRef(null);
  const animation = useRef(0);
  const interacted = useRef(false);

  function stopAnimation() {
    interacted.current = true;
    cancelAnimationFrame(animation.current);
  }

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        if (interacted.current) return;

        const start = performance.now();
        function reveal(now) {
          const progress = Math.min((now - start) / 1600, 1);
          const eased = (1 - Math.cos(Math.PI * progress)) / 2;
          setSplit(Math.round(46 - 30 * Math.sin(Math.PI * eased)));
          if (progress < 1) animation.current = requestAnimationFrame(reveal);
        }
        animation.current = requestAnimationFrame(reveal);
      },
      { threshold: 0.35 },
    );
    observer.observe(frame.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(animation.current);
    };
  }, []);
  return (
    <section
      className="section-spacing scene-study bg-[var(--ink)] text-[#f5f3ed]"
      id="scene-study"
      aria-labelledby="study-title"
    >
      <div className="studio-width">
        <div className="study-heading">
          <div>
            <p className="studio-label film-kicker">Scene study</p>
            <h2 id="study-title" className="film-heading">
              Inside the <em>frame.</em>
            </h2>
          </div>
          <p>
            Before the final image, there’s a decision about scale, light and where the eye should
            land.
          </p>
        </div>
        <figure className="study-figure">
          <div
            ref={frame}
            className="study-frame relative isolate overflow-hidden"
            style={{ "--split": split + "%" }}
          >
            <img
              src={threshold}
              alt="Final frame of a traveller approaching a monumental ring in the desert."
              width="1672"
              height="941"
              loading="lazy"
            />
            <img
              className="study-sketch"
              src={board}
              alt="Pencil storyboard of the same shot."
              width="1672"
              height="941"
              loading="lazy"
            />
            <span aria-hidden="true" className="study-tag sketch-tag">
              Storyboard
            </span>
            <span aria-hidden="true" className="study-tag final-tag">
              Final frame
            </span>
            <span aria-hidden="true" className="study-divider">
              <span>‹ ›</span>
            </span>
            <input
              type="range"
              min="0"
              max="100"
              value={split}
              aria-label="Compare storyboard and final frame"
              aria-valuetext={split + "% storyboard"}
              aria-describedby="study-tip"
              onPointerDown={stopAnimation}
              onFocus={stopAnimation}
              onChange={(event) => {
                stopAnimation();
                setSplit(Number(event.target.value));
              }}
            />
          </div>
          <figcaption>
            <span>
              <i /> The Threshold <b>/</b> Concept scene
            </span>
            <span id="study-tip">Drag to compare · Use ← → with keyboard</span>
          </figcaption>
        </figure>
        <div className="script-note">
          <span className="studio-label">Script Expert</span>
          <blockquote>
            “Alone traveller crosses the salt flats. At the edge of the light, a gate breaks the
            horizon.”
          </blockquote>
        </div>
      </div>
    </section>
  );
}
let youtubeApi;
function loadYoutubeApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (!youtubeApi) {
    youtubeApi = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      window.onYouTubeIframeAPIReady = () => resolve(window.YT);
      script.onerror = () => {
        youtubeApi = undefined;
        script.remove();
        reject(new Error("YouTube sound controls are unavailable"));
      };
      document.head.appendChild(script);
    });
  }
  return youtubeApi;
}

const embedBase = "https://www.youtube-nocookie.com/embed/";

function VideoPreview({ video, onOpen, loading = "lazy", vertical = false }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={`production-player${vertical ? " production-player-vertical" : ""}${loaded ? " is-loaded" : ""}`}>
      <iframe src={embedBase + video.id + "?autoplay=1&mute=1&loop=1&playlist=" + video.id
        + "&playsinline=1&controls=0&modestbranding=1&rel=0&iv_load_policy=3&fs=0&disablekb=1"}
        title={video.title + " silent preview"} aria-hidden="true" tabIndex={-1} loading={loading}
        onLoad={() => setLoaded(true)}
        allow="autoplay; encrypted-media" referrerPolicy="strict-origin-when-cross-origin" />
      <button type="button" className="preview-open" aria-haspopup="dialog"
        aria-label={"Watch " + video.title} onClick={() => onOpen(video)}>
        <span aria-hidden="true">⛶</span>
      </button>
    </div>
  );
}

function FilmDialog({ video, onClose }) {
  const dialog = useRef(null);
  const host = useRef(null);
  const player = useRef(null);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const element = dialog.current;
    const container = host.current;
    const overflow = document.body.style.overflow;
    if (!element.open) element.showModal();
    document.body.style.overflow = "hidden";
    const frame = document.createElement("iframe");
    frame.title = video.title;
    frame.allow = "autoplay; encrypted-media; fullscreen";
    frame.allowFullscreen = true;
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    frame.src = embedBase + video.id + "?autoplay=1&mute=0&controls=0&modestbranding=1&rel=0&iv_load_policy=3&disablekb=1&fs=0&playsinline=1&enablejsapi=1&origin="
      + encodeURIComponent(window.location.origin);
    container.appendChild(frame);
    const close = () => element.close();
    window.addEventListener("hashchange", close);
    let active = true;
    loadYoutubeApi().then(YT => {
      if (!active) return;
      player.current = new YT.Player(frame, { events: {
        onReady: ({ target }) => {
          if (!active) return;
          setMuted(target.isMuted());
          setReady(true);
        },
        onStateChange: ({ data }) => {
          if (!active) return;
          setPlaying(data === YT.PlayerState.PLAYING);
        },
      } });
    }).catch(() => {});
    return () => {
      active = false;
      window.removeEventListener("hashchange", close);
      document.body.style.overflow = overflow;
      player.current?.destroy();
      player.current = null;
      container.replaceChildren();
    };
  }, [video]);

  function togglePlayback() {
    if (!player.current) return;
    if (playing) player.current.pauseVideo();
    else player.current.playVideo();
  }

  function toggleSound() {
    if (!player.current) return;
    const next = !player.current.isMuted();
    if (next) player.current.mute();
    else player.current.unMute();
    setMuted(next);
  }

  return (
    <dialog className="film-dialog" ref={dialog} aria-labelledby="film-dialog-title"
      onClose={onClose} onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}>
      <header>
        <h2 id="film-dialog-title">{video.title}</h2>
        <button type="button" className="film-dialog-control" disabled={!ready} onClick={togglePlayback}
          aria-label={playing ? "Pause video" : "Play video"}>
          {playing ? <PauseIcon /> : <PlayIcon />}
        </button>
        <button type="button" className="film-dialog-control" disabled={!ready} onClick={toggleSound}
          aria-label={muted ? "Unmute video" : "Mute video"}>
          {muted ? <MutedIcon /> : <SoundIcon />}
        </button>
        <button type="button" autoFocus aria-label="Close video" onClick={() => dialog.current.close()}>×</button>
      </header>
      <div className="film-dialog-screen" ref={host} />
    </dialog>
  );
}

function VideoGallery({ format, onOpen }) {
  return (
    <section className="studio-width section-spacing production-gallery">
      <a className="format-action back-to-slate" href={PRODUCTION + "/" + format.id}>
        <span aria-hidden="true">←</span> Back to production slate
      </a>
      <h1 className="film-heading">{format.title}</h1>
      <div className="gallery-videos">
        {format.videos.map(video => (
          <article key={video.id}>
            <VideoPreview video={video} onOpen={onOpen} vertical={format.id === "microdramas"} />
            <h2><button type="button" onClick={() => onOpen(video)}>{video.title} <Direction diagonal /></button></h2>
          </article>
        ))}
      </div>
    </section>
  );
}

function PlayIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 7 8 5-8 5V7Z" /></svg>;
}

function PauseIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 6h3v12H7zm7 0h3v12h-3z" /></svg>;
}

function SoundIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6.5 9H3v6h3.5l4.5 4V5Zm4.5 5a3 3 0 0 1 0 4m2.5-7a7 7 0 0 1 0 10" /></svg>;
}

function MutedIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6.5 9H3v6h3.5l4.5 4V5Zm5 6 4 4m0-4-4 4" /></svg>;
}

function ProductionProcess() {
  return (
    <section className="paper-section paper-editorial" aria-labelledby="production-process-title">
      <div className="studio-width production-process-layout">
        <div>
          <p className="eyebrow">AI PRODUCTION WORKFLOW</p>
          <h2 id="production-process-title">How a film <em>takes shape.</em></h2>
          <ol className="production-process-steps">
            <li>
              <h3>Plan the story</h3>
              <p>Work out the story, visual direction, and key shots before production begins.</p>
            </li>
            <li>
              <h3>Build the world</h3>
              <p>Use AI tools, animation, and visual effects to develop characters, environments, and performances.</p>
            </li>
            <li>
              <h3>Finish the film</h3>
              <p>Shape the edit and refine the shots until they work together as a sequence.</p>
            </li>
          </ol>
        </div>
        <figure className="production-process-still">
          <img src={adventure} alt="A cloaked figure crossing a stone bridge above a waterfall" width="768" height="512" loading="lazy" />
          <figcaption>CG adventure concept artwork</figcaption>
        </figure>
      </div>
    </section>
  );
}

export default function ProductionPage({ category }) {
  const format = formats.find(item => item.id === category);
  const [selected, setSelected] = useState(null);
  const microdramas = formats.find(item => item.id === "microdramas");
  const [episode, setEpisode] = useState(() => microdramas.videos.findIndex(video => video.id === microdramas.previewId));
  return <>
    {selected && <FilmDialog video={selected} onClose={() => setSelected(null)} />}
    {format ? <VideoGallery format={format} onOpen={setSelected} /> : (
    <div className="bg-[var(--ink)] text-[#f5f3ed]">
      <section className="film-hero page-hero" aria-labelledby="production-title">
        <img
          className="film-hero-image"
          src={threshold}
          alt=""
          width="1672"
          height="941"
          fetchPriority="high"
        />
        <div className="film-hero-copy studio-width hero-stack">
          <p className="eyebrow">
            <span>DIGIKORE AI</span> / FILM STUDIO
          </p>
          <h1 className="service-title" id="production-title">
            AI content
            <span>production.</span>
          </h1>
          <p className="hero-intro">
            We bring scripts to screen with <em>AI, animation and visual effects.</em> Feature films,
            vertical series and brand stories, shaped shot by shot.
          </p>
          <a className="button-primary film-work-link" href={PRODUCTION + "/work"}>
            Explore the work <Direction />
          </a>
        </div>
        <div className="hero-caption studio-width">
          <span>
            <i /> Concept still <b>/</b> <strong>The Threshold</strong>
          </span>
          <a href={PRODUCTION + "/scene-study"}>
            Inside the frame <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>
      <SceneStudy />
      <section className="section-spacing film-slate studio-width" aria-labelledby="slate-title" id="work">
        <div className="slate-heading">
          <div>
            <p className="studio-label film-kicker">Production formats</p>
            <h2 id="slate-title" className="film-heading">
              The production <em>slate.</em>
            </h2>
          </div>
          <p>
            Explore the four formats we produce, from a founder’s first breakthrough to an imagined
            world.
          </p>
        </div>
        <div className="slate-grid">
          {formats.map((format) => {
            const carousel = format === microdramas;
            const video = format.videos[carousel ? episode : 0];
            return (
            <article id={format.id} key={format.id} className="format-card" onClick={e => { if (!e.target.closest("a,button")) setSelected(video); }}>
              <div className={`format-image${carousel ? " format-image-vertical format-image-slate-microdrama" : ""}`}>
                <VideoPreview video={video} onOpen={setSelected} loading="eager" vertical={carousel} />
                {carousel && <div className="episode-selector">
                  <button type="button" aria-label="Previous microdrama" onClick={() => setEpisode(i => (i + format.videos.length - 1) % format.videos.length)}>‹</button>
                  <span aria-live="polite">{video.title}</span>
                  <button type="button" aria-label="Next microdrama" onClick={() => setEpisode(i => (i + 1) % format.videos.length)}>›</button>
                </div>}
              </div>
              <p className="format-category studio-label">{format.category}</p>
              <h3>{format.title}</h3>
              <p className="format-description">{format.copy}</p>
              <a className="format-action" href={PRODUCTION + "/videos/" + format.id}
                aria-label={`Explore other videos in ${format.title}`}>
                Explore other videos <Direction diagonal />
              </a>
              {/* {format.id === "advertising" && (
                <a className="format-action" href={PRODUCTION + "/contact"}>
                  Discuss a campaign <Direction diagonal />
                </a>
              )} */}
            </article>
          );})}
        </div>
      </section>
      <ProductionProcess />
    </div>)}
  </>;
}
