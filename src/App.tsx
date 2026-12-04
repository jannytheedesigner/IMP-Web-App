import { useCallback, useEffect, useRef, useState } from "react";
import { tracks } from "./appData";
import type { Screen, Modal } from "./appData";
import { Header } from "../components/layout/Header";
import { Attract } from "../components/screens/Attract";
import { Home } from "../components/screens/Home";
import { Genres, Tracks, Artists, Artist, Culture, Instrument, Search } from "../components/screens/Browse";
import { NowPlaying, MiniPlayer } from "../components/player/Player";
import { Help, LanguageModal, Accessibility, Queue, Pin, Idle } from "../components/modals/Modals";
import { Admin, Maintenance, About, DesignSystem } from "../components/screens/Admin";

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
  const screenContentRef = useRef<HTMLElement | null>(null);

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

  useEffect(() => {
    if (screen === "culture") screenContentRef.current?.scrollTo({ top: 0 });
  }, [screen]);

  const appClass = [
    "app-shell",
    screen === "culture" ? "culture-view" : "",
    largeText ? "large-text" : "",
    lowerControls ? "lower-controls" : "",
    contrast ? "high-contrast" : "",
  ].join(" ");
  const hasChrome = screen !== "maintenance";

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
      <main ref={screenContentRef} className={hasChrome ? "screen chrome" : "screen"}>
        {screen === "attract" && <Attract onStart={() => go("home")} />}
        {screen === "home" && (
          <Home
            language={language}
            go={go}
            goFeatured={() => {
              setSelectedGenre("Featured playlists");
              go("tracks");
            }}
            surprise={surprise}
          />
        )}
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

      {hasChrome &&
        tracks.length > 0 &&
        !["attract", "now", "admin", "system", "culture"].includes(screen) && (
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
