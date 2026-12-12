import { useCallback, useEffect, useRef, useState } from "react";
import { tracks } from "./appData";
import type { Screen, Modal } from "./appData";
import { Header } from "../components/layout/Header";
import { Attract } from "../components/screens/Attract";
import { Home } from "../components/screens/Home";
import {
  Genres,
  Tracks,
  Artists,
  Artist,
  Culture,
  CultureDetail,
  Instrument,
  Search,
} from "../components/screens/Browse";
import { NowPlaying, MiniPlayer } from "../components/player/Player";
import { Help, LanguageModal, Accessibility, Queue, Pin, Idle } from "../components/modals/Modals";
import { Admin, Maintenance, About, DesignSystem } from "../components/screens/Admin";
import { Sources } from "../components/screens/Sources";

const DESIGN_WIDTH = 1920;
const DESIGN_HEIGHT = 1080;

export default function App() {
  const [screen, setScreen] = useState<Screen>("attract");
  const [history, setHistory] = useState<Screen[]>([]);
  const [modal, setModal] = useState<Modal>(null);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [volume, setVolume] = useState(1);
  const [duration, setDuration] = useState(tracks[0]?.duration ?? 0);
  const [selectedArtistId, setSelectedArtistId] = useState<string | null>(null);
  const [selectedCultureSection, setSelectedCultureSection] = useState<string | null>(null);
  const [language, setLanguage] = useState("English");
  const [largeText, setLargeText] = useState(false);
  const [lowerControls, setLowerControls] = useState(false);
  const [contrast, setContrast] = useState(false);
  const [touchSounds, setTouchSounds] = useState(true);
  const [toast, setToast] = useState("");
  const [query, setQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("Afro-fusion");
  const [progress, setProgress] = useState(0);
  const [miniPlayerHidden, setMiniPlayerHidden] = useState(false);
  const [queue, setQueue] = useState<(typeof tracks)[number][]>([]);
  const [pin, setPin] = useState("");
  const logoTimer = useRef<number | null>(null);
  const screenContentRef = useRef<HTMLElement | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const playbackErrorReported = useRef(false);

  useEffect(() => {
    const root = document.documentElement;
    const updateScale = () => {
      const width = root.clientWidth;
      const height = root.clientHeight;
      const scale = width / DESIGN_WIDTH;
      const renderedWidth = DESIGN_WIDTH * scale;
      const renderedHeight = DESIGN_HEIGHT * scale;
      const offsetX = Math.max(0, (width - renderedWidth) / 2);
      const offsetY = Math.max(0, (height - renderedHeight) / 2);
      const rootStyle = root.style;

      rootStyle.setProperty("--app-scale", String(scale));
      rootStyle.setProperty("--app-rendered-width", `${renderedWidth}px`);
      rootStyle.setProperty("--app-rendered-height", `${renderedHeight}px`);
      rootStyle.setProperty("--app-offset-x", `${offsetX}px`);
      rootStyle.setProperty("--app-offset-y", `${offsetY}px`);
      rootStyle.setProperty(
        "--app-viewport-bottom",
        `${(offsetY + renderedHeight - height + 18) / scale}px`,
      );
    };

    updateScale();
    const resizeObserver = new ResizeObserver(updateScale);
    resizeObserver.observe(root);
    window.addEventListener("resize", updateScale);
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateScale);
    };
  }, []);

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
  const notify = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2600);
  }, []);
  const playTrack = (i: number) => {
    if (!tracks[i]) return;
    if (i === current && audioRef.current) audioRef.current.currentTime = 0;
    setCurrent(i);
    setPlaying(true);
    setProgress(0);
    go("now");
  };
  const seekTo = (time: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(time)) return;

    const fallbackDuration = tracks[current]?.duration ?? 0;
    const seekDuration =
      Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : fallbackDuration;
    const seekTime = Math.min(Math.max(0, time), seekDuration);

    audio.currentTime = seekTime;
    setProgress(seekTime);
  };
  const nextTrack = () => {
    if (tracks.length === 0) return;
    setProgress(0);
    setCurrent((index) => (index + 1) % tracks.length);
  };
  const previousTrack = () => {
    if (tracks.length === 0) return;
    setProgress(0);
    setCurrent((index) => (index + tracks.length - 1) % tracks.length);
  };
  const toggleSearchPlayback = (index: number) => {
    if (!tracks[index]) return;
    if (index === current) {
      setPlaying((isPlaying) => !isPlaying);
      return;
    }

    setCurrent(index);
    setProgress(0);
    setPlaying(true);
  };
  const surprise = () => {
    if (tracks.length === 0) return;
    const i = (current + 2) % tracks.length;
    playTrack(i);
  };
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!playing) {
      audio.pause();
      return;
    }

    playbackErrorReported.current = false;
    void audio.play().catch((error: unknown) => {
      if (error instanceof DOMException && error.name === "AbortError") return;
      if (playbackErrorReported.current) return;

      playbackErrorReported.current = true;
      console.error("Audio playback failed", error);
      setPlaying(false);
      notify("Unable to play this track. Please try another.");
    });
  }, [current, playing, notify]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  useEffect(() => {
    setDuration(tracks[current]?.duration ?? 0);
  }, [current]);

  const reportAudioError = () => {
    if (playbackErrorReported.current) return;

    playbackErrorReported.current = true;
    console.error("Audio file could not be loaded", audioRef.current?.error);
    setPlaying(false);
    notify("Unable to load this track. Please try another.");
  };

  useEffect(() => {
    const content = screenContentRef.current;
    if (!content) return;

    content.scrollTop = 0;
    setMiniPlayerHidden(false);

    let previousScrollTop = 0;
    let accumulatedScroll = 0;
    let lastDirection = 0;
    const handleScroll = () => {
      const scrollTop = content.scrollTop;
      const delta = scrollTop - previousScrollTop;
      previousScrollTop = scrollTop;

      if (scrollTop <= 0) {
        accumulatedScroll = 0;
        setMiniPlayerHidden(false);
        return;
      }

      if (document.activeElement?.closest(".mini-player")) return;

      const direction = Math.sign(delta);
      if (direction === 0) return;
      if (direction !== lastDirection) {
        accumulatedScroll = 0;
        lastDirection = direction;
      }

      accumulatedScroll += delta;
      if (accumulatedScroll >= 14) setMiniPlayerHidden(true);
      if (accumulatedScroll <= -10) setMiniPlayerHidden(false);
    };

    content.addEventListener("scroll", handleScroll, { passive: true });
    return () => content.removeEventListener("scroll", handleScroll);
  }, [screen]);

  const appClass = [
    "app-shell",
    largeText ? "large-text" : "",
    lowerControls ? "lower-controls" : "",
    contrast ? "high-contrast" : "",
  ].join(" ");
  const hasChrome = screen !== "maintenance" && screen !== "attract";

  return (
    <div className={appClass}>
      <div className="ambient" />
      {hasChrome && (
        <Header
          screen={screen}
          onHome={() => go("home")}
          onBack={back}
          onSearch={() => go("search")}
          onHelp={() => setModal("help")}
          onLanguage={() => setModal("language")}
          onAccess={() => setModal("access")}
          language={language}
          volume={volume}
          onVolumeChange={setVolume}
          onLogoDown={() => {
            logoTimer.current = window.setTimeout(() => setModal("pin"), 5000);
          }}
          onLogoUp={() => {
            if (logoTimer.current) clearTimeout(logoTimer.current);
          }}
        />
      )}
      <main ref={screenContentRef} className={hasChrome ? "screen chrome" : "screen"}>
        {screen === "attract" && (
          <Attract onStart={() => go("home")} onCulture={() => go("culture")} />
        )}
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
        {screen === "artists" && (
          <Artists
            onArtist={(artistId) => {
              setSelectedArtistId(artistId);
              go("artist");
            }}
          />
        )}
        {screen === "artist" && <Artist artistId={selectedArtistId} onPlay={playTrack} />}
        {screen === "now" && (
          <NowPlaying
            track={tracks[current]}
            playing={playing}
            setPlaying={setPlaying}
            progress={progress}
            duration={duration}
            onSeek={seekTo}
            onNext={nextTrack}
            onPrev={previousTrack}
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
            onTogglePlayback={toggleSearchPlayback}
            onArtist={(artistId: string) => {
              setSelectedArtistId(artistId);
              go("artist");
            }}
            currentTrackIndex={current}
            playing={playing}
          />
        )}
        {screen === "culture" && (
          <Culture
            go={go}
            onSelect={(sectionId) => {
              setSelectedCultureSection(sectionId);
              go("culture-detail");
            }}
          />
        )}
        {screen === "culture-detail" && (
          <CultureDetail
            sectionId={selectedCultureSection}
            onBack={back}
            onOpenInstrument={() => go("instrument")}
          />
        )}
        {screen === "instrument" && (
          <Instrument onBack={back} notify={notify} />
        )}
        {screen === "about" && <About />}
        {screen === "sources" && <Sources language={language} />}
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

      {hasChrome && screen !== "now" && tracks.length > 0 && (
        <MiniPlayer
          track={tracks[current]}
          playing={playing}
          progress={progress}
          duration={duration}
          onSeek={seekTo}
          onToggle={() => setPlaying(!playing)}
          onPrevious={previousTrack}
          onNext={nextTrack}
          onOpen={() => go("now")}
          lower={lowerControls}
          isHidden={miniPlayerHidden}
        />
      )}
      <audio
        ref={audioRef}
        src={tracks[current]?.filePath}
        preload="none"
        onTimeUpdate={(event) => {
          const currentTime = event.currentTarget.currentTime;
          if (Number.isFinite(currentTime)) setProgress(currentTime);
        }}
        onLoadedMetadata={(event) => {
          const actualDuration = event.currentTarget.duration;
          setDuration(
            Number.isFinite(actualDuration) && actualDuration > 0
              ? actualDuration
              : (tracks[current]?.duration ?? 0),
          );
        }}
        onEnded={() => {
          nextTrack();
        }}
        onError={reportAudioError}
        aria-hidden="true"
      />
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
              setProgress(0);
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
