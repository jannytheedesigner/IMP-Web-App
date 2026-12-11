import React from "react";
import { formatTime, tracks } from "../../src/appData";
import { Pause, Play, SkipBack, SkipForward } from "lucide-react";
import openPlayerButton from "../Buttons/OpenPlayerButton.svg";
import playButtonPlain from "../Buttons/PlayButtonPlain.svg";
import { Icon, AppButton } from "../ui/Controls";
import { PatternArt } from "../ui/Content";

const openPlayerButtonUrl =
  typeof openPlayerButton === "string" ? openPlayerButton : openPlayerButton.src;
const playButtonPlainUrl =
  typeof playButtonPlain === "string" ? playButtonPlain : playButtonPlain.src;

type Track = (typeof tracks)[number];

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
}: any) {
  const requestedDuration = duration ?? track.duration;
  const trackDuration =
    Number.isFinite(requestedDuration) && requestedDuration > 0
      ? requestedDuration
      : track.duration;
  const safeProgress = Number.isFinite(progress)
    ? Math.min(Math.max(progress, 0), trackDuration)
    : 0;

  return (
    <div className="now-page">
      <div className="now-main">
        <div className="now-art">
          <PatternArt color="#eeae42" />
        </div>
        <div className="now-controls">
          <span className="eyebrow">
            Now playing · <i>High quality audio</i>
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
              onChange={(e) => onSeek(+e.target.value)}
            />
            <div>
              <span>{formatTime(safeProgress)}</span>
              <span>−{formatTime(Math.max(0, trackDuration - safeProgress))}</span>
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
          <div className="related">
            <div className="section-heading">
              <h3>Continue listening</h3>
              <span>Related tracks</span>
            </div>
            <div>
              {tracks.slice(1, 7).map((t, i) => (
                <button onClick={() => onPlayTrack(i + 1)} key={t.title}>
                  <img className="related-cover" src={t.coverArt} alt="" />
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
      <div className="now-footer-art" aria-hidden="true" />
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
        <button
          className="mini-play"
          onClick={onToggle}
          aria-label={playing ? "Pause playback" : "Play playback"}
          aria-pressed={playing}
        >
          <img src={playButtonPlainUrl} alt="" aria-hidden="true" />
          {playing ? (
            <Pause size={27} strokeWidth={2.8} aria-hidden="true" />
          ) : (
            <Play size={27} fill="currentColor" aria-hidden="true" />
          )}
        </button>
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
