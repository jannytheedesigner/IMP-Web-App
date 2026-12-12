import React from "react";
import { formatTime, tracks } from "../../src/appData";
import { Pause, Play, SkipBack, SkipForward } from "lucide-react";
import openPlayerButton from "../Buttons/OpenPlayerButton.svg";
import playButtonPlain from "../Buttons/PlayButtonPlain.svg";
import playingMusicFooterPattern from "../MusicPlayer/PlayingMusicFooterPattern.svg";
import continueListeningCardBg from "../MusicPlayer/ContinueListeningCardBg.svg";
import { AppButton, Icon, IconTextButton } from "../ui/Controls";
import { PatternArt } from "../ui/Content";

const openPlayerButtonUrl =
  typeof openPlayerButton === "string" ? openPlayerButton : openPlayerButton.src;
const playButtonPlainUrl =
  typeof playButtonPlain === "string" ? playButtonPlain : playButtonPlain.src;
const footerPatternUrl =
  typeof playingMusicFooterPattern === "string"
    ? playingMusicFooterPattern
    : playingMusicFooterPattern.src;
const continueListeningCardBgUrl =
  typeof continueListeningCardBg === "string"
    ? continueListeningCardBg
    : continueListeningCardBg.src;

type Track = (typeof tracks)[number];

function PlayerToggleButton({
  playing,
  trackTitle,
  onClick,
  className,
}: {
  playing: boolean;
  trackTitle: string;
  onClick: () => void;
  className: string;
}) {
  const action = playing ? "Pause" : "Play";
  return (
    <button
      type="button"
      className={`player-toggle ${className}`}
      onClick={onClick}
      aria-label={`${action} ${trackTitle}`}
      aria-pressed={playing}
      title={`${action} ${trackTitle}`}
    >
      <img src={playButtonPlainUrl} alt="" aria-hidden="true" />
      {playing ? (
        <Pause size={27} strokeWidth={2.8} aria-hidden="true" />
      ) : (
        <Play size={27} fill="currentColor" aria-hidden="true" />
      )}
    </button>
  );
}

export function NowPlaying({
  track,
  playing,
  setPlaying,
  progress,
  duration,
  onSeek,
  onNext,
  onPrev,
  onQueue,
  onAdd,
  onGenre,
  onPlayTrack,
}: {
  track: Track;
  playing: boolean;
  setPlaying: (playing: boolean) => void;
  progress: number;
  duration: number;
  onSeek: (time: number) => void;
  onNext: () => void;
  onPrev: () => void;
  onQueue: () => void;
  onAdd: () => void;
  onGenre: () => void;
  onPlayTrack: (index: number) => void;
}) {
  const requestedDuration = duration ?? track.duration;
  const trackDuration =
    Number.isFinite(requestedDuration) && requestedDuration > 0
      ? requestedDuration
      : track.duration;
  const safeProgress = Number.isFinite(progress)
    ? Math.min(Math.max(progress, 0), trackDuration)
    : 0;
  const currentTrackIndex = tracks.findIndex((item) => item.id === track.id);
  const relatedTracks = [
    ...tracks.filter((item) => item.id !== track.id && item.genre === track.genre),
    ...tracks.filter((item) => item.id !== track.id && item.genre !== track.genre),
  ].slice(0, 6);
  const nextTrack = tracks[(currentTrackIndex + 1 + tracks.length) % tracks.length] ?? track;

  return (
    <div className="now-page">
      <div className="now-main">
        <div className="now-art">
          <img className="now-cover-art" src={track.coverArt} alt={`${track.title} cover art`} />
          <div className="now-art-overlay" aria-hidden="true" />
          <div className="now-art-up-next">
            <span />
            <span>
              <b>Up next</b>
              <small>
                {nextTrack.title} · {nextTrack.artist}
              </small>
            </span>
          </div>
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
              max={trackDuration}
              value={safeProgress}
              style={
                {
                  "--seek-progress": `${(safeProgress / trackDuration) * 100}%`,
                } as React.CSSProperties
              }
              onChange={(e) => onSeek(+e.target.value)}
            />
            <div>
              <span>{formatTime(safeProgress)}</span>
              <span>−{formatTime(Math.max(0, trackDuration - safeProgress))}</span>
            </div>
          </div>
          <div className="transport">
            <AppButton icon="previous" className="transport-side" onClick={onPrev} />
            <PlayerToggleButton
              className="now-player-play"
              playing={playing}
              trackTitle={track.title}
              onClick={() => setPlaying(!playing)}
            />
            <AppButton icon="next" className="transport-side" onClick={onNext} />
          </div>
          <div className="now-actions">
            <IconTextButton
              icon={<Icon name="plus" size={28} />}
              label="Add to queue"
              onClick={onAdd}
            />
            <IconTextButton
              icon={<Icon name="queue" size={28} />}
              label="View queue"
              onClick={onQueue}
            />
          </div>
        </div>
        <div className="story-related">
          <button className="story-card" onClick={onGenre}>
            <div>
              <span className="eyebrow">The story behind the sound</span>
              <h3>Where lake water meets the evening drum</h3>
              <p>
                This song borrows its gentle rhythm from fishermen returning to shore. Tap to
                explore {track.genre}.
              </p>
            </div>
            <span className="round-arrow">→</span>
          </button>
          <div
            className="related"
            style={{ backgroundImage: `url("${continueListeningCardBgUrl}")` }}
          >
            <div className="section-heading">
              <h3>Continue listening</h3>
              <span>Related tracks</span>
            </div>
            <div className="related-track-grid">
              {relatedTracks.map((relatedTrack) => {
                const index = tracks.findIndex((item) => item.id === relatedTrack.id);

                return (
                  <button
                    className="related-track-card"
                    onClick={() => onPlayTrack(index)}
                    key={relatedTrack.id}
                    aria-label={`Play ${relatedTrack.title} by ${relatedTrack.artist}`}
                  >
                    <img className="related-cover" src={relatedTrack.coverArt} alt="" />
                    <span className="related-track-copy">
                      <span className="related-track-heading">
                        <b title={relatedTrack.title}>{relatedTrack.title}</b>
                        <small>{relatedTrack.length}</small>
                      </span>
                      <small className="related-track-artist">{relatedTrack.artist}</small>
                      <span className="related-track-meta">
                        <span>{relatedTrack.genre}</span>
                        <i aria-hidden="true" />
                        <span>{relatedTrack.album || "Single"}</span>
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <div
        className="now-footer-art"
        style={{ backgroundImage: `url("${footerPatternUrl}")` }}
        aria-hidden="true"
      />
    </div>
  );
}

type MiniPlayerProps = {
  track: Track;
  playing: boolean;
  progress: number;
  duration: number;
  onSeek: (time: number) => void;
  onToggle: () => void;
  onPrevious: () => void;
  onNext: () => void;
  onOpen: () => void;
  lower: boolean;
  isHidden: boolean;
};

export function MiniPlayer({
  track,
  playing,
  progress,
  duration,
  onSeek,
  onToggle,
  onPrevious,
  onNext,
  onOpen,
  lower,
  isHidden,
}: MiniPlayerProps) {
  const safeDuration = Number.isFinite(duration) && duration > 0 ? duration : track.duration;
  const safeProgress = Number.isFinite(progress)
    ? Math.min(Math.max(progress, 0), safeDuration)
    : 0;

  return (
    <div
      className={`mini-player ${lower ? "is-lower" : ""} ${isHidden ? "is-hidden-on-scroll" : ""}`}
      aria-hidden={isHidden}
      inert={isHidden}
    >
      <button className="mini-info" onClick={onOpen} aria-label={`Open ${track.title}`}>
        <PatternArt color={track.color} compact />
        <span>
          <small>Now playing</small>
          <b title={track.title}>{track.title}</b>
          <em title={track.artist}>{track.artist}</em>
        </span>
      </button>
      <div className="mini-progress">
        <input
          aria-label="Mini player track position"
          type="range"
          min="0"
          max={safeDuration}
          step="0.1"
          value={safeProgress}
          aria-valuetext={`${formatTime(safeProgress)} of ${formatTime(safeDuration)}`}
          onChange={(event) => onSeek(event.currentTarget.valueAsNumber)}
        />
        <div className="mini-times" aria-hidden="true">
          <span>{formatTime(safeProgress)}</span>
          <span>{formatTime(safeDuration)}</span>
        </div>
      </div>
      <div className="mini-controls">
        <button
          className="mini-transport"
          onClick={onPrevious}
          aria-label="Previous track"
          title="Previous track"
        >
          <SkipBack size={22} aria-hidden="true" />
        </button>
        <PlayerToggleButton
          className="mini-play"
          playing={playing}
          trackTitle={track.title}
          onClick={onToggle}
        />
        <button
          className="mini-transport"
          onClick={onNext}
          aria-label="Next track"
          title="Next track"
        >
          <SkipForward size={22} aria-hidden="true" />
        </button>
        <button className="mini-open" onClick={onOpen} aria-label="Open player">
          <img className="mini-open-art" src={openPlayerButtonUrl} alt="" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
