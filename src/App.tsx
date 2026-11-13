import { useEffect, useMemo, useRef, useState } from "react";
import { catalogue, playableTracks } from "../lib/catalogue";

type Screen =
  | "attract"
  | "home"
  | "genres"
  | "tracks"
  | "artists"
  | "artist"
  | "now"
  | "search"
  | "culture"
  | "instrument"
  | "about"
  | "system"
  | "admin"
  | "maintenance";
type Modal = null | "help" | "language" | "access" | "idle" | "queue" | "pin";

const HERO = "/images/malawi-landscape.svg";

const tracks = playableTracks.map((track) => {
  const artist = catalogue.artists.find((item) => item.id === track.artistId);
  const genre = catalogue.genres.find((item) => item.id === track.genreIds[0]);
  const minutes = Math.floor(track.duration / 60);
  const seconds = Math.floor(track.duration % 60)
    .toString()
    .padStart(2, "0");

  return {
    title: track.title,
    artist: artist?.name ?? track.artistId,
    genre: genre?.name ?? "",
    color: genre?.color ?? "#147556",
    length: `${minutes}:${seconds}`,
  };
});

const genres = [
  ["Traditional / Folk", "Ngoma rhythms & village stories", "#d89a22"],
  ["Gospel", "Voices of faith and harmony", "#17745d"],
  ["Reggae", "Warm bass, conscious lyrics", "#b43a32"],
  ["Afro-pop", "Bright, modern Malawi", "#e56732"],
  ["Hip-hop / Urban", "Stories from the city", "#774892"],
  ["Afro-fusion", "Tradition meets tomorrow", "#14899a"],
  ["Dance", "Joy in every step", "#be355f"],
  ["Contemporary", "New voices, new sounds", "#4862a8"],
];

const cultureCards = [
  [
    "Kalimba",
    "instrument",
    "A thumb piano with bright metal keys. Its rippling notes carry melodies, stories and welcome.",
  ],
  [
    "Ngoma drums",
    "instrument",
    "The heartbeat of celebration. Different sizes speak to dancers and answer one another.",
  ],
  [
    "Gule Wamkulu",
    "dance",
    "A masked dance tradition of the Chewa people, recognised by UNESCO for its living heritage.",
  ],
  [
    "Malipenga",
    "dance",
    "A proud northern dance shaped by marching formations, song and powerful drum rhythms.",
  ],
  [
    "Languages & greetings",
    "words",
    "Malawi is richly multilingual. Chichewa is widely spoken alongside Chitumbuka and others.",
  ],
  [
    "A century in sound",
    "history",
    "From village ensembles to radio, gospel, reggae and digital production—music keeps evolving.",
  ],
];

const icons: Record<string, React.ReactNode> = {
  home: (
    <>
      <path d="M3 11.5 12 4l9 7.5" />
      <path d="M5.5 10v10h13V10M9 20v-6h6v6" />
    </>
  ),
  back: (
    <>
      <path d="m14 5-7 7 7 7" />
      <path d="M7 12h13" />
    </>
  ),
  play: <path d="m9 6 10 6-10 6Z" fill="currentColor" />,
  pause: (
    <>
      <path d="M8 6h3v12H8zM14 6h3v12h-3z" fill="currentColor" />
    </>
  ),
  next: (
    <>
      <path d="m7 6 8 6-8 6Z" fill="currentColor" />
      <path d="M17 6v12" />
    </>
  ),
  previous: (
    <>
      <path d="M7 6v12" />
      <path d="m17 6-8 6 8 6Z" fill="currentColor" />
    </>
  ),
  volume: (
    <>
      <path d="M5 10v4h4l5 4V6l-5 4Z" />
      <path d="M17 9c1.5 1.7 1.5 4.3 0 6" />
    </>
  ),
  help: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.8 9a2.4 2.4 0 1 1 3 2.3c-.8.3-.8 1.2-.8 1.7M12 17h.01" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
    </>
  ),
  access: (
    <>
      <circle cx="12" cy="5" r="2" />
      <path d="M5 9h14M12 7v6M8 21l4-8 4 8" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m16 16 5 5" />
    </>
  ),
  genres: (
    <>
      <path d="M5 6h14M5 12h10M5 18h7" />
      <circle cx="19" cy="18" r="2" />
    </>
  ),
  artists: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c.8-5 3.5-7 8-7s7.2 2 8 7" />
    </>
  ),
  list: (
    <>
      <path d="M9 6h11M9 12h11M9 18h11" />
      <circle cx="4" cy="6" r="1" />
      <circle cx="4" cy="12" r="1" />
      <circle cx="4" cy="18" r="1" />
    </>
  ),
  culture: (
    <>
      <path d="M7 20V9a5 5 0 0 1 10 0v11" />
      <path d="M4 20h16M9 10h6M12 5v15" />
    </>
  ),
  spark: (
    <>
      <path d="m12 2 1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8Z" />
      <path d="m19 17 .7 2.3L22 20l-2.3.7L19 23l-.7-2.3L16 20l2.3-.7Z" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  queue: (
    <>
      <path d="M5 7h10M5 12h10M5 17h7" />
      <path d="m17 15 4 3-4 3Z" fill="currentColor" />
    </>
  ),
  close: <path d="m6 6 12 12M18 6 6 18" />,
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v6M12 7h.01" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
    </>
  ),
};

function Icon({ name, size = 28 }: { name: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {icons[name]}
    </svg>
  );
}

function AppButton({
  icon,
  children,
  onClick,
  kind = "secondary",
  className = "",
  disabled = false,
}: {
  icon?: string;
  children?: React.ReactNode;
  onClick?: () => void;
  kind?: string;
  className?: string;
  disabled?: boolean;
}) {
  return (
    <button disabled={disabled} onClick={onClick} className={`touch-btn ${kind} ${className}`}>
      {icon && <Icon name={icon} />}
      {children && <span>{children}</span>}
    </button>
  );
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("attract");
  const [history, setHistory] = useState<Screen[]>([]);
  const [modal, setModal] = useState<Modal>(null);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [language, setLanguage] = useState("English");
  const [largeText, setLargeText] = useState(false);
  const [lowerControls, setLowerControls] = useState(false);
  const [contrast, setContrast] = useState(false);
  const [touchSounds, setTouchSounds] = useState(true);
  const [toast, setToast] = useState("");
  const [query, setQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("Afro-fusion");
  const [progress, setProgress] = useState(32);
  const [queue, setQueue] = useState<(typeof tracks)[number][]>([]);
  const [pin, setPin] = useState("");
  const logoTimer = useRef<number | null>(null);

  const go = (next: Screen) => {
    setHistory((h) => (screen === "attract" ? h : [...h.slice(-8), screen]));
    setScreen(next);
    setModal(null);
  };
  const back = () => {
    const last = history[history.length - 1] || "home";
    setHistory((h) => h.slice(0, -1));
    setScreen(last);
    setModal(null);
  };
  const playTrack = (i: number) => {
    if (!tracks[i]) return;
    setCurrent(i);
    setPlaying(true);
    setProgress(18);
    go("now");
  };
  const surprise = () => {
    if (tracks.length === 0) return;
    const i = (current + 2) % tracks.length;
    playTrack(i);
  };
  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2600);
  };

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setProgress((p) => (p >= 99 ? 4 : p + 0.2)), 1000);
    return () => window.clearInterval(timer);
  }, [playing]);

  const appClass = [
    "app-shell",
    largeText ? "large-text" : "",
    lowerControls ? "lower-controls" : "",
    contrast ? "high-contrast" : "",
  ].join(" ");
  const hasChrome = screen !== "attract" && screen !== "maintenance";

  return (
    <div className={appClass}>
      <div className="ambient" />
      {hasChrome && (
        <Header
          screen={screen}
          onHome={() => go("home")}
          onBack={back}
          onHelp={() => setModal("help")}
          onLanguage={() => setModal("language")}
          onAccess={() => setModal("access")}
          language={language}
          onLogoDown={() => {
            logoTimer.current = window.setTimeout(() => setModal("pin"), 5000);
          }}
          onLogoUp={() => {
            if (logoTimer.current) clearTimeout(logoTimer.current);
          }}
        />
      )}
      <main className={hasChrome ? "screen chrome" : "screen"}>
        {screen === "attract" && <Attract onStart={() => go("home")} />}
        {screen === "home" && <Home language={language} go={go} surprise={surprise} />}
        {screen === "genres" && (
          <Genres
            onSelect={(g) => {
              setSelectedGenre(g);
              go("tracks");
            }}
          />
        )}
        {screen === "tracks" && <Tracks title={selectedGenre} onPlay={playTrack} />}
        {screen === "artists" && <Artists onArtist={() => go("artist")} />}
        {screen === "artist" && <Artist onPlay={playTrack} />}
        {screen === "now" && (
          <NowPlaying
            track={tracks[current]}
            playing={playing}
            setPlaying={setPlaying}
            progress={progress}
            setProgress={setProgress}
            onNext={() => setCurrent((current + 1) % tracks.length)}
            onPrev={() => setCurrent((current + tracks.length - 1) % tracks.length)}
            onQueue={() => setModal("queue")}
            onAdd={() => {
              setQueue((q) => [...q, tracks[(current + 1) % tracks.length]]);
              notify("Added to your queue");
            }}
            onGenre={() => {
              setSelectedGenre(tracks[current].genre);
              go("tracks");
            }}
            onPlayTrack={playTrack}
          />
        )}
        {screen === "search" && (
          <Search
            query={query}
            setQuery={setQuery}
            onPlay={playTrack}
            onArtist={() => go("artist")}
          />
        )}
        {screen === "culture" && <Culture go={go} />}
        {screen === "instrument" && (
          <Instrument onBackToMusic={() => go("genres")} notify={notify} />
        )}
        {screen === "about" && <About />}
        {screen === "system" && <DesignSystem />}
        {screen === "admin" && (
          <Admin
            notify={notify}
            onExit={() => go("home")}
            onMaintenance={() => go("maintenance")}
          />
        )}
        {screen === "maintenance" && <Maintenance onReturn={() => go("attract")} />}
      </main>

      {hasChrome && tracks.length > 0 && !["now", "admin", "system"].includes(screen) && (
        <MiniPlayer
          track={tracks[current]}
          playing={playing}
          onToggle={() => setPlaying(!playing)}
          onOpen={() => go("now")}
          lower={lowerControls}
        />
      )}
      {modal === "help" && <Help onClose={() => setModal(null)} />}
      {modal === "language" && (
        <LanguageModal
          language={language}
          setLanguage={(l: string) => {
            setLanguage(l);
            setModal(null);
            notify(`Language changed to ${l}`);
          }}
          onClose={() => setModal(null)}
        />
      )}
      {modal === "access" && (
        <Accessibility
          largeText={largeText}
          setLargeText={setLargeText}
          lower={lowerControls}
          setLower={setLowerControls}
          contrast={contrast}
          setContrast={setContrast}
          sounds={touchSounds}
          setSounds={setTouchSounds}
          onClose={() => setModal(null)}
        />
      )}
      {modal === "queue" && (
        <Queue
          items={queue}
          onClose={() => setModal(null)}
          onPlay={(i: number) => {
            const ix = tracks.indexOf(queue[i]);
            if (ix >= 0) {
              setCurrent(ix);
              setPlaying(true);
            }
            setModal(null);
          }}
        />
      )}
      {modal === "pin" && (
        <Pin
          pin={pin}
          setPin={setPin}
          onClose={() => {
            setPin("");
            setModal(null);
          }}
          onSuccess={() => {
            setPin("");
            setModal(null);
            go("admin");
          }}
        />
      )}
      {modal === "idle" && (
        <Idle
          onStay={() => setModal(null)}
          onReset={() => {
            setPlaying(false);
            setQueue([]);
            setQuery("");
            setModal(null);
            setScreen("attract");
          }}
        />
      )}
      {toast && (
        <div className="toast">
          <span className="toast-mark" />
          <b>{toast}</b>
        </div>
      )}
      {hasChrome && (
        <button
          className="prototype-idle"
          onClick={() => setModal("idle")}
          aria-label="Preview idle modal"
        >
          Idle preview
        </button>
      )}
    </div>
  );
}

function Header({
  onHome,
  onBack,
  onHelp,
  onLanguage,
  onAccess,
  language,
  onLogoDown,
  onLogoUp,
}: any) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <AppButton icon="back" onClick={onBack} className="icon-only" />
        <AppButton icon="home" onClick={onHome} className="icon-only" />
        <button
          className="brand"
          onPointerDown={onLogoDown}
          onPointerUp={onLogoUp}
          onPointerLeave={onLogoUp}
        >
          <span className="sun-logo">
            <i />
            <i />
            <i />
            <i />
            <i />
          </span>
          <span>
            <b>IMP</b>
            <small>Music of Malawi</small>
          </span>
        </button>
      </div>
      <div className="topbar-actions">
        <AppButton icon="globe" onClick={onLanguage}>
          {language}
        </AppButton>
        <AppButton icon="access" onClick={onAccess}>
          Accessibility
        </AppButton>
        <AppButton icon="help" onClick={onHelp}>
          Help
        </AppButton>
        <AppButton icon="volume" className="icon-only" />
      </div>
    </header>
  );
}

function Attract({ onStart }: { onStart: () => void }) {
  return (
    <button className="attract" onClick={onStart}>
      <img src={HERO} alt="Green Malawian highlands" />
      <div className="attract-shade" />
      <div className="floating-cover cover-a">
        <PatternArt color="#e85d2a" />
        <span>Voices of Malawi</span>
      </div>
      <div className="floating-cover cover-b">
        <PatternArt color="#1b8b86" />
        <span>Lake Rhythms</span>
      </div>
      <div className="attract-copy">
        <div className="eyebrow light">An offline journey into Malawian sound</div>
        <div className="sunrise">
          <span />
        </div>
        <h1>Takulandirani</h1>
        <p>Welcome to Malawi</p>
        <div className="start-pill">
          <span className="touch-ripple" />
          <Icon name="spark" size={38} />
          <span>
            <b>Touch to start</b>
            <small>Gwirani apa</small>
          </span>
        </div>
      </div>
      <div className="attract-footer">
        Integrated Music Platform <span /> Listen · Discover · Play
      </div>
    </button>
  );
}

function Home({
  language,
  go,
  surprise,
}: {
  language: string;
  go: (s: Screen) => void;
  surprise: () => void;
}) {
  const isFrench = language === "Français";
  const tiles = [
    [
      isFrench ? "Genres" : "Genres",
      isFrench ? "Explorez chaque rythme" : "Find your rhythm",
      "genres",
      () => go("genres"),
      "gold",
    ],
    [
      isFrench ? "Artistes" : "Artists",
      isFrench ? "Rencontrez les voix" : "Meet the voices",
      "artists",
      () => go("artists"),
      "green",
    ],
    [
      isFrench ? "Sélections" : "Featured playlists",
      isFrench ? "Commencez ici" : "Start with a story",
      "list",
      () => {
        setTimeout(() => {}, 0);
        go("tracks");
      },
      "orange",
    ],
    [
      isFrench ? "Rechercher" : "Search",
      isFrench ? "Trouvez une chanson" : "Find any sound",
      "search",
      () => go("search"),
      "blue",
    ],
    [
      isFrench ? "Coin culture" : "Culture corner",
      isFrench ? "Danse, langue, instruments" : "Dance, language & instruments",
      "culture",
      () => go("culture"),
      "red",
    ],
    [
      isFrench ? "Surprenez-moi" : "Surprise me",
      isFrench ? "Un choix rien que pour vous" : "One tap, something special",
      "spark",
      surprise,
      "purple",
    ],
  ];
  return (
    <div className="home-page">
      <section className="welcome-banner">
        <img src={HERO} alt="Malawian highland landscape" />
        <div className="welcome-overlay" />
        <div className="welcome-copy">
          <span className="eyebrow light">
            {isFrench ? "Bienvenue au Malawi" : "Welcome to Malawi"}
          </span>
          <h1>{isFrench ? "Takulandirani, entrez." : "Takulandirani."}</h1>
          <p>{isFrench ? "Un pays. Mille rythmes." : "One warm heart. A thousand rhythms."}</p>
        </div>
        <div className="banner-caption">
          <span>Now showing</span>
          <b>Mulanje after the rain</b>
        </div>
      </section>
      <section className="hub-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Choose your path</span>
            <h2>{isFrench ? "Que voulez-vous découvrir ?" : "What would you like to discover?"}</h2>
          </div>
          <span className="gesture-hint">Tap any tile</span>
        </div>
        <div className="hub-grid">
          {tiles.map(([title, subtitle, icon, action, color]) => (
            <button
              key={title as string}
              className={`hub-tile ${color}`}
              onClick={action as () => void}
            >
              <span className="tile-icon">
                <Icon name={icon as string} size={36} />
              </span>
              <span>
                <b>{title as string}</b>
                <small>{subtitle as string}</small>
              </span>
              <span className="tile-arrow">→</span>
            </button>
          ))}
        </div>
        <div className="home-links">
          <button onClick={() => go("about")}>
            <Icon name="info" /> About & credits
          </button>
          <button onClick={() => go("system")}>
            <Icon name="settings" /> Interface guide & design system
          </button>
        </div>
      </section>
    </div>
  );
}

function Genres({ onSelect }: { onSelect: (s: string) => void }) {
  return (
    <Page title="Every rhythm has a story" eyebrow="Browse genres" aside="8 genres · 126 tracks">
      <div className="genre-grid">
        {genres.map(([name, desc, color], i) => (
          <button
            className="genre-card"
            style={{ "--genre": color } as React.CSSProperties}
            onClick={() => onSelect(name)}
            key={name}
          >
            <div className="genre-pattern">
              <span>{String(i + 1).padStart(2, "0")}</span>
            </div>
            <div>
              <b>{name}</b>
              <small>{desc}</small>
            </div>
            <span className="round-arrow">→</span>
          </button>
        ))}
      </div>
    </Page>
  );
}

function Page({
  title,
  eyebrow,
  aside,
  children,
}: {
  title: string;
  eyebrow: string;
  aside?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="page">
      <div className="page-title">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
        </div>
        {aside && <div className="page-aside">{aside}</div>}
      </div>
      {children}
    </div>
  );
}

function PatternArt({ color, compact = false }: { color: string; compact?: boolean }) {
  return (
    <div
      className={`pattern-art ${compact ? "compact" : ""}`}
      style={{ "--art": color } as React.CSSProperties}
    >
      <span className="art-sun" />
      <span className="art-ring one" />
      <span className="art-ring two" />
      <i />
      <i />
      <i />
    </div>
  );
}

function Tracks({ title, onPlay }: { title: string; onPlay: (i: number) => void }) {
  const collection = title === "Afro-fusion" ? "Sounds of the Lake" : title;
  return (
    <Page title={collection} eyebrow="Collection" aside="Swipe to explore →">
      <div className="collection-intro">
        <div>
          <span className="badge">Editor’s pick · Start here</span>
          <p>From village strings to city studios—songs shaped by movement, memory and home.</p>
        </div>
        <AppButton kind="primary" icon="play" onClick={() => onPlay(1)}>
          Play collection
        </AppButton>
      </div>
      <div className="track-grid">
        {tracks.map((t, i) => (
          <button className="track-card" onClick={() => onPlay(i)} key={t.title}>
            <div className="album">
              <PatternArt color={t.color} />
              <span className="album-number">0{i + 1}</span>
              <span className="album-play">
                <Icon name="play" size={32} />
              </span>
            </div>
            <div className="track-meta">
              <div>
                <b>{t.title}</b>
                <small>{t.artist}</small>
              </div>
              <span>{t.length}</span>
            </div>
            <div className="genre-line">{t.genre}</div>
          </button>
        ))}
      </div>
    </Page>
  );
}

function Artists({ onArtist }: { onArtist: () => void }) {
  const names = [
    "Faith Mussa",
    "Madalitso Band",
    "Lusubilo Choir",
    "Agorosso",
    "Nyasa Groove",
    "Tiwonge Hango",
  ];
  return (
    <Page title="Voices of the warm heart" eyebrow="Artist directory" aside="A–Z · 38 artists">
      <div className="artist-grid">
        {names.map((name, i) => (
          <button className="artist-card" onClick={onArtist} key={name}>
            <div className={`portrait portrait-${i}`}>
              <span>
                {name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </span>
            </div>
            <div>
              <b>{name}</b>
              <small>{genres[i][0]} · Malawi</small>
            </div>
            <span className="round-arrow">→</span>
          </button>
        ))}
      </div>
    </Page>
  );
}

function Artist({ onPlay }: { onPlay: (i: number) => void }) {
  return (
    <div className="artist-profile">
      <section className="artist-hero">
        <div className="artist-photo">
          <span>FM</span>
          <div className="photo-label">Artist portrait · Faith Mussa</div>
        </div>
        <div className="artist-copy">
          <span className="eyebrow light">Artist spotlight</span>
          <h1>Faith Mussa</h1>
          <div className="chips">
            <span>Afro-soul</span>
            <span>Traditional</span>
            <span>Blantyre</span>
          </div>
          <p>
            A singer, songwriter and one-man band weaving Chewa rhythms, contemporary soul and an
            unmistakably Malawian pulse.
          </p>
          <AppButton kind="primary" icon="play" onClick={() => onPlay(0)}>
            Play artist mix
          </AppButton>
        </div>
      </section>
      <section className="profile-tracks">
        <div className="section-heading">
          <h2>Essential tracks</h2>
          <span>Tap to play</span>
        </div>
        {tracks.slice(0, 4).map((t, i) => (
          <button className="track-row" onClick={() => onPlay(i)} key={t.title}>
            <span className="row-play">
              <Icon name="play" />
            </span>
            <span className="row-number">0{i + 1}</span>
            <span className="row-main">
              <b>{t.title}</b>
              <small>{t.genre}</small>
            </span>
            <span>{t.length}</span>
            <Icon name="plus" />
          </button>
        ))}
      </section>
    </div>
  );
}

function NowPlaying({
  track,
  playing,
  setPlaying,
  progress,
  setProgress,
  onNext,
  onPrev,
  onQueue,
  onAdd,
  onGenre,
  onPlayTrack,
}: any) {
  return (
    <div className="now-page">
      <div className="now-main">
        <div className="now-art">
          <PatternArt color={track.color} />
          <div className={`visualizer ${playing ? "active" : ""}`}>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => (
              <i key={n} style={{ animationDelay: `${n * -0.07}s` }} />
            ))}
          </div>
          <span className="now-label">MALAWI · IMP</span>
        </div>
        <div className="now-controls">
          <span className="eyebrow">
            Now playing · <i>High quality offline audio</i>
          </span>
          <h1>{track.title}</h1>
          <p>
            {track.artist} <span>·</span> {track.genre}
          </p>
          <div className="seek-wrap">
            <input
              aria-label="Track position"
              type="range"
              min="0"
              max="100"
              value={progress}
              onChange={(e) => setProgress(+e.target.value)}
            />
            <div>
              <span>1:24</span>
              <span>−2:48</span>
            </div>
          </div>
          <div className="transport">
            <AppButton icon="spark" className="icon-only quiet" />
            <AppButton icon="previous" className="transport-side" onClick={onPrev} />
            <AppButton
              icon={playing ? "pause" : "play"}
              className="play-main"
              kind="primary"
              onClick={() => setPlaying(!playing)}
            />
            <AppButton icon="next" className="transport-side" onClick={onNext} />
            <AppButton icon="queue" className="icon-only quiet" onClick={onQueue} />
          </div>
          <div className="now-actions">
            <AppButton icon="plus" onClick={onAdd}>
              Add to queue
            </AppButton>
            <AppButton icon="queue" onClick={onQueue}>
              View queue
            </AppButton>
          </div>
          <div className="fade-note">
            <span />
            <b>Seamless fade</b>
            <small>
              Next: {tracks[2].title} · {tracks[2].artist}
            </small>
          </div>
        </div>
      </div>
      <div className="story-related">
        <button className="story-card" onClick={onGenre}>
          <span className="story-mark">“</span>
          <div>
            <span className="eyebrow">The story behind the sound</span>
            <h3>Where lake water meets the evening drum</h3>
            <p>
              This song borrows its gentle rhythm from fishermen returning to shore. Tap to explore{" "}
              {track.genre}.
            </p>
          </div>
          <span className="round-arrow">→</span>
        </button>
        <div className="related">
          <div className="section-heading">
            <h3>Continue listening</h3>
            <span>Related tracks</span>
          </div>
          <div>
            {tracks.slice(1, 4).map((t, i) => (
              <button onClick={() => onPlayTrack(i + 1)} key={t.title}>
                <PatternArt color={t.color} compact />
                <span>
                  <b>{t.title}</b>
                  <small>{t.artist}</small>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MiniPlayer({ track, playing, onToggle, onOpen, lower }: any) {
  return (
    <div className={`mini-player ${lower ? "is-lower" : ""}`}>
      <button className="mini-info" onClick={onOpen}>
        <PatternArt color={track.color} compact />
        <span>
          <small>Now playing</small>
          <b>{track.title}</b>
          <em>{track.artist}</em>
        </span>
      </button>
      <div className="mini-wave">
        {[1, 2, 3, 4].map((n) => (
          <i key={n} />
        ))}
      </div>
      <div className="mini-controls">
        <button className="mini-play" onClick={onToggle}>
          <Icon name={playing ? "pause" : "play"} size={32} />
        </button>
        <button onClick={onOpen}>
          Open player <span>↑</span>
        </button>
      </div>
    </div>
  );
}

function Search({ query, setQuery, onPlay, onArtist }: any) {
  const keys = [
    "Q",
    "W",
    "E",
    "R",
    "T",
    "Y",
    "U",
    "I",
    "O",
    "P",
    "A",
    "S",
    "D",
    "F",
    "G",
    "H",
    "J",
    "K",
    "L",
    "Z",
    "X",
    "C",
    "V",
    "B",
    "N",
    "M",
    "SPACE",
    "⌫",
  ];
  const hasQuery = query.length > 0;
  return (
    <Page title="Find a sound" eyebrow="Search the collection" aside="Tracks · Artists · Genres">
      <div className="search-box">
        <Icon name="search" size={40} />
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Type an artist, track or genre…"
        />
        <button onClick={() => setQuery("")}>Clear</button>
      </div>
      <div className="search-layout">
        <div className="keyboard" aria-label="On-screen keyboard">
          {keys.map((k) => (
            <button
              className={k === "SPACE" ? "space" : ""}
              key={k}
              onClick={() =>
                k === "⌫"
                  ? setQuery((query as string).slice(0, -1))
                  : setQuery((query as string) + (k === "SPACE" ? " " : k.toLowerCase()))
              }
            >
              {k === "SPACE" ? "space" : k}
            </button>
          ))}
        </div>
        <div className="search-results">
          {!hasQuery ? (
            <div className="empty-state">
              <span className="search-rings">
                <Icon name="search" size={44} />
              </span>
              <h3>What do you feel like hearing?</h3>
              <p>Try “lake”, “gospel” or an artist’s name.</p>
              <div className="suggestions">
                {["Traditional", "Dance", "Faith Mussa"].map((s) => (
                  <button onClick={() => setQuery(s)} key={s}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              <div className="result-head">
                <span>Instant results</span>
                <b>6 matches</b>
              </div>
              <h3>Tracks</h3>
              {tracks.slice(0, 2).map((t, i) => (
                <button className="result-row" onClick={() => onPlay(i)} key={t.title}>
                  <PatternArt color={t.color} compact />
                  <span>
                    <b>{t.title}</b>
                    <small>
                      {t.artist} · {t.genre}
                    </small>
                  </span>
                  <span className="row-play">
                    <Icon name="play" />
                  </span>
                </button>
              ))}
              <h3>Artists</h3>
              <button className="result-row" onClick={onArtist}>
                <span className="result-avatar">FM</span>
                <span>
                  <b>Faith Mussa</b>
                  <small>Artist · Blantyre</small>
                </span>
                <span className="round-arrow">→</span>
              </button>
            </>
          )}
        </div>
      </div>
    </Page>
  );
}

function Culture({ go }: { go: (s: Screen) => void }) {
  return (
    <Page
      title="More than music"
      eyebrow="Culture corner"
      aside="Tap a story · Hear a word · Play an instrument"
    >
      <div className="culture-feature">
        <div>
          <span className="eyebrow light">Interactive experience</span>
          <h2>Make a Malawian rhythm</h2>
          <p>
            Tap kalimba keys, layer ngoma drums and shake the beat. No musical experience needed.
          </p>
          <AppButton kind="primary" icon="play" onClick={() => go("instrument")}>
            Open instrument playground
          </AppButton>
        </div>
        <div className="kalimba-preview">
          {[1, 2, 3, 4, 5, 6, 7].map((n) => (
            <i key={n} style={{ height: `${70 + Math.abs(4 - n) * 17}px` }} />
          ))}
        </div>
      </div>
      <div className="culture-grid">
        {cultureCards.map(([title, type, desc], i) => (
          <button
            className="culture-card"
            onClick={() => (i < 2 ? go("instrument") : undefined)}
            key={title}
          >
            <span className={`culture-illustration c-${i}`}>
              <i />
              <i />
              <i />
            </span>
            <span className="culture-type">{type}</span>
            <b>{title}</b>
            <p>{desc}</p>
            <span className="learn">
              Explore <b>→</b>
            </span>
          </button>
        ))}
      </div>
      <div className="phrase-map">
        <section>
          <span className="eyebrow">Learn Chichewa</span>
          <h3>“Muli bwanji?”</h3>
          <p>How are you?</p>
          <AppButton icon="volume">Hear pronunciation</AppButton>
        </section>
        <section className="malawi-map">
          <div className="map-shape">
            <button>Northern</button>
            <button>Central</button>
            <button>Southern</button>
          </div>
          <div>
            <span className="eyebrow">Music map</span>
            <h3>Tap a region</h3>
            <p>Discover the sounds, dances and languages connected to place.</p>
          </div>
        </section>
      </div>
    </Page>
  );
}

function Instrument({ onBackToMusic, notify }: any) {
  const [hits, setHits] = useState<string[]>([]);
  const hit = (s: string) => {
    setHits((h) => [...h.slice(-5), s]);
    notify(`${s} added to your rhythm`);
  };
  return (
    <Page
      title="Your hands. Your rhythm."
      eyebrow="Instrument playground"
      aside="Touch sounds use gentle sampled Malawian instruments"
    >
      <div className="instrument-stage">
        <section className="kalimba">
          <h2>Kalimba</h2>
          <p>Tap the metal keys</p>
          <div className="kalimba-board">
            {["G", "C", "E", "A", "C", "F", "D", "B", "G"].map((n, i) => (
              <button
                key={i}
                onClick={() => hit(`Kalimba ${n}`)}
                style={{ height: `${170 + Math.abs(4 - i) * 18}px` }}
              >
                <span>{n}</span>
              </button>
            ))}
          </div>
        </section>
        <section className="drums">
          <h2>Ngoma drums</h2>
          <p>Build the heartbeat</p>
          <div>
            <button onClick={() => hit("Deep ngoma")}>
              <i />
              <span>Deep</span>
            </button>
            <button onClick={() => hit("Open ngoma")}>
              <i />
              <span>Open</span>
            </button>
            <button onClick={() => hit("High ngoma")}>
              <i />
              <span>High</span>
            </button>
          </div>
        </section>
      </div>
      <div className="rhythm-strip">
        <div>
          <span className="live-dot" />
          <b>Your rhythm</b>
          <small>{hits.length ? hits.join(" · ") : "Tap an instrument to begin"}</small>
        </div>
        <AppButton disabled={!hits.length} onClick={() => setHits([])}>
          Clear
        </AppButton>
        <AppButton kind="primary" icon="genres" onClick={onBackToMusic}>
          Back to music
        </AppButton>
      </div>
    </Page>
  );
}

function ModalShell({ title, eyebrow, onClose, children, wide = false }: any) {
  return (
    <div className="modal-backdrop">
      <div className={`modal-card ${wide ? "wide" : ""}`}>
        <div className="modal-head">
          <div>
            <span className="eyebrow">{eyebrow}</span>
            <h2>{title}</h2>
          </div>
          <AppButton icon="close" className="icon-only" onClick={onClose} />
        </div>
        {children}
      </div>
    </div>
  );
}

function Help({ onClose }: any) {
  return (
    <ModalShell title="You’re ready to explore" eyebrow="Quick help" onClose={onClose} wide>
      <div className="help-steps">
        {[
          ["home", "Choose", "Tap a large tile to explore."],
          ["play", "Listen", "Tap play on any track or artist."],
          ["back", "Move around", "Home and Back are always here."],
        ].map((s, i) => (
          <div key={s[0]}>
            <span className="step-number">0{i + 1}</span>
            <span className="help-icon">
              <Icon name={s[0]} size={44} />
            </span>
            <h3>{s[1]}</h3>
            <p>{s[2]}</p>
          </div>
        ))}
      </div>
      <div className="modal-footer">
        <span>No swiping required. Every gesture has a button.</span>
        <AppButton kind="primary" onClick={onClose}>
          Let’s explore
        </AppButton>
      </div>
    </ModalShell>
  );
}

function LanguageModal({ language, setLanguage, onClose }: any) {
  const langs = [
    ["English", "Welcome"],
    ["Français", "Bienvenue"],
    ["Chichewa", "Takulandirani"],
  ];
  return (
    <ModalShell title="Choose your language" eyebrow="Language · Chiyankhulo" onClose={onClose}>
      <div className="language-list">
        {langs.map((l) => (
          <button
            className={language === l[0] ? "selected" : ""}
            onClick={() => setLanguage(l[0])}
            key={l[0]}
          >
            <span>
              <b>{l[0]}</b>
              <small>{l[1]}</small>
            </span>
            {language === l[0] && <span className="check">✓</span>}
          </button>
        ))}
      </div>
      <p className="modal-note">You can change this at any time.</p>
    </ModalShell>
  );
}

function Toggle({ on, setOn, label, desc }: any) {
  return (
    <button className="toggle-row" onClick={() => setOn(!on)}>
      <span>
        <b>{label}</b>
        <small>{desc}</small>
      </span>
      <span className={`toggle ${on ? "on" : ""}`}>
        <i />
      </span>
    </button>
  );
}

function Accessibility({
  largeText,
  setLargeText,
  lower,
  setLower,
  contrast,
  setContrast,
  sounds,
  setSounds,
  onClose,
}: any) {
  return (
    <ModalShell title="Make this comfortable" eyebrow="Accessibility" onClose={onClose}>
      <div className="toggle-list">
        <Toggle
          on={largeText}
          setOn={setLargeText}
          label="Larger text"
          desc="Increase all important reading text"
        />
        <Toggle
          on={lower}
          setOn={setLower}
          label="Lower controls"
          desc="Bring player controls within easy reach"
        />
        <Toggle
          on={contrast}
          setOn={setContrast}
          label="High contrast"
          desc="Use brighter text and stronger edges"
        />
        <Toggle
          on={sounds}
          setOn={setSounds}
          label="Touch sounds"
          desc="Gentle audio confirmation for each tap"
        />
      </div>
      <div className="modal-footer">
        <span>Changes apply straight away.</span>
        <AppButton kind="primary" onClick={onClose}>
          Done
        </AppButton>
      </div>
    </ModalShell>
  );
}

function Queue({ items, onClose, onPlay }: any) {
  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside className="queue-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <span className="eyebrow">Up next</span>
            <h2>Your queue</h2>
          </div>
          <AppButton icon="close" className="icon-only" onClick={onClose} />
        </div>
        <div className="queue-count">{items.length} tracks · about 9 minutes</div>
        {items.map((t: any, i: number) => (
          <button className="queue-item" onClick={() => onPlay(i)} key={`${t.title}${i}`}>
            <span className="drag">≡</span>
            <PatternArt color={t.color} compact />
            <span>
              <b>{t.title}</b>
              <small>{t.artist}</small>
            </span>
            <Icon name="play" />
          </button>
        ))}
        <div className="queue-tip">Drag to reorder, or tap a track to play it now.</div>
      </aside>
    </div>
  );
}

function Pin({ pin, setPin, onClose, onSuccess }: any) {
  const press = (n: string) => {
    const next = (pin + n).slice(0, 4);
    setPin(next);
    if (next === "2580") setTimeout(onSuccess, 250);
  };
  return (
    <ModalShell title="Staff access" eyebrow="Administration" onClose={onClose}>
      <p className="pin-help">Enter the 4-digit staff PIN</p>
      <div className="pin-dots">
        {[0, 1, 2, 3].map((i) => (
          <i className={pin.length > i ? "filled" : ""} key={i} />
        ))}
      </div>
      <div className="pin-pad">
        {["1", "2", "3", "4", "5", "6", "7", "8", "9", "Clear", "0", "⌫"].map((n) => (
          <button
            onClick={() =>
              n === "Clear"
                ? setPin("")
                : n === "⌫"
                  ? setPin((pin as string).slice(0, -1))
                  : press(n)
            }
            key={n}
          >
            {n}
          </button>
        ))}
      </div>
      <small className="prototype-hint">Prototype PIN: 2580</small>
    </ModalShell>
  );
}

function Idle({ onStay, onReset }: any) {
  const [count, setCount] = useState(15);
  useEffect(() => {
    const id = setInterval(
      () =>
        setCount((c) => {
          if (c <= 1) {
            clearInterval(id);
            onReset();
            return 0;
          }
          return c - 1;
        }),
      1000,
    );
    return () => clearInterval(id);
  }, [onReset]);
  return (
    <ModalShell title="Still listening?" eyebrow="Are you still there?" onClose={onStay}>
      <div className="idle-content">
        <div className="countdown">
          <span>{count}</span>
          <i style={{ "--count": count } as React.CSSProperties} />
        </div>
        <p>We’ll return to the welcome screen when the timer ends.</p>
        <AppButton kind="primary" onClick={onStay}>
          Yes, keep exploring
        </AppButton>
        <AppButton onClick={onReset}>End my session</AppButton>
      </div>
    </ModalShell>
  );
}

function Admin({ notify, onExit, onMaintenance }: any) {
  const [tab, setTab] = useState("Settings");
  const tabs = ["Settings", "Library status", "Analytics", "System"];
  return (
    <div className="admin-page">
      <aside>
        <div>
          <span className="sun-logo small" />
          <b>IMP Admin</b>
          <small>Staff controls</small>
        </div>
        {tabs.map((t) => (
          <button className={tab === t ? "active" : ""} onClick={() => setTab(t)} key={t}>
            <Icon
              name={
                t === "Settings"
                  ? "settings"
                  : t === "Library status"
                    ? "list"
                    : t === "Analytics"
                      ? "genres"
                      : "info"
              }
            />
            {t}
          </button>
        ))}
        <AppButton onClick={onExit} icon="close">
          Exit admin
        </AppButton>
      </aside>
      <section>
        <div className="admin-head">
          <div>
            <span className="eyebrow">Administration</span>
            <h1>{tab}</h1>
          </div>
          <span className="status-ok">
            <i />
            Offline · Healthy
          </span>
        </div>
        {tab === "Settings" && (
          <div className="settings-grid">
            <AdminField title="Maximum volume" value="85%" type="range" />
            <AdminField title="Idle timeout" value="60 seconds" />
            <AdminField title="Default language" value="English" />
            <AdminField title="Attract screen audio" value="Off" toggle />
            <AdminField title="Preview mode" value="On" toggle />
            <AdminField title="Touch feedback sounds" value="On" toggle />
            <div className="save-panel">
              <div>
                <b>Unsaved changes</b>
                <small>Settings are stored on this kiosk.</small>
              </div>
              <AppButton kind="primary" onClick={() => notify("Settings saved")}>
                Save settings
              </AppButton>
            </div>
          </div>
        )}
        {tab === "Library status" && (
          <div className="admin-content">
            <div className="stat-grid">
              <Stat n="126" l="Tracks ready" />
              <Stat n="38" l="Artists" />
              <Stat n="2" l="Files need attention" warn />
              <Stat n="12.4 GB" l="Storage used" />
            </div>
            <h2>Library health</h2>
            {tracks.slice(0, 4).map((t, i) => (
              <div className="library-row" key={t.title}>
                <span className={i === 2 ? "dot-warn" : "dot-ok"} />
                <span>
                  <b>{t.title}</b>
                  <small>
                    {t.artist} · MP3 · {i === 2 ? "Missing artwork" : "Ready"}
                  </small>
                </span>
                <button>{i === 2 ? "Review" : "Enabled"}</button>
              </div>
            ))}
          </div>
        )}
        {tab === "Analytics" && (
          <div className="admin-content">
            <div className="stat-grid">
              <Stat n="1,284" l="Total sessions" />
              <Stat n="3:42" l="Avg. session" />
              <Stat n="M’mbalame" l="Top track" />
              <Stat n="Afro-fusion" l="Top genre" />
            </div>
            <div className="analytics-chart">
              <h2>Busiest hours</h2>
              <div>
                {[18, 33, 44, 72, 91, 67, 48, 28].map((h, i) => (
                  <i key={i} style={{ height: `${h}%` }}>
                    <span>{10 + i}:00</span>
                  </i>
                ))}
              </div>
            </div>
            <AppButton icon="list" onClick={() => notify("Analytics export prepared for USB")}>
              Export to USB
            </AppButton>
          </div>
        )}
        {tab === "System" && (
          <div className="system-actions">
            <button onClick={onMaintenance}>
              <Icon name="info" size={38} />
              <span>
                <b>Maintenance mode</b>
                <small>Pause the public experience safely</small>
              </span>
            </button>
            <button onClick={() => notify("Restart scheduled")}>
              <Icon name="settings" size={38} />
              <span>
                <b>Restart app</b>
                <small>Playback will stop briefly</small>
              </span>
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

function AdminField({ title, value, type, toggle }: any) {
  return (
    <div className="admin-field">
      <div>
        <b>{title}</b>
        <small>{value}</small>
      </div>
      {type === "range" ? (
        <input type="range" defaultValue="85" />
      ) : toggle ? (
        <span className="toggle on">
          <i />
        </span>
      ) : (
        <button>
          {value}
          <span>⌄</span>
        </button>
      )}
    </div>
  );
}
function Stat({ n, l, warn }: any) {
  return (
    <div className={`stat ${warn ? "warn" : ""}`}>
      <b>{n}</b>
      <span>{l}</span>
    </div>
  );
}

function Maintenance({ onReturn }: any) {
  return (
    <div className="maintenance">
      <span className="sun-logo giant" />
      <span className="eyebrow light">A short interlude</span>
      <h1>We’ll be back in a moment.</h1>
      <p>The music is taking a quick rest while our team prepares the experience.</p>
      <div className="loader-pattern">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <i key={n} />
        ))}
      </div>
      <button onClick={onReturn}>Staff: return to welcome</button>
    </div>
  );
}

function About() {
  return (
    <Page title="Made with Malawi at heart" eyebrow="Credits & about">
      <div className="about-grid">
        <section>
          <h2>Integrated Music Platform</h2>
          <p>
            An offline cultural experience created to celebrate Malawi’s musicians, places,
            languages and living traditions with international audiences.
          </p>
          <div className="credits">
            <div>
              <span>Artists</span>
              <b>
                Faith Mussa, Madalitso Band, Agorosso, Lusubilo Choir and participating musicians
              </b>
            </div>
            <div>
              <span>Photography</span>
              <b>Contributing Malawian photographers · Landscape placeholder via Unsplash</b>
            </div>
            <div>
              <span>Partners</span>
              <b>Malawi cultural partners · Event host · Community advisors</b>
            </div>
          </div>
        </section>
        <section className="about-pattern">
          <PatternArt color="#e85d2a" />
          <blockquote>“Music is memory carried together.”</blockquote>
        </section>
      </div>
    </Page>
  );
}

function DesignSystem() {
  const colors = [
    ["Rising sun", "#F3B72B"],
    ["Malawi red", "#D84232"],
    ["Living green", "#147556"],
    ["Lake blue", "#1496A8"],
    ["Night black", "#101815"],
    ["Warm earth", "#9A5C3E"],
  ];
  return (
    <Page
      title="A warm heart, made touchable"
      eyebrow="IMP interface system"
      aside="1920 × 1080 · Touch-first"
    >
      <div className="system-page">
        <section>
          <h2>Colour</h2>
          <div className="swatches">
            {colors.map((c) => (
              <div style={{ background: c[1] }} key={c[0]}>
                <b>{c[0]}</b>
                <span>{c[1]}</span>
              </div>
            ))}
          </div>
        </section>
        <section>
          <h2>Type & spacing</h2>
          <div className="type-spec">
            <span>Display 84 / 88</span>
            <b>Takulandirani</b>
            <span>Heading 48 / 52</span>
            <h3>Every rhythm has a story</h3>
            <p>Body text begins at 24px for clear standing-distance reading.</p>
          </div>
          <div className="token-row">
            {["8", "16", "24", "32", "48", "64", "96"].map((n) => (
              <span key={n}>
                <i style={{ width: `${n}px` }} />
                {n}
              </span>
            ))}
          </div>
        </section>
        <section>
          <h2>Touch components & states</h2>
          <div className="component-demo">
            <AppButton kind="primary">Primary action</AppButton>
            <AppButton>Secondary</AppButton>
            <AppButton icon="play">Icon + label</AppButton>
            <AppButton disabled>Disabled</AppButton>
            <button className="demo-selected">Selected</button>
            <button className="demo-focus">Focus</button>
          </div>
          <p className="annotation">
            Minimum target 60 × 60px · Primary controls 100px+ · Gaps 16px+ · Press 120ms scale +
            gold glow · Screens transition 280ms · Drawers 320ms
          </p>
        </section>
        <section>
          <h2>Pattern language</h2>
          <div className="pattern-samples">
            <i />
            <i />
            <i />
          </div>
          <p>
            Sun rays, woven diamonds and concentric dance rhythms remain below 12% contrast behind
            text.
          </p>
        </section>
      </div>
    </Page>
  );
}
