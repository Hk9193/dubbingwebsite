import { activateVideo } from "./playback";
import { DialogButton } from "./SiteDialogs";
import { useEffect, useRef, useState } from "react";
import heroFace from "./assets/ai-face-hero.png";
import { SiteHeader, SiteFooter, ConsultationCta } from "./SiteChrome";
import dubbingHero from "./assets/dubbing/hero.webp";
import brandStoryPoster from "./assets/dubbing/brand-story.webp";
import horrorPoster from "./assets/dubbing/films/horror.webp";
import loneStarPoster from "./assets/dubbing/films/lone-star.webp";
import strangerPoster from "./assets/dubbing/films/stranger.webp";
import orbitPoster from "./assets/dubbing/films/orbit.webp";
import originalPoster from "./assets/dubbing/films/narcos-original.webp";
import englishVoice from "./assets/dubbing/films/narcos-voice.mp3";
import voiceWave from "./assets/dubbing/films/narcos-wave.webp";
import syncedPoster from "./assets/dubbing/films/narcos-master.webp";
import lineFaceWatermark from "./assets/line-face-watermark.png";
import localizationLineArt from "./assets/localization-line-art.jpg";
import AboutPage from "./AboutPage";
import ClientMarquee from "./ClientMarquee";
import HomePage from "./HomePage";
import ProductionPage from "./ProductionPage";
import { ABOUT, HOME, DUBBING, PRODUCTION } from "./siteLinks";
const demoVideo = "https://f003.backblazeb2.com/file/creation-ai-lipsync/digikore-ai/digikore-showcase.mp4";
const showcaseVideos = [
  {
    title: "Horror",
    src: "https://f003.backblazeb2.com/file/creation-ai-lipsync/digikore-ai/horror.mp4",
    poster: horrorPoster,
    language: "English → French → German",
    segments: [
      { label: "English", start: 0.0, end: 17.5 },
      { label: "French", start: 17.5, end: 35.0 },
      { label: "German", start: 35.0, end: 52.73 },
    ],
  },
  {
    title: "3D Animated",
    src: "https://f003.backblazeb2.com/file/creation-ai-lipsync/digikore-ai/brand-story.mp4",
    poster: brandStoryPoster,
    language: "English → French → Japanese → Korean → Vietnamese",
    segments: [
      { label: "English", start: 0.0, end: 7.8 },
      { label: "French", start: 7.8, end: 15.7 },
      { label: "Japanese", start: 15.7, end: 23.6 },
      { label: "Korean", start: 23.6, end: 31.4 },
      { label: "Vietnamese", start: 31.4, end: 39.23 },
    ],
  },
  {
    title: "Inverted Angle ",
    src: "https://f003.backblazeb2.com/file/creation-ai-lipsync/digikore-ai/lone-star.mp4",
    poster: loneStarPoster,
    language: "English → French",
    segments: [
      { label: "English", start: 0.0, end: 9.3 },
      { label: "French", start: 9.3, end: 18.6 },
    ],
  },
  {
    title: "Continuous Monologue",
    src: "https://f003.backblazeb2.com/file/creation-ai-lipsync/digikore-ai/stranger.mp4",
    poster: strangerPoster,
    language: "English → Japanese → Korean → Spanish",
    segments: [
      { label: "English", start: 0.0, end: 7.8 },
      { label: "Japanese", start: 7.8, end: 15.7 },
      { label: "Korean", start: 15.7, end: 23.6 },
      { label: "Spanish", start: 23.6, end: 32.73 },
    ],
  },
  {
    title: "Orbital Glory",
    src: "https://f003.backblazeb2.com/file/creation-ai-lipsync/digikore-ai/orbit.mp4",
    poster: orbitPoster,
    language: "English • Hindi • Bengali • Spanish • French • Arabic • Indonesian • Mandarin • Portuguese • Russian",
    segments: [
      { label: "English", start: 0.0, end: 7.3 },
      { label: "Hindi", start: 7.3, end: 13.8 },
      { label: "Bengali", start: 13.8, end: 21.2 },
      { label: "Spanish", start: 21.2, end: 29.5 },
      { label: "French", start: 29.5, end: 35.3 },
      { label: "Arabic", start: 35.3, end: 43.2 },
      { label: "Indonesian", start: 43.2, end: 51.2 },
      { label: "Mandarin", start: 51.2, end: 57.2 },
      { label: "Portuguese", start: 57.2, end: 65.2 },
      { label: "Russian", start: 65.2, end: 73.2 },
    ],
  },
  {
    title: "OTT Show",
    src: "https://f003.backblazeb2.com/file/creation-ai-lipsync/digikore-ai/ott.mp4",
    poster: null,
    language: "Hindi • Telugu • Tamil • Malayalam • Kannada",
    segments: [
      { label: "Hindi", start: 0.0, end: 20.2 },
      { label: "Telugu", start: 20.2, end: 38.8 },
      { label: "Tamil", start: 38.8, end: 57.4 },
      { label: "Malayalam", start: 57.4, end: 75.4 },
      { label: "Kannada", start: 75.4, end: 94.53 },
    ],
  },
  {
    title: "Sitcom Dialogue",
    src: "https://f003.backblazeb2.com/file/creation-ai-lipsync/digikore-ai/Friends.mp4",
    poster: null,
    segments: [
      { label: "English", start: 0.0, end: 11.0 },
      { label: "Turkish", start: 11.0, end: 22.1 },
      { label: "Italian", start: 22.1, end: 33.1 },
      { label: "Persian", start: 33.1, end: 44.17 },
    ],
  },
];
function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M14 7l5 5-5 5" />
    </svg>
  );
}
function SoundIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M11 5 6.5 9H3v6h3.5l4.5 4V5Zm4.5 5a3 3 0 0 1 0 4m2.5-7a7 7 0 0 1 0 10" />
    </svg>
  );
}
function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m9 7 8 5-8 5V7Z" />
    </svg>
  );
}
function VideoTile({ index, title, language, segments, src = demoVideo, poster = heroFace }) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [activeSegment, setActiveSegment] = useState(null);
  const playVideo = () => {
    setActiveSegment(null);
    void videoRef.current?.play().catch(() => setPlaying(false));
  };
  const playSegment = (segment) => {
    const video = videoRef.current;
    if (!video) return;
    document.querySelectorAll("video").forEach((otherVideo) => {
      if (otherVideo !== video) otherVideo.pause();
    });
    setActiveSegment(segment);
    video.currentTime = segment.start;
    void video.play().catch(() => setPlaying(false));
  };
  const handleTimeUpdate = (event) => {
    if (!activeSegment) return;
    const video = event.currentTarget;
    if (video.currentTime >= activeSegment.end - 0.05) {
      video.pause();
      if (video.currentTime !== activeSegment.end) video.currentTime = activeSegment.end;
    }
  };
  return (
    <article className={`showcase-tile showcase-tile-${index + 1}`}>
      <div className="showcase-media group relative overflow-hidden border border-white/15 bg-black">
        <video
          ref={videoRef}
          playsInline
          controls={playing}
          controlsList="nodownload noplaybackrate"
          disablePictureInPicture
          onContextMenu={event => event.preventDefault()}
          onTimeUpdate={handleTimeUpdate}
          onPlay={event => {
            if (!event.currentTarget.paused) {
              activateVideo(event.currentTarget);
              setPlaying(true);
            }
          }}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
          preload="metadata"
          poster={poster}
          aria-label={`${title} lip-sync dubbing showcase`}
        >
          <source src={src} type="video/mp4" />
        </video>
        {!playing && (
          <button
            className="showcase-play"
            type="button"
            onClick={playVideo}
            aria-label={`Play ${title}`}
          >
            <PlayIcon />
          </button>
        )}
      </div>
      <div className="showcase-info">
        <h3>{title}</h3>
        {segments ? (
          <div className="showcase-language-buttons" aria-label={`${title} language segments`}>
            {segments.map((segment) => (
              <button
                className={`language-segment${activeSegment?.label === segment.label ? " is-active" : ""}`}
                type="button"
                key={segment.label}
                onClick={() => playSegment(segment)}
                aria-pressed={activeSegment?.label === segment.label}
              >
                {segment.label}
              </button>
            ))}
          </div>
        ) : (
          <p>
            <span /> {language}
          </p>
        )}
      </div>
    </article>
  );
}
const dubbingStages = [
  { badge: "01 • ORIGINAL (SPANISH)", title: "Original Performance (Spanish)", src: "https://f003.backblazeb2.com/file/creation-ai-lipsync/digikore-ai/narcos-original.mp4", poster: originalPoster,
    caption: "Unaltered Spanish scene with original facial expressions, pacing, and natural lip movement." },
  { badge: "02 • HUMAN VOICE (ENGLISH)", title: "Human Voice Dubbing (English)", src: englishVoice, poster: voiceWave, audio: true,
    caption: "Studio recorded English voice performance matching emotional tone, cadence, and intent before visual sync." },
  { badge: "03 • AI LIP SYNC (ENGLISH)", title: "AI Lip-Synced Master (English)", src: "https://f003.backblazeb2.com/file/creation-ai-lipsync/digikore-ai/narcos-master.mp4", poster: syncedPoster,
    caption: "Frame accurate mouth and jaw alignment fused with the English human voice so every word looks natively spoken." },
];

function DubbingStage({ stage }) {
  const media = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [failed, setFailed] = useState(false);
  const Element = stage.audio ? "audio" : "video";

  function togglePlayback() {
    if (!media.current.paused) return media.current.pause();
    setFailed(false);
    media.current.play().catch(error => { if (error.name !== "AbortError") setFailed(true); });
  }

  return <article className="dubbing-stage">
    <p className="stage-badge">{stage.badge}</p>
    <div className="stage-frame">
      {stage.audio && <img src={stage.poster} alt="" />}
      <Element ref={media} className={stage.audio ? "stage-audio" : undefined} src={stage.src} muted={muted} controls={playing} preload="metadata"
        {...(stage.audio ? {} : { poster: stage.poster, playsInline: true, disablePictureInPicture: true })}
        controlsList="nodownload noplaybackrate" aria-label={stage.title}
        onContextMenu={e => e.preventDefault()} onPlay={e => {
          if (!e.currentTarget.paused) {
            activateVideo(e.currentTarget);
            setPlaying(true);
          }
        }} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} />
      {!playing && <button className="showcase-play stage-play" type="button" onClick={togglePlayback} aria-label={`Play ${stage.title}`}>
        <PlayIcon />
      </button>}
    </div>
    <div className="stage-controls">
      <button type="button" aria-label={(muted ? "Unmute " : "Mute ") + stage.title} onClick={() => setMuted(!muted)}>{muted ? "Unmute" : "Mute"}</button>
    </div>
    {failed && <p role="status">Playback could not start. Please try again.</p>}
    <h3>{stage.title}</h3>
    <p className="stage-caption">{stage.caption}</p>
  </article>;
}

function FeatureFilm() {
  const film = useRef(null);
  const [muted, setMuted] = useState(true);
  return (
    <section className="feature-film" aria-label="Featured lip-sync dubbing film">
      <video ref={film} autoPlay loop muted={muted} playsInline preload="metadata" poster={heroFace}
        controlsList="nodownload noplaybackrate" disablePictureInPicture
        onContextMenu={event => event.preventDefault()}
        onPlay={event => { if (!event.currentTarget.paused) activateVideo(event.currentTarget); }}>
        <source src={demoVideo} type="video/mp4" />
      </video>
      <div className="feature-film-shade" />
      <div className="film-panel-labels">
        <span className="film-panel-mirror">MIRROR SCENE</span>
        <span className="film-panel-angle">INVERTED ANGLE</span>
        <span className="film-panel-crowd">CROWD ISOLATION</span>
        <span className="film-panel-running">RUNNING SCENE</span>
      </div>
      <div className="studio-width feature-film-copy">
        <p className="eyebrow">WATCH THE PERFORMANCE</p>
        <h2>
          One scene.
          <br />
          <em>Every language.</em>
        </h2>
      </div>
      <button
        className="feature-film-sound"
        type="button"
        onClick={() => {
          if (film.current.paused) void film.current.play().catch(() => {});
          setMuted(value => !value);
        }}
        aria-label={muted ? "Turn featured film sound on" : "Mute featured film"}
      >
        <SoundIcon />
        {muted ? "Sound on" : "Sound off"}
      </button>
    </section>
  );
}
function HeroLipSync() {
  return (
    <div className="hero-lip-sync" aria-hidden="true">
      <div className="lip-sync-meta">
        <span /> VOICE MAPPED
      </div>
      <svg viewBox="0 0 260 176">
        <defs>
          <linearGradient id="lip-stroke" x1="24" y1="88" x2="236" y2="88">
            <stop stopColor="var(--orange)" />
            <stop offset=".52" stopColor="var(--orange)" />
            <stop offset="1" stopColor="var(--orange)" />
          </linearGradient>
          <radialGradient id="lip-fill">
            <stop stopColor="var(--orange)" stopOpacity=".18" />
            <stop offset="1" stopColor="var(--orange)" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse className="lip-sync-halo" cx="130" cy="88" rx="104" ry="68" />
        <path
          className="lip-sync-outline"
          d="M20 91C49 75 70 44 103 38c13-2 20 8 27 8s15-10 28-8c32 6 53 37 82 53-25 31-64 48-110 48S45 122 20 91Z"
        />
        <path
          className="lip-sync-inner"
          d="M31 91c33-5 60-10 99-10s66 5 99 10c-28 11-59 24-99 24S59 102 31 91Z"
        />
        <path className="lip-sync-cupid" d="M20 91c42-1 69-26 110-10 41-16 68 9 110 10" />
        <path
          className="lip-sync-wave"
          d="M4 91h30l8-7 9 14 10-22 12 29 11-20 11 6h22l8-9 9 18 12-31 12 39 11-22 10 5h20l9-8 9 16 9-8h25"
        />
        <circle cx="20" cy="91" r="3" />
        <circle cx="240" cy="91" r="3" />
      </svg>
      <div className="lip-sync-caption">
        <span>PHONEME</span>
        <i />
        PERFECT SYNC
      </div>
    </div>
  );
}
function scrollToRoute(hash) {
  const parts = hash.split("/");
  const fragment =
    hash.startsWith("#/") && parts.length > 2
      ? parts[2]
      : hash.startsWith("#/")
        ? ""
        : hash.slice(1);
  const target = fragment ? document.getElementById(fragment) : null;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const behavior = reduceMotion ? "instant" : "smooth";
  if (!target) {
    window.scrollTo({ top: 0, behavior });
    return;
  }
  target.scrollIntoView({ block: "start", behavior });
}
export default function App() {
  const [hash, setHash] = useState(window.location.hash);
  const route = hash.split("/").slice(0, 2).join("/");
  const legacyDubbing = ["#examples", "#contact", "#about", "#services"].includes(hash);
  const page = [PRODUCTION, DUBBING, ABOUT].includes(route) ? route : legacyDubbing ? DUBBING : HOME;
  const production = page === PRODUCTION;
  useEffect(() => {
    const update = () => setHash(window.location.hash);
    const revisit = (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const anchor = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
      if (anchor && anchor.getAttribute("href") === window.location.hash) {
        event.preventDefault();
        scrollToRoute(window.location.hash);
      }
    };
    window.addEventListener("hashchange", update);
    document.addEventListener("click", revisit);
    return () => {
      window.removeEventListener("hashchange", update);
      document.removeEventListener("click", revisit);
    };
  }, []);
  useEffect(() => {
    document.title = page === ABOUT ? "About Us | Digikore Studios" : page === HOME ? "Digikore AI | Film Production & Localization" : production
      ? "AI Content Production | Digikore Studios"
      : "Lip Sync Dubbing & Localization | Digikore Studios";
    const frame = requestAnimationFrame(() => scrollToRoute(hash));
    return () => cancelAnimationFrame(frame);
  }, [hash, page, production]);
  return (
    <>
      <SiteHeader page={page} />
      <main id="top" className={page === ABOUT ? undefined : "site-layout"}>
        {page === HOME ? <HomePage /> : page === ABOUT ? <AboutPage /> : production ? (
          <ProductionPage category={hash.startsWith(PRODUCTION + "/videos/") ? hash.split("/")[3] : undefined} />
        ) : (
          <>
            <section className="hero page-hero">
              <img className="hero-face" style={dubbingHero ? { width: "100%", height: "100%", right: 0, top: 0, objectPosition: "78% center" } : undefined} src={dubbingHero || heroFace} alt="" />
              <div className="hero-grain" />
              <div className="hero-orbit hero-orbit-one" />
              <div className="hero-orbit hero-orbit-two" />
              <HeroLipSync />
              <div className="studio-width hero-content hero-stack">
                <p className="eyebrow">
                  <span>AI POWERED</span> / GLOBAL CONTENT
                </p>
                <h1 className="service-title">
                  Lip sync dubbing
                  <span>&amp; localization.</span>
                </h1>
                <p className="hero-intro">
                  One story. <em>Many languages.</em> Take your content beyond borders with
                  AI-powered lip sync dubbing that makes every performance feel native.
                </p>
                <div className="hero-actions">
                  <a className="button-primary" href={DUBBING + "/examples"}>
                    Explore what we’re building <ArrowIcon />
                  </a>
                  <div className="hero-stat">
                    <strong>50+</strong>
                    <span>
                      Languages
                      <br />
                      and growing
                    </span>
                  </div>
                </div>
              </div>
              <div className="scroll-cue">
                <span /> SCROLL TO DISCOVER
              </div>
            </section>

            <section className="studio-width section-spacing services-section" id="services">
              <div className="services-heading">
                <p className="eyebrow">TWO WAYS TO WORK WITH US</p>
                <h2>
                  Built around your
                  <br />
                  <em>production.</em>
                </h2>
              </div>
              <div className="service-list">
                <article className="service-item">
                  <span className="service-num">01</span>
                  <div>
                    <h3>Lip sync to your human dub</h3>
                    <p>
                      You record with your own voice talent, and we match the lips to their
                      performance.
                    </p>
                  </div>
                </article>
                <article className="service-item">
                  <span className="service-num">02</span>
                  <div>
                    <h3>Full AI lip sync dub</h3>
                    <p>
                      We clone the original actors’ voices in the target language and match their
                      lips to it.
                    </p>
                  </div>
                </article>
              </div>
            </section>

            <FeatureFilm />

            <section className="studio-width section-spacing intro-section " id="about">
              <img className="intro-watermark pt-22" src={lineFaceWatermark} alt="" aria-hidden="true" />
              <div className="section-number">01</div>
              <div className="intro-kicker">
                <p className="eyebrow">BEYOND TRANSLATION</p>
                <div className="pulse-line">
                  <span />
                  <i />
                  <span />
                </div>
              </div>
              <div className="intro-copy">
                <h2>
                  Stories shouldn’t
                  <br />
                  get lost in <em>translation.</em>
                </h2>
                <p>
                  Our AI lip dub re-syncs on-screen mouth movement to the new language, so the
                  performance looks native—not translated.
                </p>
              </div>
            </section>

            <section className="section-spacing examples-section" id="examples">
              <div className="studio-width">
                <div className="examples-head">
                  <p className="eyebrow">SEE IT IN ACTION</p>
                  <h2>
                    Same emotion.
                    <br />
                    <em>A new language.</em>
                  </h2>
                  <p>
                    We dubbed these scenes in multiple languages for demonstration only. All rights to the original scenes belong to their respective owners.
                  </p>
                </div>
                <div className="showcase-grid">
                  {showcaseVideos.slice(0, 4).map((video, index) => (
                    <VideoTile key={`${video.title}-${video.language}`} index={index} {...video} />
                  ))}
                  <div className="showcase-featured-row">
                    <VideoTile index={4} {...showcaseVideos[4]} />
                    <div className="showcase-video-stack">
                      {showcaseVideos.slice(5).map((video, index) => (
                        <VideoTile key={video.title} index={index + 5} {...video} />
                      ))}
                    </div>
                  </div>
                </div>
                <h2 className="dubbing-equation-heading">
                  Experience Natural Human Voice Acting with
                  <br />
                  <em>Flawless lip-sync.</em>
                </h2>
                <section className="dubbing-equation" aria-label="Dubbing workflow comparison">
                  <DubbingStage stage={dubbingStages[0]} />
                  <span className="stage-operator" aria-hidden="true">+</span>
                  <DubbingStage stage={dubbingStages[1]} />
                  <span className="stage-operator stage-equals" aria-hidden="true">=</span>
                  <DubbingStage stage={dubbingStages[2]} />
                </section>
                <div className="showcase-footer">
                  <span>MORE WORK ADDED REGULARLY</span>
                  <a href={DUBBING + "/contact"}>
                    Start your project <ArrowIcon />
                  </a>
                </div>
              </div>
            </section>

            <section className="paper-section cta-section" id="contact" aria-labelledby="localization-contact-title">
              <img className="cta-background" src={localizationLineArt} alt="" aria-hidden="true" />
              <div className="studio-width">
                <p className="eyebrow">YOUR STORY, EVERYWHERE</p>
                <h2 id="localization-contact-title">
                  Ready to localize your content <em>worldwide?</em>
                </h2>
                <p>
                  Break global distribution barriers with seamless AI dubbing and natural lip-sync
                  that sounds completely authentic to native audiences everywhere.
                </p>
                <DialogButton className="button-primary">
                  Book a consultation <ArrowIcon />
                </DialogButton>
              </div>
            </section>
          </>
        )}
      </main>
      {page === DUBBING && <div className="studio-width dubbing-footer-divider" aria-hidden="true" />}
      {(page === HOME || page === ABOUT || (page === PRODUCTION && hash === PRODUCTION)) && <ConsultationCta />}
      {page === HOME && <ClientMarquee />}
      <SiteFooter page={page} />
    </>
  );
}
